import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import EnquiryForm from '@/components/forms/EnquiryForm';
import DirectContacts from '@/components/site/DirectContacts';
import { useQuote } from '@/lib/QuoteContext';
import { ENQUIRY_INTENTS, getService, getCategory } from '@/lib/site-data';
import { getProduct } from '@/commerce/store';
export const Route = createFileRoute('/_site/enquiry')({
  validateSearch: search => ({
    intent: ENQUIRY_INTENTS[search.intent] ? search.intent : undefined,
    service: getService(search.service)?.id,
    category: getCategory(search.category)?.slug
  }),
  head: () => ({
    meta: [{
      title: 'Quotation & service enquiries — Scantop IT Solutions'
    }, {
      name: 'description',
      content: 'Prepare an equipment quotation or technical service enquiry. Review individual products, quantities and requirements with Scantop IT Solutions, Harare.'
    }]
  }),
  component: EnquiryPage
});
function EnquiryPage() {
  const search = Route.useSearch(),
    navigate = useNavigate();
  const {
    items,
    notes,
    setNotes,
    setQuantity,
    remove
  } = useQuote();
  const intent = search.intent || 'quotation',
    service = getService(search.service),
    category = getCategory(search.category);
  return <div className="enquiry-page-v2"><section className="shell enquiry-opening"><h1>{ENQUIRY_INTENTS[intent].title}</h1><p>{ENQUIRY_INTENTS[intent].blurb}</p></section><div className="shell enquiry-layout-v2"><div><label className="enquiry-intent" htmlFor="enquiry-intent">What is this about?<select id="enquiry-intent" value={intent} onChange={e => navigate({
            to: '/enquiry',
            search: previous => ({
              ...previous,
              intent: e.target.value,
              service: undefined
            })
          })}>{Object.entries(ENQUIRY_INTENTS).map(([key, value]) => <option key={key} value={key}>{value.label}</option>)}</select></label>{service && <p className="enquiry-context">Service of interest: <strong>{service.name}</strong></p>}{category && <p className="enquiry-context">Equipment category: <strong>{category.name}</strong></p>}
 {items.length > 0 && <section className="enquiry-quote-summary" aria-labelledby="selected-equipment"><div className="quote-summary-heading"><h2 id="selected-equipment">Your selected equipment</h2><Link to="/products">Add equipment</Link></div><ul>{items.map(item => {
              const product = getProduct(item.productId);
              return <li key={item.key}><div>{product ? <Link to="/products/$categorySlug/$productSlug" params={{
                    categorySlug: product.category,
                    productSlug: product.slug
                  }}>{item.name}</Link> : <strong>{item.name}</strong>}<p>{item.kind === 'product' ? item.categoryName : 'Requirement · exact specification to confirm'}</p></div><label>Quantity<input aria-label={'Quantity of ' + item.name} type="number" min="1" max="999" step="1" value={item.quantity} onChange={e => setQuantity(item.key, e.target.value)} /></label><button type="button" className="plain-action" aria-label={'Remove ' + item.name} onClick={() => remove(item.key)}>Remove</button></li>;
            })}</ul><label className="request-field">Quote notes <span>(optional)</span><textarea className="field" rows={3} maxLength={5000} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Preferred specifications, compatibility or procurement details" /></label></section>}
 <EnquiryForm key={[intent, service?.id, category?.slug].join('/')} intent={intent} presetItems={intent==='quotation'?items:[]} presetService={service?.id || ''} category={category?.slug || ''} notes={intent==='quotation'?notes:''} sourcePage="enquiry" /></div><div><DirectContacts /><div className="enquiry-next"><h2>From requirement to agreement.</h2><p>Discuss specifications and context, confirm the quotation and agree the next steps before work proceeds.</p><Link to="/support">Need help with a fault?</Link></div></div></div></div>;
}
