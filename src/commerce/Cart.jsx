import {useState,useEffect,createContext,useContext,useRef} from 'react'
import {ShoppingBag,Trash2,X} from 'lucide-react'
import * as Dialog from '@radix-ui/react-dialog'
import {getProduct,money,request} from './store'
import './cart.css'
const Context=createContext(null)
const storage='scantop-cart'
function readCart(){
 try{
 const items=JSON.parse(localStorage.getItem(storage))?.items
 if(Array.isArray(items))return items.filter(i=>typeof i.id==='string'&&Number.isInteger(i.n)&&i.n>0&&i.n<=999)
 }catch{}
 return []
}
export function Buy({product,amount}){
 const add=useContext(Context)
 if(!product.sell)return null
 return <div className="shop-buy"><span><strong>{money(product.usd,'USD')}</strong> · {money(product.zig,'ZiG')}</span>
 {product.available?<button type="button" className="btn-primary" onClick={()=>add(product,amount)}>Add to cart</button>:<p>Out of stock · Enquire below</p>}</div>
}
export function CartProvider({children}){
 const [items,set]=useState(readCart),[open,show]=useState(false),[currency,choose]=useState('USD'),[method,payment]=useState('offline')
 const [online,methods]=useState([]),[busy,lock]=useState(false),[error,warn]=useState('')
 const [receipt,confirm]=useState(()=>{const ref=new URLSearchParams(location.search).get('order');return /^[a-f0-9-]{36}$/.test(ref||'')?{reference:ref,state:'returned'}:null})
 const key=useRef({})
 useEffect(()=>{if(receipt)show(true)},[receipt])
 useEffect(()=>{if(open)request('methods').then(v=>methods(v.online||[])).catch(()=>methods([]))},[open])
 function change(next){set(next);warn('');try{localStorage.setItem(storage,JSON.stringify({items:next}))}catch{}}
 function add(p,n){
 confirm(null)
 change(items.some(i=>i.id===p.id)?items.map(i=>i.id===p.id?{...i,n:Math.min(999,i.n+n)}:i):[...items,{id:p.id,n}])
 show(true)
 }
 const lines=items.map(i=>({...i,p:getProduct(i.id),price:getProduct(i.id)?.[currency.toLowerCase()]}))
 const valid=lines.length>0&&lines.every(l=>l.p?.available&&l.price>0)
 async function submit(e){
 e.preventDefault()
 if(!valid||busy)return
 const payload={...Object.fromEntries(new FormData(e.currentTarget)),currency,method,items:lines.map(({id,n,price})=>({id,n,price}))}
 const token=JSON.stringify(payload)
 if(key.current.token!==token)key.current={token,id:crypto.randomUUID()}
 lock(true);warn('')
 try{
 const result=await request('checkout',payload,key.current.id)
 if(!result.reference)throw Error('Unable to confirm order.')
 if(result.url){if(new URL(result.url).origin!=='https://www.paynow.co.zw')throw Error('Check payment address.');change([]);location.assign(result.url);return}
 confirm(result);change([]);key.current={}
 }catch(err){warn(err.message)}finally{lock(false)}
 }
 return <Context.Provider value={add}>{children}
 <Dialog.Root open={open} onOpenChange={v=>{if(!busy){show(v);if(!v)confirm(null)}}}>
 {items.length>0&&<Dialog.Trigger className="shop-trigger"><ShoppingBag size={18}/> Cart · {items.reduce((s,i)=>s+i.n,0)}</Dialog.Trigger>}
 <Dialog.Portal><Dialog.Overlay className="shop-shade"/><Dialog.Content className="shop-cart" aria-describedby={undefined}>
 <div className="shop-row"><Dialog.Title>{receipt?'Order reference':'Your cart'}</Dialog.Title><Dialog.Close aria-label="Close cart"><X/></Dialog.Close></div>
 {receipt?<><p>{receipt.state==='pending'?'Reserved for collection until '+new Date(receipt.expires).toLocaleString()+'. Please pay at Scantop, Belvedere Square, Harare.':receipt.state==='returned'?'Payment is subject to confirmation. Keep your reference and contact Scantop before retrying.':'Payment not confirmed. Contact Scantop with this reference before placing another order.'}</p><strong>{receipt.reference}</strong><a href="/contact">Contact Scantop</a></>:items.length===0?<p>Your cart is empty.</p>:
 <form onSubmit={submit}><fieldset disabled={busy}>
 {lines.map(({p,id,n,price})=><div key={id} className="shop-row"><div><strong>{p?.name||'Unavailable product'}</strong><p>{p?.available?money(price*n,currency):'Remove this item to continue'}</p></div>
 <input aria-label={'Quantity for '+(p?.name||id)} type="number" min="1" max="999" value={n} onChange={e=>change(items.map(i=>i.id===id?{id,n:Math.min(999,Math.max(1,Math.floor(+e.target.value)))}:i))}/>
 <button type="button" aria-label="Remove from cart" onClick={()=>change(items.filter(i=>i.id!==id))}><Trash2 size={18}/></button></div>)}
 <label>Currency<select value={currency} onChange={e=>{choose(e.target.value);payment('offline')}}><option>USD</option><option>ZiG</option></select></label>
 <label>Full name<input name="name" autoComplete="name" required minLength={2} maxLength={120}/></label>
 <label>Email address<input type="email" name="email" autoComplete="email" required maxLength={200}/></label>
 <label>Phone<input type="tel" name="phone" required autoComplete="tel" pattern="[+0-9 ]{7,25}"/></label>
 <label>Payment<select value={method} onChange={e=>payment(e.target.value)}><option value="offline">Pay on collection</option>{online.includes(currency)&&<option value="online">Pay online with Paynow</option>}</select></label>
 <p>Collection at Belvedere Square, Harare. {method==='offline'?'We hold your order for 24 hours.':'Complete payment within 30 minutes.'}</p>
 {valid&&<strong>Total · {money(lines.reduce((s,l)=>s+l.price*l.n,0),currency)}</strong>}
 <button type="submit" className="btn-primary" disabled={!valid||busy}>{busy?'Confirming…':method==='online'?'Continue to Paynow':'Reserve for collection'}</button>
 {error&&<p role="alert">{error} <button type="button" onClick={()=>location.reload()}>Refresh</button></p>}
 </fieldset></form>}
 </Dialog.Content></Dialog.Portal></Dialog.Root></Context.Provider>
}
