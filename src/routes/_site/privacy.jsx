import { createFileRoute, Link } from '@tanstack/react-router';
import { CONTACT } from '@/lib/site-data';
export const Route = createFileRoute('/_site/privacy')({
  head: () => ({
    meta: [{
      title: 'Privacy notice — Scantop IT Solutions'
    }, {
      name: 'description',
      content: 'How Scantop handles your enquiries, orders and saved items.'
    }]
  }),
  component: PrivacyPage
});
function PrivacyPage() {
  return <article className="shell privacy-v2"><h1>How this website handles your information.</h1><p className="delivery-status">Please keep passwords and payment card details out of forms.</p><section><h2>Your quote list</h2><p>Selected equipment, quantities and quote notes are saved in this browser’s local storage so your list survives navigation and reloads. Use “Clear list” in the quote panel to remove the active list. An older saved list may remain under its previous storage key until browser site data is cleared. Quote notes are also stored locally; avoid adding sensitive personal information.</p></section><section><h2>Enquiry and fault forms</h2><p>Selecting “Send to Scantop” stores your contact information and request in our staff workspace so we can respond. Orders store contact details, items, quantities and payment references. Online payments are handled by Paynow. Your cart items are saved in this browser. Contact us below for data corrections or removal requests. Reviewing, copying or saving a summary does not send it to Scantop. Contact details are not saved by the form in local storage; leaving or reloading the page clears the form. Files cannot be uploaded here.</p></section><section><h2>Saved and copied summaries</h2><p>If you choose to save a text summary, the file is saved on your device. Copying places its content on your clipboard. Treat those copies with the same care as any document containing contact or business information.</p></section><section><h2>External contact services</h2><p>Phone, email, WhatsApp, social media and map links open your chosen application or an external service. Information you choose to share there is handled through that service. This site does not embed a map or send form information to it.</p></section><section><h2>Questions</h2><p>Contact <a href={'mailto:' + CONTACT.salesEmail}>{CONTACT.salesEmail}</a> or call <a href={CONTACT.landlineHref}>{CONTACT.landline}</a> with questions about this notice.</p></section><Link className="btn-secondary" to="/contact">Contact Scantop</Link></article>;
}
