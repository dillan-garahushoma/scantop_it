import { Link } from '@tanstack/react-router';
import { toast } from 'sonner';
import { useQuote } from '@/lib/QuoteContext';
import {Buy} from "@/commerce/Cart";
export function ProductImage({
  product,
  priority = false
}) {
  const i = product.images[0];
  return i ? <img src={i.src} srcSet={i.srcSet} sizes="(max-width:540px) 90vw,(max-width:1024px) 40vw,280px" alt={i.alt} width={i.width} height={i.height} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} /> : <span className="catalogue-image-missing">Product photograph<br />pending verification</span>;
}
export function AddProduct({
  product,
  amount = 1,
  className = 'btn-secondary'
}) {
  const {
    addProduct,
    has,
    setOpen
  } = useQuote();
  const selected = has(product.id);
  return <><Buy product={product} amount={amount}/><button type="button" className={product.sell?"btn-secondary":className} onClick={() => {
    addProduct(product, amount);
    toast(product.name + ' added to quote list', {
      id: 'quote-added',
      duration: 5000,
      action: {
        label: 'Review quote',
        onClick: () => setOpen(true)
      }
    });
  }} aria-label={'Add ' + product.name + ' to quote list'}>{selected ? 'Add another' : 'Add to quote'}</button></>;
}
export default function ProductCard({
  product
}) {
  return <article className="catalogue-product"><Link to="/products/$categorySlug/$productSlug" params={{
      categorySlug: product.category,
      productSlug: product.slug
    }} className="catalogue-product-image" aria-label={'View ' + product.name}><ProductImage product={product} /></Link><div className="catalogue-product-body"><p className="product-manufacturer">{product.manufacturer} · {product.subcategory}</p><h3><Link to="/products/$categorySlug/$productSlug" params={{
          categorySlug: product.category,
          productSlug: product.slug
        }}>{product.name}</Link></h3><p className="catalogue-product-spec">{product.description}</p><AddProduct product={product} /></div></article>;
}
