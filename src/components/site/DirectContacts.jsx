import { Phone, Mail, MessageCircle } from 'lucide-react';
import { CONTACT } from '@/lib/site-data';
export default function DirectContacts({
  urgent = false
}) {
  return <aside className="direct-contacts"><h2>{urgent ? 'If work has stopped, talk to us.' : 'Prefer a conversation?'}</h2><p>{urgent ? 'Call or message with the device, symptoms and effect on work.' : 'Discuss a model, equipment list or technical requirement directly.'}</p><ul><li><a href={CONTACT.landlineHref}><Phone size={19} aria-hidden="true" /><span><small>Office</small>{CONTACT.landline}</span></a></li><li><a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer"><MessageCircle size={19} aria-hidden="true" /><span><small>WhatsApp</small>{CONTACT.mobile}</span></a></li><li><a href={'mailto:' + CONTACT.salesEmail}><Mail size={19} aria-hidden="true" /><span><small>Email</small>{CONTACT.salesEmail}</span></a></li></ul><p className="direct-hours">Monday–Friday · 08:00–16:30</p></aside>;
}
