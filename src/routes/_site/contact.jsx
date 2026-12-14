import { createFileRoute, Link } from '@tanstack/react-router';
import EnquiryForm from '@/components/forms/EnquiryForm';
import { CONTACT } from '@/lib/site-data';
export const Route = createFileRoute('/_site/contact')({
  head: () => ({
    meta: [{
      title: 'Contact Scantop — Belvedere Square, Harare'
    }, {
      name: 'description',
      content: 'Visit Scantop IT Solutions in Belvedere Square, Harare. Call +263 242 740557, WhatsApp +263 719 204596 or email sales@scantop.co.zw.'
    }]
  }),
  component: ContactPage
});
function ContactPage() {
  return <div className="contact-page-v2"><section className="contact-hero-v2"><div className="contact-hero-copy"><h1>A conversation<br />starts here.</h1><p>Visit Belvedere, call with a technical question or bring us the equipment specification you are looking for.</p><div className="v2-actions"><a className="v2-pill v2-primary" href="#contact-enquiry">Send a message</a><a className="v2-pill" href={CONTACT.landlineHref}>Call {CONTACT.landline}</a></div></div><figure className="contact-hero-art"><picture><source media="(max-width:767px)" srcSet="/assets/editorial/contact-consultation-mobile-768.webp" /><img src="/assets/editorial/contact-consultation-desk-668.webp" width="668" height="756" fetchPriority="high" alt="Illustrative study of a sunlit consultation desk with a closed laptop, specification notebook and two professionals' hands reviewing plans, not a photograph of Scantop premises." /></picture><figcaption>Illustrative consultation study</figcaption></figure></section><section className="contact-band-v2"><div className="shell contact-facts-grid"><div className="contact-facts-v2"><h2>Find us in Belvedere.</h2><address>{CONTACT.addressLines.map(line => <span key={line}>{line}<br /></span>)}</address><a className="v2-pill" href={CONTACT.mapsHref} target="_blank" rel="noreferrer">Open directions</a></div><dl className="contact-facts-list"><div><dt>Call</dt><dd><a href={CONTACT.landlineHref}>{CONTACT.landline}</a></dd></div><div><dt>WhatsApp</dt><dd><a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">{CONTACT.mobile}</a></dd></div><div><dt>Email</dt><dd><a href={'mailto:' + CONTACT.salesEmail}>{CONTACT.salesEmail}</a></dd></div><div><dt>Hours</dt><dd>Monday–Friday<br />08:00–16:30</dd></div></dl></div></section><section className="contact-map-band" aria-labelledby="contact-map-title"><div className="shell contact-map-grid"><div className="contact-map-copy"><h2 id="contact-map-title">Belvedere Square, Harare.</h2><p>Corner Princess &amp; Burton Roads, Belvedere. Open Monday to Friday, 08:00–16:30 for walk-in enquiries, fault drop-offs and quotation discussions.</p><a className="btn-secondary" href={CONTACT.mapsHref} target="_blank" rel="noreferrer">Open in Google Maps</a></div><div className="contact-map-frame"><iframe title="Map showing Belvedere Square, Corner Princess and Burton Roads, Belvedere, Harare" src={CONTACT.mapEmbedHref} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div></div></section><section id="contact-enquiry" className="shell contact-form-layout"><div><h2>Start a conversation.</h2><p>For a fault, <Link to="/support">describe the problem</Link>. For an equipment list, <Link to="/enquiry" search={{
            intent: 'quotation'
          }}>prepare a quotation enquiry</Link>.</p></div><EnquiryForm intent="general" sourcePage="contact" /></section></div>;
}
