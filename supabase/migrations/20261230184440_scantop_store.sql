-- Only the three narrowly granted RPCs below expose the store. No browser table access.
create schema shop;
revoke all on schema shop from public;
grant usage on schema shop to authenticated,anon,service_role;
alter default privileges in schema shop revoke execute on functions from public;

create table shop.team(
 email text primary key check(email=lower(trim(email)) and email ~ '^[^ @]+@[^ @]+[.][^ @]+$'),
 roles text[] not null check(roles <@ array['owner','editor','stock','sales','cashier'] and cardinality(roles)>0)
);
create table shop.products(
 id text primary key default gen_random_uuid()::text,
 slug text unique not null check(slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
 sku text unique not null check(length(trim(sku)) between 1 and 80 and sku=upper(sku)),
 name text not null check(length(trim(name)) between 1 and 180),
 manufacturer text not null default '',
 model text, subcategory text not null default '',
 category text not null check(category in ('computers-laptops','servers-storage','networking','printing-scanning','power-protection','components-upgrades','accessories-peripherals','cctv-surveillance','software-licensing')),
 description text not null default '',
 specifications jsonb not null default '{}' check(jsonb_typeof(specifications)='object'),
 images jsonb not null default '[]' check(jsonb_typeof(images)='array'),
 provenance jsonb not null default '{}',
 status text not null default 'draft' check(status in ('draft','published','archived')),
 verified boolean not null default false,
 sell boolean not null default false,
 usd bigint check(usd between 1 and 99999999999),
 zig bigint check(zig between 1 and 99999999999),
 qty int check(qty>=0), held int not null default 0 check(held>=0 and held<=coalesce(qty,0)),
 threshold int not null default 3 check(threshold>=0),
 revision int not null default 1, updated_at timestamptz not null default now(),
 check(status<>'published' or (trim(manufacturer)<>'' and trim(subcategory)<>'' and trim(description)<>'')),
 check(status<>'published' or not sell or (verified and usd is not null and zig is not null and qty is not null and jsonb_array_length(images)>0))
);
create table shop.audit(
 id bigint generated always as identity primary key, actor uuid, action text not null, subject text not null,
 detail jsonb not null default '{}', created_at timestamptz default now()
);
create index on shop.audit(subject);
create table shop.requests(
 id uuid primary key default gen_random_uuid(), request_key uuid unique not null,
 payload jsonb not null, stage text not null default 'New' check(stage in ('New','Contacted','Quoted','Won','Closed')),
 note text not null default '', assigned text, follow_up date, revision int not null default 1, created_at timestamptz default now()
);
create table shop.orders(
 id uuid primary key default gen_random_uuid(), request_key uuid unique not null,
 customer jsonb not null, lines jsonb not null, total bigint not null check(total>0),
 currency text not null check(currency in ('USD','ZiG')), method text not null check(method in ('online','offline')),
 state text not null default 'pending' check(state in ('pending','paid','collected','expired','cancelled','reconcile')),
 receipt text, payment_url text, poll_url text, expires_at timestamptz not null, created_at timestamptz default now(),
 unique(method,receipt)
);
create index on shop.orders(expires_at) where state='pending';
create table shop.throttle(bucket text primary key, hits int not null, created_at timestamptz default now());
alter table shop.team enable row level security;
alter table shop.products enable row level security;
alter table shop.audit enable row level security;
alter table shop.requests enable row level security;
alter table shop.orders enable row level security;
alter table shop.throttle enable row level security;
revoke all on all tables in schema shop from public,anon,authenticated;

create function shop.roles() returns text[] language sql stable security definer set search_path='' as $$
 select coalesce((select t.roles from shop.team t join auth.users u on lower(u.email)=t.email
 where u.id=auth.uid() and u.email_confirmed_at is not null and u.deleted_at is null
 and (u.banned_until is null or u.banned_until<=now())),array[]::text[])
$$;
create function shop.catalogue() returns jsonb language sql stable security definer set search_path='' as $$
 select coalesce(jsonb_agg(jsonb_build_object('id',id,'slug',slug,'name',name,'manufacturer',manufacturer,
 'model',model,'subcategory',subcategory,'category',category,'description',description,'specifications',specifications,
 'images',images,'sell',sell,'usd',case when sell then usd end,'zig',case when sell then zig end,
 'available',sell and qty>held) order by name),'[]') from shop.products where status='published'
$$;
create function public.scantop_catalogue() returns jsonb language sql stable security invoker set search_path='' as $$select shop.catalogue()$$;

-- Order rows are locked first, then their items in stable ID order. Replays never move stock twice.
create function shop.transition(target uuid, action text, proof text default null) returns text
language plpgsql security definer set search_path='' as $$
declare o shop.orders; l jsonb; next_state text;
begin
 select * into strict o from shop.orders where id=target for update;
 if action='paid' then
   if nullif(trim(proof),'') is null then raise exception 'Payment reference required'; end if;
   if o.receipt=proof then return o.state; end if;
   if o.state not in ('pending','expired','cancelled') then raise exception 'Check previous payment'; end if;
   if o.state<>'pending' and o.method='offline' then raise exception 'Reservation closed'; end if;
   next_state:=case when o.state='pending' and o.expires_at>now() then 'paid' else 'reconcile' end;
 elsif action='collected' and o.state='paid' then next_state:='collected';
 elsif action='cancelled' and o.state='pending' then next_state:='cancelled';
 elsif action='expired' and o.state='pending' and o.expires_at<=now() then next_state:='expired';
 else raise exception 'Order changed. Refresh to continue.'; end if;
 if next_state<>'paid' and o.state in ('pending','paid') then
   for l in select value from jsonb_array_elements(o.lines) order by value->>'id' loop
     update shop.products set held=held-(l->>'n')::int,
       qty=qty-case when next_state='collected' then (l->>'n')::int else 0 end,revision=revision+1
     where id=l->>'id';
   end loop;
 end if;
 update shop.orders set state=next_state,receipt=coalesce(proof,receipt) where id=target;
 insert into shop.audit(actor,action,subject) values(auth.uid(),next_state,target::text);
 return next_state;
end $$;

create function shop.admin(op text, d jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare
 r text[]:=shop.roles(); boss boolean:='owner'=any(r);
 editor boolean:=boss or 'editor'=any(r); counter boolean:=boss or 'stock'=any(r);
 seller boolean:=boss or 'sales'=any(r); cashier boolean:=boss or 'cashier'=any(r);
 k text:=d->>'id'; p shop.products; oldrow shop.products; result jsonb:='{}'; info jsonb:='{}'; newroles text[];
begin
 if cardinality(r)=0 then raise exception 'Access restricted to authorised staff.'; end if;
 if op='read' then
   return jsonb_build_object('roles',r,
    'products',case when editor or counter then (select coalesce(jsonb_agg(to_jsonb(i) order by i.updated_at desc,i.name),'[]') from shop.products i) else '[]' end,
    'orders',case when seller or cashier then (select coalesce(jsonb_agg(to_jsonb(o)-'request_key'-'poll_url'-'payment_url' order by o.created_at desc),'[]') from shop.orders o) else '[]' end,
    'requests',case when seller then (select coalesce(jsonb_agg(to_jsonb(q)-'request_key' order by q.created_at desc),'[]') from shop.requests q) else '[]' end,
    'team',case when boss or seller then (select coalesce(jsonb_agg(t order by t.email),'[]') from shop.team t) else '[]' end,
    'audit',case when boss or counter then (select coalesce(jsonb_agg(a order by a.id desc),'[]') from (select * from shop.audit where boss or action='count' order by id desc limit 100) a) else '[]' end);
 elsif op in ('grant','revoke') and boss then
   k:=lower(trim(k));
   if exists(select from shop.team where email=k and 'owner'=any(roles)) then raise exception 'Owner access is protected'; end if;
   if op='grant' then
     newroles:=array(select jsonb_array_elements_text(d->'roles'));
     if 'owner'=any(newroles) then raise exception 'Cannot delegate ownership'; end if;
     insert into shop.team values(k,newroles) on conflict(email) do update set roles=excluded.roles;
     info:=jsonb_build_object('roles',newroles);
   else delete from shop.team where email=k; end if;
 elsif op='follow' and seller then
   update shop.requests set stage=d->>'stage',note=left(d->>'note',3000),assigned=nullif(d->>'assigned',''),
    follow_up=nullif(d->>'follow_up','')::date,revision=revision+1 where id=k::uuid and revision=(d->>'revision')::int;
   if not found then raise exception 'Request changed. Refresh before editing.'; end if;
 elsif (op='paid' and cashier) or (op in ('collected','cancelled') and seller) then
   if op='paid' and not exists(select from shop.orders where id=k::uuid and method='offline' and state='pending' and expires_at>now()) then raise exception 'Only open offline orders can be receipted'; end if;
   return to_jsonb(shop.transition(k::uuid,op,case when op='paid' then trim(d->>'receipt') end));
 elsif (op='count' and counter) or (op='save' and editor) or (op in ('archive','restore','delete') and boss) then
   if k is not null then
     select * into oldrow from shop.products where id=k for update;
     if not found or oldrow.revision is distinct from (d->>'revision')::int then raise exception 'Product changed. Refresh before editing.'; end if;
   elsif op<>'save' then raise exception 'Select a product'; end if;
   if op='count' then
     if nullif(trim(d->>'reason'),'') is null or d->>'qty' is null then raise exception 'Count and reason required'; end if;
     info:=jsonb_build_object('from',oldrow.qty,'to',(d->>'qty')::int,'reason',left(d->>'reason',240),'sku',oldrow.sku);
     update shop.products set qty=(d->>'qty')::int,threshold=(d->>'threshold')::int,revision=revision+1,updated_at=now() where id=k;
   elsif op='delete' then
     if oldrow.status<>'archived' or oldrow.qty is not null or exists(select from shop.orders where lines @> jsonb_build_array(jsonb_build_object('id',k)))
       or exists(select from shop.requests where payload->'items' @> jsonb_build_array(jsonb_build_object('productId',k)))
       then raise exception 'Keep products with history archived.'; end if;
     delete from shop.products where id=k;
   elsif op in ('archive','restore') then
     update shop.products set status=case when op='archive' then 'archived' else 'draft' end,revision=revision+1,updated_at=now() where id=k;
   else
     if not boss and (coalesce(oldrow.status,'draft')<>'draft' or d->>'status'<>'draft') then raise exception 'Owner approval required.'; end if;
     if oldrow.status='archived' or d->>'status' not in ('draft','published') then raise exception 'Restore archived products before editing.'; end if;
     if oldrow.status='published' and oldrow.category<>d->>'category' then raise exception 'Keep the published URL. Duplicate to change category.'; end if;
     if length(d::text)>50000 or jsonb_typeof(d->'specifications')<>'object' or exists(select from jsonb_each(d->'specifications') where jsonb_typeof(value)<>'string') then raise exception 'Check product specifications.'; end if;
     if jsonb_array_length(d->'images')>1 or exists(select from jsonb_array_elements(d->'images') i
        where coalesce(i->>'src','') !~ '^(/assets/products/[a-zA-Z0-9_.-]+[.]webp|https://[a-z0-9]+[.]supabase[.]co/storage/v1/object/public/scantop-products/[a-f0-9-]+[.]webp)$'
        or (i ? 'srcSet' and i is distinct from oldrow.images->0 and not exists(select from shop.products orig where orig.images->0=i))) then raise exception 'Use an approved product image.'; end if;
     k:=coalesce(k,gen_random_uuid()::text);
     insert into shop.products as pr(id,slug,sku,name,manufacturer,model,subcategory,category,description,specifications,images,status,verified,sell,usd,zig,qty,held)
     values(k,coalesce(oldrow.slug,d->>'slug'),upper(trim(d->>'sku')),trim(d->>'name'),d->>'manufacturer',nullif(d->>'model',''),d->>'subcategory',d->>'category',d->>'description',d->'specifications',d->'images',d->>'status',boss and coalesce((d->>'verified')::boolean,false),coalesce((d->>'sell')::boolean,false),(d->>'usd')::bigint,(d->>'zig')::bigint,oldrow.qty,coalesce(oldrow.held,0))
     on conflict(id) do update set sku=excluded.sku,name=excluded.name,manufacturer=excluded.manufacturer,model=excluded.model,
       subcategory=excluded.subcategory,category=excluded.category,description=excluded.description,specifications=excluded.specifications,
       images=excluded.images,status=excluded.status,verified=excluded.verified,sell=excluded.sell,usd=excluded.usd,zig=excluded.zig,revision=pr.revision+1,updated_at=now()
     returning * into p;
     info:=jsonb_build_object('sku',p.sku,'status',p.status,'usd',p.usd,'zig',p.zig);
   end if;
 else raise exception 'Permission denied'; end if;
 insert into shop.audit(actor,action,subject,detail) values(auth.uid(),op,k,info);
 return jsonb_build_object('id',k);
end $$;
create function public.scantop_admin(op text,d jsonb default '{}') returns jsonb language sql security invoker set search_path='' as $$select shop.admin(op,d)$$;
create function shop.intake(op text,d jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare
  k uuid:=(d->>'key')::uuid; v jsonb:=d->'payload'; o shop.orders; p shop.products; q shop.requests; l jsonb; lines jsonb:='[]';
  n int; cost bigint; total_due bigint:=0; hits_now int; identity_key text;
begin
 if op='lookup' then
   select * into strict o from shop.orders where id=(d->>'id')::uuid and method='online';
   return to_jsonb(o)-'customer';
 elsif op='payment_url' then
   update shop.orders set payment_url=d->>'url',poll_url=d->>'poll' where id=(d->>'id')::uuid and method='online' and poll_url is null and state='pending' returning * into strict o;
   return to_jsonb(o)-'customer';
 elsif op='confirmed' then
   select * into strict o from shop.orders where id=(d->>'id')::uuid and method='online' and currency=d->>'currency' and total=(d->>'total')::bigint and poll_url=d->>'poll';
   return to_jsonb(shop.transition(o.id,'paid',d->>'receipt'));
 end if;
 if k is null or op not in ('request','checkout') or length(d::text)>35000 or coalesce(jsonb_typeof(v),'')<>'object'
    or coalesce(trim(v->>'name'),'')='' or length(v->>'name')>180 or
    (coalesce(v->>'email','') !~ '^[^ @]+@[^ @]+[.][^ @]+$' and length(regexp_replace(coalesce(v->>'phone',''),'[^0-9]','','g'))<7)
 then raise exception 'Check contact details'; end if;
 perform pg_advisory_xact_lock(hashtextextended(k::text,0));
 identity_key:=(d->>'bucket')||':'||floor(extract(epoch from now())/600)::text;
 insert into shop.throttle as t(bucket,hits) values(identity_key,1) on conflict(bucket) do update set hits=t.hits+1 returning hits into hits_now;
 if hits_now>20 then raise exception 'Please retry later'; end if;
 if op='request' then
   if coalesce(v->>'type','') not in ('quotation','managed','general','service','support')
     or (length(trim(coalesce(v->>'message','')))<10 and coalesce(jsonb_array_length(v->'items'),0)=0)
     then raise exception 'Check enquiry details'; end if;
   insert into shop.requests as req(request_key,payload) values(k,v)
     on conflict(request_key) do update set request_key=excluded.request_key where req.payload=excluded.payload returning * into strict q;
   return jsonb_build_object('reference',q.id);
 end if;
 select * into o from shop.orders where request_key=k;
 if found then return (to_jsonb(o)-'customer')||'{"repeat":true}'::jsonb; end if;
 if coalesce(jsonb_array_length(v->'items'),0) not between 1 and 40 or
    coalesce(v->>'currency','') not in ('USD','ZiG') or coalesce(v->>'method','') not in ('offline','online')
    then raise exception 'Invalid basket'; end if;
 for l in select value from jsonb_array_elements(v->'items') order by value->>'id' loop
   n:=(l->>'n')::int;
   select * into p from shop.products where id=l->>'id' and sell and status='published' for update;
   if not found or n is null or n not between 1 and 999 or p.qty-p.held<n then raise exception 'Stock changed. Refresh your cart.'; end if;
   cost:=case when v->>'currency'='USD' then p.usd else p.zig end;
   if cost is distinct from (l->>'price')::bigint then raise exception 'Price changed. Refresh your cart.'; end if;
   update shop.products set held=held+n,revision=revision+1 where id=p.id;
   total_due:=total_due+cost*n;
   lines:=lines||jsonb_build_array(jsonb_build_object('id',p.id,'sku',p.sku,'name',p.name,'n',n,'price',cost));
 end loop;
 insert into shop.orders(request_key,customer,lines,total,currency,method,expires_at)
 values(k,v-'items',lines,total_due,v->>'currency',v->>'method',now()+case when v->>'method'='online' then interval '30 minutes' else interval '24 hours' end)
 returning * into o;
 return to_jsonb(o)-'customer';
end $$;
create function public.scantop_intake(op text,d jsonb) returns jsonb language sql security invoker set search_path='' as $$select shop.intake(op,d)$$;

create function shop.expire() returns void language plpgsql security definer set search_path='' as $$
declare k uuid;
begin
 for k in select id from shop.orders where state='pending' and expires_at<=now() order by expires_at limit 100 for update skip locked loop
   perform shop.transition(k,'expired');
 end loop;
 delete from shop.throttle where created_at<now()-interval '1 day';
end $$;
revoke execute on all functions in schema shop from public,anon,authenticated,service_role;
revoke execute on function public.scantop_admin(text,jsonb),public.scantop_catalogue(),public.scantop_intake(text,jsonb) from public,anon,authenticated,service_role;
grant execute on function public.scantop_catalogue(),shop.catalogue() to anon,authenticated;
grant execute on function public.scantop_admin(text,jsonb),shop.admin(text,jsonb),shop.roles() to authenticated;
grant execute on function public.scantop_intake(text,jsonb),shop.intake(text,jsonb) to service_role;
