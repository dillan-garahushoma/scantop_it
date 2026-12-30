import {useEffect,useState,useRef} from 'react'
import {toast} from 'sonner'
import {Plus,Minus,Copy,ImageOff} from 'lucide-react'
import {PRODUCT_CATEGORIES} from '@/lib/site-data'
import {enquiryText} from '@/lib/enquiry-model'
import HoldButton from '@/components/kokonutui/hold-button'
import {base,post,money} from './store'
const roles={editor:'Catalogue editor',stock:'Stock controller',sales:'Sales',cashier:'Cashier'}
const date=s=>new Date(s).toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'})
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
const form=e=>Object.fromEntries(new FormData(e.currentTarget))
function Field({label,...props}){return <label>{label}<input {...props}/></label>}
function Status({value}){return <span className={'sc-tag sc-'+slug(value)}>{value}</span>}
export function Count({selected:p,run}){
 return <form className="sc-panel sc-stack sc-narrow" onSubmit={e=>{e.preventDefault();run('count',{id:p.id,revision:p.revision,...form(e)})}}>
 <h2>{p.name}</h2><p>{p.qty??'Uncounted'} on hand · {p.held} reserved</p>
 <Field label="New physical count" type="number" name="qty" defaultValue={p.qty??''} min={p.held} required/>
 <Field label="Low stock alert" type="number" name="threshold" min="0" defaultValue={p.threshold} required/>
 <Field label="Reason for adjustment" placeholder="e.g. Supplier delivery" name="reason" required maxLength={240}/>
 <button className="sc-primary">Update stock</button></form>
}
async function upload(file,token){
 if(!file||!['image/jpeg','image/webp','image/png'].includes(file.type)||file.size>5242880)throw Error('Choose a JPG, PNG or WebP up to 5 MB.')
 const image=await createImageBitmap(file)
 const scale=Math.min(1,1400/Math.max(image.width,image.height))
 const canvas=document.createElement('canvas')
 canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale))
 canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);image.close()
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/webp',.88))
 if(!blob||blob.type!=='image/webp')throw Error('This browser cannot prepare WebP images.')
 const path='scantop-products/'+crypto.randomUUID()+'.webp'
 await post('/storage/v1/object/'+path,blob,token)
 return {src:base+'/storage/v1/object/public/'+path,width:canvas.width,height:canvas.height}
}
export function Editor({selected:p,run,boss,select,session}){
 const [d,set]=useState({name:'',manufacturer:'',category:PRODUCT_CATEGORIES[0].slug,model:'',description:'',sku:'',subcategory:'',sell:false,verified:false,images:[],...p,usd:p.usd?p.usd/100:'',zig:p.zig?p.zig/100:''})
 const [spec,change]=useState(Object.entries(d.specifications||{}))
 const [file,pick]=useState(null)
 const input=useRef()
 const locked=p.status==='archived'||(!boss&&p.status==='published')
 useEffect(()=>()=>{if(d.images[0]?.src.startsWith('blob:'))URL.revokeObjectURL(d.images[0].src)},[d.images])
 const field=(k,label,extra={})=><Field label={label} value={d[k]??''} onChange={e=>set({...d,[k]:e.target.value})} {...extra}/>
 function submit(e){
 e.preventDefault()
 const status=e.nativeEvent.submitter?.value||(p.status==='published'?'published':'draft')
 if(status==='published'&&(!d.description.trim()||!d.subcategory.trim()||!d.manufacturer.trim()))return toast.error('Enter brand, type and description to publish.')
 if(status==='published'&&d.sell&&(!d.verified||!d.images.length||!(d.usd>0&&d.zig>0)||p.qty==null))return toast.error('Verify details, add both prices and a photo, and record a stock count under Stock before publishing.')
 if(new Set(spec.map(([k])=>k.trim().toLowerCase())).size!==spec.length)return toast.error('Use each specification label only once.')
 run('save',async()=>({...d,status,slug:p.slug||slug(d.name+'-'+d.sku)||crypto.randomUUID(),specifications:Object.fromEntries(spec.map(([k,v])=>[k.trim(),v.trim()])),images:file?[{...await upload(file,session),alt:d.name}]:d.images,usd:d.usd?Math.round(d.usd*100):null,zig:d.zig?Math.round(d.zig*100):null}))
 }
 return <form onSubmit={submit}><div className="sc-heading sc-editbar"><h1>{p.id?'Edit product':p.duplicate?'Duplicate product':'Add product'}</h1>
 <div className="sc-actions">{p.id&&<button type="button" onClick={()=>select({...p,sku:'',id:undefined,slug:'',duplicate:crypto.randomUUID(),qty:null,held:0,status:'draft',name:p.name+' (copy)',verified:false,sell:false})}><Copy/>Duplicate</button>}
 {!locked&&p.status!=='published'&&<button value="draft" className="sc-secondary">Save draft</button>}
 {!locked&&boss&&<button value="published" className="sc-primary">{p.status==='published'?'Save changes':'Publish'}</button>}</div></div>
 <div className="sc-grid"><fieldset className="sc-stack" disabled={locked}><div className="sc-stack sc-panel"><h2>Product details</h2>
 {field('name','Product name',{required:true,maxLength:180})}
 <div className="sc-pair">{field('manufacturer','Brand')}{field('model','Model')}</div>
 <div className="sc-pair">{field('sku','SKU',{required:true,maxLength:80})}<label>Category<select disabled={p.status==='published'} value={d.category} onChange={e=>set({...d,category:e.target.value})}>{PRODUCT_CATEGORIES.map(c=><option key={c.slug} value={c.slug}>{c.name}</option>)}</select></label></div>
 {field('subcategory','Product type',{placeholder:'e.g. Monitors'})}
 <label>Short description<textarea rows="3" maxLength="1500" value={d.description} onChange={e=>set({...d,description:e.target.value})}/></label></div>
 <div className="sc-panel sc-stack"><h2>Sales & stock</h2>
 <label>Selling method<select value={d.sell?'buy':'quote'} onChange={e=>set({...d,sell:e.target.value==='buy'})}><option value="quote">Quote only</option><option value="buy">Buy online</option></select></label>
 {d.sell&&<><div className="sc-pair">{['usd','zig'].map(k=><div key={k}>{field(k,k==='usd'?'Unit price · USD':'Unit price · ZiG',{type:'number',min:0.01,step:0.01,max:999999999.99})}</div>)}</div><p>{p.qty==null?'Save a draft, then enter the opening count in Stock.':p.qty+' on hand · '+p.held+' reserved'}</p></>}</div>
 <div className="sc-panel sc-stack"><h2>Product photograph</h2><p>Public product images only. JPG, PNG or WebP up to 5 MB.</p><input aria-label="Product photo" type="file" ref={input} accept="image/jpeg,image/png,image/webp" onChange={e=>{const f=e.target.files[0];if(!f)return;if(f.size>5242880){toast.error('File exceeds 5 MB');return}pick(f);set({...d,images:[{src:URL.createObjectURL(f)}]})}}/>
 {d.images.length>0&&<button type="button" onClick={()=>{pick(null);input.current.value='';set({...d,images:[]})}}>Remove photo</button>}</div>
 <div className="sc-panel sc-stack"><div className="sc-line"><h2>Specifications</h2><button type="button" onClick={()=>change([...spec,['','']])}><Plus/>Add row</button></div>
 {spec.map((s,i)=><div className="sc-spec" key={i}>{s.map((v,j)=><input key={j} value={v} required aria-label={j?'Value':'Specification'} placeholder={j?'e.g. IPS':'Panel'} onChange={e=>change(spec.map((pair,a)=>a!==i?pair:pair.map((x,b)=>b===j?e.target.value:x)))}/>)}<button type="button" aria-label="Remove specification" onClick={()=>change(spec.filter((_,a)=>i!==a))}><Minus/></button></div>)}</div>
 </fieldset>
 <div className="sc-stack"><div className="sc-panel sc-stack"><h3>Storefront preview</h3><div className="sc-photo">{d.images[0]?<img alt="" src={d.images[0].src}/>:<ImageOff/>}</div><small>{[d.manufacturer,d.subcategory].filter(Boolean).join(' · ')}</small><h2>{d.name||'Product name'}</h2><p>{d.description}</p>
 {d.sell&&<b>{money(Math.round(d.usd*100),'USD')} · {money(Math.round(d.zig*100),'ZiG')}</b>}<span className="sc-preview">{d.sell?(p.qty>p.held?'Add to cart':'Enquire about availability'):'Add to quote'}</span></div>
 {p.provenance?.issues?.length>0&&<div className="sc-panel sc-note"><b>Check before selling</b><p>{p.provenance.issues.join(' ')}</p></div>}
 {boss&&!locked&&<label className="sc-check"><input type="checkbox" checked={d.verified} onChange={e=>set({...d,verified:e.target.checked})}/>I’ve verified the product details.</label>}
 {boss&&p.id&&<div className="sc-panel sc-stack">{p.status==='archived'?<><button type="button" onClick={()=>run('restore',p)}>Restore as draft</button><HoldButton type="button" completeLabel="Checking history" onHoldComplete={()=>run('delete',p)}>Hold to delete</HoldButton></>:<button type="button" onClick={()=>{if(confirm('Hide this listing from customers?'))run('archive',p)}}>Archive product</button>}</div>}
 </div></div></form>
}
export function Inbox({data,run}){
 const [stage,filter]=useState(''),[q,search]=useState('')
 const stages=['New','Contacted','Quoted','Won','Closed']
 const list=data.requests.filter(x=>(!stage||stage===x.stage)&&[x.id,x.assigned,x.payload.name,x.payload.email,x.payload.phone,x.payload.organisation,x.payload.type].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
 return <div className="sc-stack"><div className="sc-pair"><input type="search" aria-label="Search enquiries" placeholder="Search by reference, customer or assignee" value={q} onChange={e=>search(e.target.value)}/><select aria-label="Request status" value={stage} onChange={e=>filter(e.target.value)}><option value="">All stages</option>{stages.map(s=><option key={s}>{s}</option>)}</select></div>
 {!list.length&&<div className="sc-panel">No matching enquiries yet.</div>}
 {list.map(q=><details key={q.id+q.revision} className="sc-panel"><summary><span><strong>{q.payload.name} · {q.payload.type}</strong><small>{date(q.created_at)} · {q.assigned||'Unassigned'} {q.follow_up&&' · Due '+q.follow_up}</small></span><Status value={q.stage}/></summary>
 <form className="sc-stack" onSubmit={e=>{e.preventDefault();run('follow',{id:q.id,revision:q.revision,...form(e)})}}>
 <small>Reference · {q.id}</small><pre>{enquiryText(q.payload).replace('UNSENT — prepared locally','')}</pre>
 <div className="sc-pair"><label>Stage<select name="stage" defaultValue={q.stage}>{stages.map(s=><option key={s}>{s}</option>)}</select></label>
 <label>Assigned to<select name="assigned" defaultValue={q.assigned||''}><option value="">Unassigned</option>{data.team.filter(t=>t.roles.some(r=>['owner','sales'].includes(r))).map(t=><option key={t.email}>{t.email}</option>)}</select></label></div>
 <Field type="date" label="Follow up" name="follow_up" defaultValue={q.follow_up||''}/>
 <label>Staff notes<textarea name="note" maxLength="3000" defaultValue={q.note}/></label><button className="sc-primary">Save follow-up</button></form></details>)}</div>
}
export function Team({data,run}){
 const [active,select]=useState(null)
 return <div className="sc-grid"><div className="sc-panel">{data.team.map(t=><div className="sc-line" key={t.email}><div><strong>{t.email}</strong><small>{t.roles.map(r=>roles[r]||'Owner').join(' · ')}</small></div>
 {!t.roles.includes('owner')&&<button onClick={()=>select(t)}>Edit</button>}</div>)}</div>
 <form key={active?.email||'new'} className="sc-stack sc-panel" onSubmit={async e=>{e.preventDefault();const f=new FormData(e.currentTarget);const assigned=f.getAll('role');if(!assigned.length)return toast.error('Choose at least one role.');if(await run('grant',{id:f.get('email'),roles:assigned}))select(null)}}>
 <h2>{active?'Edit permissions':'Grant staff access'}</h2><p>Staff use their own verified email at /admin. Access is granted without sending an invitation.</p>
 <Field name="email" label="Work email" type="email" required defaultValue={active?.email} readOnly={!!active}/>
 {Object.entries(roles).map(([k,v])=><label key={k} className="sc-check"><input type="checkbox" name="role" value={k} defaultChecked={active?.roles.includes(k)}/>{v}</label>)}
 <button className="sc-primary">Save permissions</button>{active&&<><button type="button" onClick={()=>{if(confirm('Revoke staff access?')){run('revoke',{id:active.email});select(null)}}}>Revoke access</button><button type="button" onClick={()=>select(null)}>Cancel</button></>}</form></div>
}
export function Orders({data,run,can}){
 const [q,search]=useState('')
 const list=data.orders.filter(o=>[o.id,o.customer.name,o.customer.email,o.customer.phone,o.method,o.state].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
 return <div className="sc-stack"><input type="search" placeholder="Search order references, customers or payment status" aria-label="Search orders" value={q} onChange={e=>search(e.target.value)}/>
 {!list.length&&<div className="sc-panel">No matching orders yet.</div>}
 {list.map(o=><details key={o.id+o.state} className="sc-panel"><summary><span><strong>{o.customer.name} · {money(o.total,o.currency)}</strong><small>{date(o.created_at)} · {o.method}</small></span><Status value={o.state}/></summary>
 <div className="sc-stack"><small>Reference · {o.id}</small><p>{o.customer.email} · {o.customer.phone}</p>
 {o.lines.map((l,i)=><div className="sc-line" key={i}>{l.n} × {l.name} <b>{money(l.n*l.price,o.currency)}</b></div>)}
 {o.receipt&&<p>Receipt · {o.receipt}</p>}
 {o.state==='pending'&&<><p>Reserved until {date(o.expires_at)}</p>
 {can('cashier')&&o.method==='offline'&&<form className="sc-stack" onSubmit={e=>{e.preventDefault();if(confirm('Confirm that the full amount has been received?'))run('paid',{id:o.id,...form(e)})}}><Field label="Payment reference" name="receipt" required maxLength={100}/><button className="sc-primary">Record payment</button></form>}
 {can('sales')&&<button onClick={()=>{if(confirm('Cancel this order and release stock?'))run('cancelled',{id:o.id})}}>Cancel reservation</button>}</>}
 {o.state==='paid'&&can('sales')&&<button className="sc-primary" onClick={()=>{if(confirm('Confirm collection and deduct stock?'))run('collected',{id:o.id})}}>Mark collected</button>}
 {o.state==='reconcile'&&<p>Payment after reservation closure. Confirm funds and stock with the owner before arranging a refund or new order.</p>}</div></details>)}</div>
}
