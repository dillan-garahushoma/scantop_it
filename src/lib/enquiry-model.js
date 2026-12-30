import { quotePayload } from './quote-model.js';
export const INTENTS = ['quotation', 'service', 'managed', 'general', 'support'];
const clean = (value, limit = 200) => typeof value === 'string' ? value.trim().slice(0, limit) : '';
function validateContact(form, minimumNameLength = 2) {
  const errors = {};
  const needsPhone = form.preferred === 'phone' || form.preferred === 'whatsapp';
  if (clean(form.name).length < minimumNameLength) {
    errors.name = minimumNameLength === 1 ? 'Enter your full name.' : 'Enter your name (at least 2 characters).';
  }
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Enter a valid email address, such as name@example.com.';
  if (form.preferred !== 'email' && !needsPhone && !clean(form.email) && !clean(form.phone)) {
    errors.email = 'Enter an email address or phone number so Scantop can reply.';
  }
  if (form.phone && !/^[+\d\s().-]{7,30}$/.test(form.phone.trim())) errors.phone = 'Enter a phone number with at least 7 digits, including the country code where needed.';
  if (form.phone && form.phone.replace(/\D/g, '').length < 7) errors.phone = 'Enter a phone number with at least 7 digits.';
  if (form.preferred === 'email' && !clean(form.email)) errors.email = 'Add your email address or choose phone / WhatsApp as your reply method.';
  if (needsPhone && !clean(form.phone)) errors.phone = form.preferred === 'whatsapp'
    ? 'Add your WhatsApp number or choose email as your reply method.'
    : 'Add your phone number or choose email as your reply method.';
  return errors;
}

export function validateEnquiry(form, type = 'general', items = []) {
  const errors = validateContact(form);
  if (type === 'support' && !clean(form.device)) errors.device = 'Tell us which device or system is affected.';
  if (clean(form.message, 5000).length < 10 && !(type === 'quotation' && items.length)) errors.message = 'Describe the requirement in at least 10 characters.';
  return errors;
}

// The guided flow only supplies an equipment category, impact and an optional note.
// Keep the existing payload shape without inventing a diagnosis or retaining unused contact details.
function supportFields(request) {
  const { name, organisation, email, phone, preferred, equipment, impact, note } = request;
  return {
    name, organisation, preferred, impact,
    email: preferred === 'email' ? clean(email, 254) : '',
    phone: preferred === 'email' ? '' : clean(phone, 30),
    device: equipment,
    message: note,
  };
}

export function validateSupportRequest(request) {
  const fields = supportFields(request);
  const errors = validateContact(fields, 1);
  if (fields.preferred !== 'email') delete errors.email;
  if (fields.phone && (!/^\+?[\d\s().-]+$/.test(fields.phone) || fields.phone.replace(/\D/g, '').length > 15)) {
    errors.phone = 'Enter a valid phone number, including the country code where needed.';
  }
  if (!clean(fields.device)) errors.equipment = 'Choose the equipment or system you need help with.';
  if (!clean(fields.impact)) errors.impact = 'Choose how the issue is affecting you.';
  return errors;
}

export function supportPayload(form) {
  const payload = enquiryPayload(supportFields(form), { intent: 'support', sourcePage: 'support' });
  // Send the selected equipment and impact even when the customer skipped the optional note.
  payload.message = [payload.device, payload.impact, payload.message].filter(Boolean).join(' — ');
  return payload;
}

export function supportRequestText(request) {
  const payload = enquiryPayload(supportFields(request), { intent: 'support', sourcePage: 'support' });
  return enquiryText(payload, 'Technical support request');
}
export function enquiryPayload(form, context = {}, lookup = () => undefined) {
  return {
    version: 1,
    type: INTENTS.includes(context.intent) ? context.intent : 'general',
    name: clean(form.name),
    organisation: clean(form.organisation),
    email: clean(form.email, 254),
    phone: clean(form.phone, 30),
    preferred: ['email', 'phone', 'whatsapp'].includes(form.preferred) ? form.preferred : 'email',
    message: clean(form.message, 5000),
    device: clean(form.device),
    startedAt: clean(form.startedAt),
    impact: clean(form.impact),
    teamSize: clean(form.teamSize),
    locations: clean(form.locations),
    service: clean(context.service),
    category: clean(context.category),
    notes: clean(context.notes, 5000),
    sourcePage: clean(context.sourcePage),
    items: quotePayload(context.items || [], lookup)
  };
}
export function enquiryText(payload, heading) {
  const labels = {
    quotation: 'Product quotation',
    service: 'Technical service',
    managed: 'Managed IT support',
    general: 'General enquiry',
    support: 'Fault report'
  };
  const details = [
    ['Name', payload.name], ['Organisation', payload.organisation],
    ['Email', payload.email], ['Phone', payload.phone],
    ['Preferred reply', payload.preferred], ['Service', payload.service],
    ['Category', payload.category], ['Device / system', payload.device],
    ['Began', payload.startedAt], ['Impact', payload.impact],
    ['Team / devices', payload.teamSize], ['Locations', payload.locations],
  ].filter(([, value]) => Boolean(value)).map(([label, value]) => `${label}: ${value}`);
  const equipment = (payload.items || []).map(item =>
    `${item.quantity} × ${item.name}${item.productId ? ' [' + item.productId + ']' : ' [requirement; specification to confirm]'}`
  );
  return [heading || labels[payload.type] || 'Enquiry', 'UNSENT — prepared locally', '',
    ...details, ...equipment, ...(payload.notes ? [`Quote notes: ${payload.notes}`] : []),
    ...(payload.message ? ['', payload.message] : []),
  ].join('\n');
}
