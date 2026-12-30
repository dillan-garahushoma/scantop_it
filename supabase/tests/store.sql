-- Run as database owner against a migrated test database. The fixture is rolled back.
begin;
do $test$
declare
  actor uuid := gen_random_uuid();
  address text := actor::text || '@example.invalid';
  fixture text := 'test-' || actor::text;
  item jsonb;
  first_order jsonb;
  second_order jsonb;
  idempotency uuid := gen_random_uuid();
  checkout jsonb;
  quote jsonb;
  before_count int;
begin
  if has_function_privilege('anon','public.scantop_admin(text,jsonb)','execute')
     or has_function_privilege('authenticated','public.scantop_intake(text,jsonb)','execute')
     or has_table_privilege('authenticated','shop.products','update')
    then raise exception 'Private data exposed'; end if;
  insert into auth.users(id,email,email_confirmed_at) values(actor,address,now());
  perform set_config('request.jwt.claim.sub',actor::text,true);
  insert into shop.team values(address,array['owner']);
  item := jsonb_build_object('name','Test switch','sku',fixture,'slug',fixture,
    'category','networking','manufacturer','Test','subcategory','Switch',
    'status','draft','description','Database fixture','specifications','{}'::jsonb,
    'images','[{"src":"/assets/products/test.webp"}]'::jsonb,'sell',true,
    'verified',true,'usd',2750,'zig',40000);
  item := item || public.scantop_admin('save',item);
  if public.scantop_catalogue() @> jsonb_build_array(jsonb_build_object('slug',fixture))
    then raise exception 'Draft visible'; end if;
  perform public.scantop_admin('count',item || '{"revision":1,"qty":3,"threshold":1,"reason":"Test"}');
  perform public.scantop_admin('save',item || '{"revision":2,"status":"published"}');
  if not public.scantop_catalogue() @> jsonb_build_array(jsonb_build_object('slug',fixture,'available',true))
     or exists(select from jsonb_array_elements(public.scantop_catalogue()) p where p ?| array['qty','held','provenance'])
    then raise exception 'Public view mismatch'; end if;
  quote := jsonb_build_object('bucket',fixture,'key',gen_random_uuid(),'payload',
    jsonb_build_object('name','Test','email',address,'type','quotation','message','Internal quotation test','items','[]'::jsonb));
  select count(*) into before_count from shop.requests where request_key=(quote->>'key')::uuid;
  perform public.scantop_intake('request',quote);
  perform public.scantop_intake('request',quote);
  if (select count(*) from shop.requests where request_key=(quote->>'key')::uuid) <> before_count+1
    then raise exception 'Duplicate request'; end if;
  checkout := jsonb_build_object('bucket',fixture,'key',idempotency,'payload',
    jsonb_build_object('name','Test','email',address,'method','offline','currency','USD','items',
      jsonb_build_array(jsonb_build_object('id',item->>'id','n',2,'price',2750))));
  begin
    perform public.scantop_intake('checkout',jsonb_set(checkout,'{payload,items,0,price}','1'));
    raise exception 'Accepted stale price';
  exception when others then if sqlerrm not like 'Price changed%' then raise; end if; end;
  first_order := public.scantop_intake('checkout',checkout);
  if (first_order->>'total')::bigint<>5500 or public.scantop_intake('checkout',checkout)->>'id'<>first_order->>'id'
    then raise exception 'Bad total or duplicate'; end if;
  checkout := checkout || jsonb_build_object('key',gen_random_uuid());
  begin
    perform public.scantop_intake('checkout',checkout);
    raise exception 'Oversold stock';
  exception when others then if sqlerrm not like 'Stock changed%' then raise; end if; end;
  perform public.scantop_admin('paid',first_order || jsonb_build_object('receipt',fixture));
  perform public.scantop_admin('collected',first_order);
  if not exists(select from shop.products p where p.id=item->>'id' and qty=1 and held=0)
    then raise exception 'Wrong count after collection'; end if;
  checkout := jsonb_set(jsonb_set(jsonb_set(jsonb_set(checkout,'{payload,currency}','"ZiG"'),
    '{payload,method}','"online"'),'{payload,items,0,price}','40000'),'{payload,items,0,n}','1');
  second_order := public.scantop_intake('checkout',checkout);
  if (second_order->>'total')::bigint <> 40000 then raise exception 'Wrong ZiG amount'; end if;
  perform public.scantop_admin('cancelled',second_order);
  if not exists(select from shop.products p where p.id=item->>'id' and qty=1 and held=0)
    then raise exception 'Wrong count after cancellation'; end if;
  update shop.team set roles=array['editor'] where email=address;
  begin
    perform public.scantop_admin('grant',jsonb_build_object('id',address,'roles',array['sales']));
    raise exception 'Editor allowed to grant access';
  exception when others then if sqlerrm<>'Permission denied' then raise; end if; end;
end $test$;
select 'Scantop integration checks passed' as result;
rollback;
