import { useState } from 'react';
import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { getProductBySlug } from '@/lib/catalogue';
import { getCategory } from '@/lib/site-data';
import { ProductImage, AddProduct } from '@/components/products/ProductCard';
export const Route = createFileRoute('/_site/products/$categorySlug/$productSlug')({
  loader: ({
    params
  }) => {
    const p = getProductBySlug(params.productSlug);
    if (!p || p.category !== params.categorySlug) throw notFound();
    return p;
  },
  head: ({
    loaderData: p
  }) => ({
    meta: [{
      title: (p?.name || 'Equipment') + ' — Scantop IT Solutions'
    }, {
      name: 'description',
      content: p ? p.description + '. Discuss current configuration and a quotation.' : 'Equipment information.'
    }]
  }),
  component: ProductDetail
});
function ProductDetail() {
  const p = Route.useLoaderData();
  const [amount, setAmount] = useState(1);
  const [closer, setCloser] = useState(false);
  return <section className="shell product-detail-v2"><nav className="v2-breadcrumb" aria-label="Breadcrumb"><Link to="/products">Equipment</Link><span>/</span><Link to="/products/$categorySlug/" params={{
        categorySlug: p.category
      }}>{getCategory(p.category).name}</Link><span>/</span><span>{p.model || p.name}</span></nav><div className="product-detail-grid"><div>{p.images.length ? <Dialog.Root><Dialog.Trigger className={'detail-photo' + (closer ? ' is-close' : '')} aria-label={'Enlarge ' + p.name + ' photograph'}><ProductImage product={p} priority /></Dialog.Trigger><Dialog.Portal><Dialog.Overlay className="v2-overlay" /><Dialog.Content className="image-lightbox" aria-describedby={undefined}><Dialog.Title className="sr-only">{p.name} photograph</Dialog.Title><Dialog.Close className="icon-control" aria-label="Close photograph"><X /></Dialog.Close><img src={p.images[0].src} width={p.images[0].width} height={p.images[0].height} alt={p.images[0].alt} /></Dialog.Content></Dialog.Portal></Dialog.Root> : <div className="detail-photo"><span className="catalogue-image-missing">A verified product photograph is being confirmed.</span></div>}{p.images.length > 0 && <div className="gallery-controls"><button type="button" aria-pressed={!closer} onClick={() => setCloser(false)}>Complete image</button><button type="button" aria-pressed={closer} onClick={() => setCloser(true)}>Closer crop</button><p>One historical source view</p></div>}</div><div className="product-detail-copy"><p className="product-manufacturer">{p.manufacturer} · {p.subcategory}</p><h1>{p.name}</h1><p className="detail-description">{p.description}</p><table className="detail-specifications"><caption className="sr-only">Historical product specifications</caption><tbody>{Object.entries(p.specifications).map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table><div className="detail-purchase"><label htmlFor="product-quantity">Quantity<input id="product-quantity" type="number" min={1} max={999} inputMode="numeric" value={amount} onChange={e => setAmount(Math.min(999, Math.max(1, Math.floor(Number(e.target.value) || 1))))} /></label><AddProduct product={p} amount={amount} className="btn-primary" /></div><p className="catalogue-evidence-note">Configuration, availability and price are confirmed through a quotation.</p><details className="product-evidence"><summary>Product evidence & verification</summary><p>{p.provenance.verification}.</p>{p.provenance.issues.map(issue => <p key={issue}>{issue}</p>)}<p><a href={p.provenance.sourceUrl} target="_blank" rel="noreferrer">Historical listing source</a>{p.provenance.manufacturerSource && <> · <a href={p.provenance.manufacturerSource} target="_blank" rel="noreferrer">Manufacturer reference</a></>}</p><p>Record {p.id}</p></details></div></div><div className="detail-service-link"><div><h2>Make it work in your environment.</h2><p>Discuss configuration, networking or technical support alongside your equipment.</p></div><Link to="/enquiry" search={{
        intent: 'service',
        service: p.category === 'servers-storage' ? 'network' : 'support'
      }} className="btn-secondary">Discuss technical help</Link></div></section>;
}
