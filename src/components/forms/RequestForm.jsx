import { useId, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { AlertTriangle, Clock, Mail, MessageSquare, Monitor, Phone, Users } from 'lucide-react';
import { getProduct } from '@/commerce/store';
import { enquiryPayload, enquiryText, validateEnquiry } from '@/lib/enquiry-model';

import {request} from '@/commerce/store';
const SUPPORT_STARTED_OPTIONS = [
  { value: 'Today', label: 'Today' },
  { value: 'In the last few days', label: 'Last few days' },
  { value: 'This week', label: 'This week' },
  { value: 'Longer than a week', label: 'Over a week' },
  { value: 'It has been intermittent', label: 'Intermittent' }
];

const SUPPORT_IMPACT_OPTIONS = [
  { value: 'One device or person', label: 'One device or person', note: 'Single workstation or user', Icon: Monitor },
  { value: 'Several people', label: 'Several people', note: 'Shared network or team workflow', Icon: Users },
  { value: 'Work has stopped', label: 'Work has stopped', note: 'Critical disruption — call directly', Icon: AlertTriangle }
];

const REPLY_OPTIONS = [
  { value: 'email', label: 'Email', note: 'Written reply', Icon: Mail },
  { value: 'phone', label: 'Phone call', note: 'Direct voice call', Icon: Phone },
  { value: 'whatsapp', label: 'WhatsApp', note: 'Quick message', Icon: MessageSquare }
];

export default function RequestForm({
  intent = 'general',
  items = [],
  notes = '',
  service = '',
  category = '',
  sourcePage = '',
  initialMessage = '',
  onActivateIntake
}) {
  const prefix = useId().replace(/:/g, '');
  const contactPage = sourcePage === 'contact' && intent === 'general';
  const [form, setForm] = useState({
    name: '',
    organisation: '',
    email: '',
    phone: '',
    preferred: 'email',
    device: '',
    startedAt: '',
    impact: '',
    teamSize: '',
    locations: '',
    message: initialMessage
  });
  const [errors, setErrors] = useState({});
  const [review, setReview] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const [sending,setSending]=useState(false);
  const [receipt,setReceipt]=useState('');
  const attempt=useRef({});
  async function send(){
    if(sending || attempt.current.review!==JSON.stringify(payload))return;
    const token=JSON.stringify(payload);
    if(attempt.current.token!==token)attempt.current={review:token,token,key:crypto.randomUUID()};
    setSending(true);
    try{
      const result=await request('request',payload,attempt.current.key);
      if(!result.reference)throw Error('Delivery not confirmed. Please try again.');
      setReceipt(result.reference);
      requestAnimationFrame(()=>reviewHeading.current?.focus());
    }catch(err){setCopyStatus(err.message)}finally{setSending(false)}
  }
  const summary = useRef(null),
    reviewHeading = useRef(null);
  const payload = enquiryPayload(form, {
    intent,
    items,
    notes,
    service,
    category,
    sourcePage
  }, getProduct);
  const text = enquiryText(payload);
  const setFieldValue = (key, value) => {
    onActivateIntake?.();
    setForm(previous => ({
      ...previous,
      [key]: value
    }));
    if (contactPage) {
      setErrors(previous => {
        if (key === 'preferred') {
          const { email, phone, ...remaining } = previous;
          return email || phone ? remaining : previous;
        }
        if (!previous[key]) return previous;
        const remaining = { ...previous };
        delete remaining[key];
        return remaining;
      });
    }
    setReview(false);
    setCopyStatus('');
  };
  const update = key => event => setFieldValue(key, event.target.value);
  const toggleOption = (key, value) => setFieldValue(key, form[key] === value ? '' : value);
  const field = (key, label, {
    type = 'text',
    hint = '',
    required = false,
    options,
    autoComplete,
    placeholder
  } = {}) => {
    const id = prefix + '-' + key;
    const props = {
      id,
      name: key,
      value: form[key],
      onChange: update(key),
      placeholder,
      required,
      'aria-invalid': !!errors[key],
      'aria-describedby': [hint && id + '-hint', errors[key] && id + '-error'].filter(Boolean).join(' ') || undefined,
      className: 'field'
    };
    return <div className={'request-field field-' + key}><label htmlFor={id}>{label} <span>{required ? '(required)' : '(optional)'}</span></label>{options ? <select {...props}>{options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select> : type === 'textarea' ? <textarea {...props} rows={5} maxLength={5000} /> : <input {...props} type={type} autoComplete={autoComplete} maxLength={key === 'phone' ? 30 : key === 'email' ? 254 : 200} />} {hint && <p id={id + '-hint'} className="field-hint">{hint}</p>}{errors[key] && <p id={id + '-error'} className="field-error">{errors[key]}</p>}</div>;
  };
  const submit = event => {
    event.preventDefault();
    const found = validateEnquiry(form, intent, items);
    setErrors(found);
    if (Object.keys(found).length) {
      setReview(false);
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    attempt.current.review=JSON.stringify(payload);
    setReview(true);
    requestAnimationFrame(() => reviewHeading.current?.focus());
  };
  const download = () => {
    const blob = new Blob([text], {
      type: 'text/plain;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = intent === 'support' ? 'scantop-fault-report-unsent.txt' : 'scantop-enquiry-unsent.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const replyFields = <>
    {field('email', 'Email address', {
      type: 'email',
      autoComplete: 'email',
      required: form.preferred === 'email',
      placeholder: contactPage ? 'name@example.com' : undefined
    })}
    {field('phone', contactPage && form.preferred === 'whatsapp' ? 'WhatsApp number' : 'Phone / WhatsApp', {
      type: 'tel',
      autoComplete: 'tel',
      required: form.preferred !== 'email',
      hint: 'Include your country code.'
    })}
  </>;
  if(receipt)return <section className="request-review" role="status"><h3 tabIndex={-1} ref={reviewHeading}>Thank you, your request is with Scantop.</h3><p>Keep this reference for follow-up.</p><strong style={{overflowWrap:'anywhere'}}>{receipt}</strong></section>;
  return <div className="request-form"  onFocusCapture={() => onActivateIntake?.()}>{!contactPage && <p className="delivery-status">Review your details before sending them to Scantop.</p>}<form noValidate onSubmit={submit} inert={sending}>
    {Object.keys(errors).length > 0 && <div className="form-error-summary" role="alert" tabIndex={-1} ref={summary}><h3>Check these details</h3><ul>{Object.entries(errors).map(([key, message]) => <li key={key}><a href={'#' + prefix + '-' + key} onClick={e => {
              e.preventDefault();
              document.getElementById(prefix + '-' + key)?.focus();
            }}>{message}</a></li>)}</ul></div>}
    {intent === 'support' && <fieldset><legend>The fault</legend>{field('device', 'Device or system affected', {
          required: true,
          hint: 'For example, the office Wi-Fi or your laptop model.'
        })}<div className="visual-option-group"><span className="visual-option-label" id={prefix + '-startedAt-label'}>When did it begin? <span>(optional)</span></span><div className="visual-chip-grid" role="group" aria-labelledby={prefix + '-startedAt-label'}>{SUPPORT_STARTED_OPTIONS.map(opt => <button key={opt.value} type="button" className={'visual-chip' + (form.startedAt === opt.value ? ' is-selected' : '')} aria-pressed={form.startedAt === opt.value} onClick={() => toggleOption('startedAt', opt.value)}><Clock size={15} strokeWidth={1.75} aria-hidden="true" /><span>{opt.label}</span></button>)}</div></div><div className="visual-option-group"><span className="visual-option-label" id={prefix + '-impact-label'}>Effect on work <span>(optional)</span></span><div className="visual-card-grid" role="group" aria-labelledby={prefix + '-impact-label'}>{SUPPORT_IMPACT_OPTIONS.map(({ value, label, note, Icon }) => <button key={value} type="button" className={'visual-choice-card' + (form.impact === value ? ' is-selected' : '') + (value === 'Work has stopped' ? ' is-critical' : '')} aria-pressed={form.impact === value} onClick={() => toggleOption('impact', value)}><Icon size={18} strokeWidth={1.75} aria-hidden="true" /><span><strong>{label}</strong><small>{note}</small></span></button>)}</div></div>{form.impact === 'Work has stopped' && <p className="field-guidance">If work has stopped, use the direct contact details on this page. This form does not book an urgent response.</p>}</fieldset>}
    {intent === 'managed' && <fieldset><legend>Your environment</legend><div className="request-field-pair">{field('teamSize', 'Team or device count', {
            hint: 'An estimate is fine.'
          })}{field('locations', 'Sites or locations')}</div></fieldset>}
    <fieldset><legend className={contactPage ? 'sr-only' : undefined}>{intent === 'support' ? 'How to reach you' : 'Your details'}</legend><div className="request-field-pair">{field('name', 'Your name', {
            required: true,
            autoComplete: 'name'
          })}{field('organisation', 'Organisation', {
            autoComplete: 'organization'
          })}{!contactPage && replyFields}</div>{contactPage ? <>
            <fieldset className="contact-methods">
              <legend>Preferred reply method</legend>
              <div className="contact-method-options">
                {REPLY_OPTIONS.map(({ value, label, Icon }) => (
                  <label key={value} className="contact-method-option">
                    <input type="radio" name="preferred" value={value} checked={form.preferred === value} onChange={update('preferred')} required />
                    <Icon size={18} strokeWidth={1.65} aria-hidden="true" />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="request-field-pair">{replyFields}</div>
          </> : intent === 'support' ? <div className="visual-option-group"><span className="visual-option-label" id={prefix + '-preferred-label'}>Preferred reply method <span>(required)</span></span><div className="visual-card-grid" role="radiogroup" aria-labelledby={prefix + '-preferred-label'}>{REPLY_OPTIONS.map(({ value, label, note, Icon }) => <button key={value} type="button" role="radio" aria-checked={form.preferred === value} className={'visual-choice-card' + (form.preferred === value ? ' is-selected' : '')} onClick={() => setFieldValue('preferred', value)}><Icon size={18} strokeWidth={1.75} aria-hidden="true" /><span><strong>{label}</strong><small>{note}</small></span></button>)}</div></div> : field('preferred', 'Preferred reply method', {
          required: true,
          options: [['email', 'Email'], ['phone', 'Phone call'], ['whatsapp', 'WhatsApp']]
        })}</fieldset>
    {field('message', intent === 'support' ? 'What is happening?' : 'What would you like to discuss?', {
        type: 'textarea',
        required: !(intent === 'quotation' && items.length > 0),
        hint: contactPage ? 'Include enough detail to explain what you need. Use at least 10 characters.' : intent === 'support' ? 'Describe the symptoms, exact error and anything that changed. Do not include passwords.' : intent === 'quotation' && items.length ? 'Your selected equipment is included. Add compatibility, delivery location or other requirements.' : 'Include the equipment, intended use or technical requirement. At least 10 characters.'
      })}
    <p className="field-hint">{contactPage ? 'Review your details before sending them to Scantop.' : 'Your quote list and notes are saved in this browser. Select Send to Scantop to share your request and contact details.'} <Link to="/privacy">Read the privacy notice</Link>.</p>
    <button className="v2-pill v2-primary" type="submit">{intent === 'support' ? 'Review fault report' : 'Review enquiry'}</button>
  </form>{review && attempt.current.review===JSON.stringify(payload) && <section className="request-review" aria-labelledby={prefix + '-review'}><h3 id={prefix + '-review'} ref={reviewHeading} tabIndex={-1}>Review your {intent === 'support' ? 'fault report' : 'enquiry'} — unsent</h3><p>Check the details, then select Send to Scantop. Saving or copying this summary does not send it to Scantop.</p><pre>{text}</pre><div className="v2-actions"><button type="button" disabled={sending} className="v2-pill v2-primary" onClick={send}>{sending?"Sending…":"Send to Scantop"}</button><button type="button" className="btn-secondary" onClick={download}>Save text summary</button><button type="button" className="btn-secondary" onClick={async () => {
          setCopyStatus('Copying…');
          try {
            await navigator.clipboard.writeText(text);
            setCopyStatus('Copied. Nothing has been sent.');
          } catch {
            setCopyStatus('Copy was unavailable. Save the text summary instead.');
          }
        }}>Copy summary</button><button type="button" className="plain-action" disabled={sending} onClick={() => {
          setReview(false);
          document.getElementById(prefix + '-name')?.focus();
        }}>Edit details</button></div><p role="status">{copyStatus}</p></section>}</div>;
}
