import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import {
  ArrowLeft, ArrowRight, BatteryCharging, Check, Copy, Download, Ellipsis, Laptop,
  Mail, MessageCircle, Phone, Printer, Server, Video, Wifi,
} from 'lucide-react';
import SupportContextPanel from './SupportContextPanel';
import { request } from '@/commerce/store';
import { supportPayload, supportRequestText, validateSupportRequest } from '@/lib/enquiry-model';
import { CONTACT } from '@/lib/site-data';

const STEPS = [
  {
    label: 'Equipment',
    question: 'What needs attention?',
    description: 'Choose the equipment or system you need help with.',
  },
  {
    label: 'Impact',
    question: 'How is it affecting you?',
    description: 'This helps us understand how urgently you need assistance.',
  },
  {
    label: 'Contact',
    question: 'How can we reach you?',
    description: 'Leave your contact details and let our team take it from here.',
  },
];

const EQUIPMENT = [
  { label: 'Computer or laptop', Icon: Laptop },
  { label: 'Internet or network', Icon: Wifi },
  { label: 'Printer or scanner', Icon: Printer },
  { label: 'Server or storage', Icon: Server },
  { label: 'Security or CCTV', Icon: Video },
  { label: 'Power or UPS', Icon: BatteryCharging },
];

const IMPACT = [
  { label: "I can't work at all", description: 'The problem has stopped my work.' },
  { label: "It's disrupting my work", description: 'Things are working, but not properly.' },
  { label: 'It needs attention', description: 'I can still work for now.' },
  { label: "I'm not sure", description: "I'd like someone to take a look." },
];

const METHODS = [
  { value: 'whatsapp', label: 'WhatsApp', contactLabel: 'WhatsApp number', Icon: MessageCircle },
  { value: 'phone', label: 'Phone', contactLabel: 'Phone number', Icon: Phone },
  { value: 'email', label: 'Email', contactLabel: 'Email address', Icon: Mail },
];

const INITIAL_FORM = {
  equipment: '', impact: '', name: '', organisation: '', preferred: 'whatsapp',
  email: '', phone: '', note: '',
};

function SupportChoice({ label, description, Icon, selected, onSelect, quiet = false }) {
  return (
    <button
      type="button"
      className={'support-choice' + (quiet ? ' support-choice-quiet' : '')}
      aria-pressed={selected}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
      }}
    >
      {Icon && <Icon className="support-choice-icon" strokeWidth={1.65} aria-hidden="true" />}
      <span>
        <strong>{label}</strong>
        {description && <small>{description}</small>}
      </span>
      {selected ? <Check className="support-choice-mark" size={17} aria-hidden="true" /> :
        <ArrowRight className="support-choice-mark" size={17} aria-hidden="true" />}
    </button>
  );
}

function SupportField({ id, name, label, value, onChange, error, type = 'text', required = false, autoComplete, maxLength = 200 }) {
  const inputProps = {
    id, name, value, required, autoComplete, maxLength,
    onChange: (event) => onChange(name, event.target.value),
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? id + '-error' : undefined,
    className: 'field',
  };

  return (
    <div className="support-field">
      <label htmlFor={id}>{label}{!required && <span> (optional)</span>}</label>
      {type === 'textarea' ? <textarea {...inputProps} rows={2} /> : <input {...inputProps} type={type} />}
      {error && <p id={id + '-error'} className="field-error">{error}</p>}
    </div>
  );
}

function PreparedRequest({ send, sending, error, receipt, text, headingRef, headingId, onEdit, onReset }) {
  const [copyStatus, setCopyStatus] = useState('');

  if (receipt) return (
    <section role="status">
      <h2 id={headingId} ref={headingRef} tabIndex={-1}>Your request is with Scantop.</h2>
      <p className="support-step-description">Keep this reference for follow-up.</p>
      <p style={{overflowWrap: 'anywhere'}}>{receipt}</p>
      <button type="button" className="support-back" disabled={sending} onClick={onReset}>New request</button>
    </section>
  );
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus('Summary copied.');
    } catch {
      setCopyStatus('Copy was unavailable. You can save the text summary instead.');
    }
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'scantop-support-request-unsent.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <>
      <h2 id={headingId} ref={headingRef} tabIndex={-1}>Request prepared</h2>
      <p className="support-step-description support-share-note">
        Check the summary and select Send to Scantop. You can also share it by{' '}
        <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">WhatsApp</a> or{' '}
        <a href={'mailto:' + CONTACT.salesEmail}>email</a>.
      </p>
      <pre className="support-prepared-text" tabIndex={0} role="region" aria-label="Prepared support summary">{text}</pre>
      <div className="support-prepared-actions">
        <button type="button" className="v2-pill v2-primary" disabled={sending} onClick={send}>
          {sending ? 'Sending…' : 'Send to Scantop'} <ArrowRight size={16} aria-hidden="true" />
        </button>
        <button type="button" className="v2-pill" onClick={copy}>
          <Copy size={16} aria-hidden="true" /> Copy summary
        </button>
        <button type="button" className="v2-pill" onClick={download}>
          <Download size={16} aria-hidden="true" /> Save text summary
        </button>
      </div>
      <p className="support-copy-status" role="status">{error || copyStatus}</p>
      <div className="support-prepared-actions">
        <button type="button" className="support-back" disabled={sending} onClick={onEdit}>
          <ArrowLeft size={16} aria-hidden="true" /> Edit details
        </button>
        <button type="button" className="support-back" disabled={sending} onClick={onReset}>New request</button>
      </div>
    </>
  );
}

export default function SupportForm() {
  const prefix = useId();
  const headingId = prefix + '-heading';
  const [form, setForm] = useState(INITIAL_FORM);
  const [activeStep, setActiveStep] = useState(0);
  const [direction, setDirection] = useState('');
  const [errors, setErrors] = useState({});
  const [preparedText, setPreparedText] = useState('');
  const [sending, setSending] = useState(false);
  const [deliveryError, setDeliveryError] = useState('');
  const [receipt, setReceipt] = useState('');
  const attempt = useRef({});
  async function send() {
    if (sending || receipt) return;
    const payload = supportPayload(form);
    const token = JSON.stringify(payload);
    if (attempt.current.token !== token) attempt.current = { token, key: crypto.randomUUID() };
    setSending(true);
    setDeliveryError('');
    try {
      const result = await request('request', payload, attempt.current.key);
      if (!result?.reference) throw Error('Delivery not confirmed. Try again.');
      setReceipt(result.reference);
      requestAnimationFrame(() => headingRef.current?.focus());
    } catch (err) {
      setDeliveryError(err.message);
    } finally {
      setSending(false);
    }
  }
  const advanceTimer = useRef(null);
  const headingRef = useRef(null);
  const formRef = useRef(null);
  const shouldFocusHeading = useRef(false);

  useEffect(() => () => window.clearTimeout(advanceTimer.current), []);

  useLayoutEffect(() => {
    if (!shouldFocusHeading.current) return;
    shouldFocusHeading.current = false;
    const heading = headingRef.current;
    heading.focus({ preventScroll: true });

    const intake = formRef.current.parentElement;
    const topInset = parseFloat(window.getComputedStyle(intake).scrollMarginTop);
    const bounds = heading.getBoundingClientRect();
    if (bounds.top < topInset || bounds.bottom > window.innerHeight) {
      intake.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }, [activeStep, preparedText]);

  const goToStep = (next) => {
    window.clearTimeout(advanceTimer.current);
    advanceTimer.current = null;
    shouldFocusHeading.current = true;
    setDirection(next < activeStep ? 'back' : 'forward');
    setActiveStep(next);
    setErrors({});
    setPreparedText('');
    setDeliveryError('');
    setReceipt('');
  };

  const selectAndAdvance = (key, value) => {
    if (advanceTimer.current !== null) return;
    setForm((current) => ({ ...current, [key]: value }));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    advanceTimer.current = window.setTimeout(() => goToStep(activeStep + 1), reduceMotion ? 0 : 125);
  };

  const setField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (key === 'preferred') return { ...current, phone: undefined, email: undefined };
      return current[key] ? { ...current, [key]: undefined } : current;
    });
  };

  const submit = (event) => {
    event.preventDefault();
    if (activeStep !== 2 || preparedText) return;
    const validation = validateSupportRequest(form);
    const contactKey = form.preferred === 'email' ? 'email' : 'phone';
    setErrors(validation);
    if (validation.equipment || validation.impact) {
      goToStep(validation.equipment ? 0 : 1);
      return;
    }
    const invalidField = ['name', contactKey].find((key) => validation[key]);
    if (invalidField) {
      requestAnimationFrame(() => document.getElementById(prefix + '-' + invalidField)?.focus());
      return;
    }
    shouldFocusHeading.current = true;
    setDirection('forward');
    setPreparedText(supportRequestText(form));
  };

  const field = (name, label, props = {}) => (
    <SupportField
      id={prefix + '-' + name}
      name={name}
      label={label}
      value={form[name]}
      onChange={setField}
      error={errors[name]}
      {...props}
    />
  );

  const { question, description } = STEPS[activeStep];
  const method = METHODS.find(({ value }) => value === form.preferred);
  const isEmail = form.preferred === 'email';

  return (
    <>
      <form
        ref={formRef}
        className="support-form"
        aria-labelledby={headingId}
        noValidate
        onSubmit={submit}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && event.target.tagName === 'INPUT') event.preventDefault();
        }}
      >
        <nav className="support-progress" aria-label="Support request progress">
          <ol>
            {STEPS.map(({ label }, index) => (
              <li
                key={label}
                aria-current={index === activeStep ? 'step' : undefined}
                className={index < activeStep ? 'is-complete' : undefined}
              >
                {index < activeStep ? (
                  <button type="button" disabled={sending || !!receipt} onClick={() => goToStep(index)}>
                    <Check size={13} strokeWidth={2.25} aria-hidden="true" /> {label}
                  </button>
                ) : <span>{label}</span>}
              </li>
            ))}
          </ol>
        </nav>

        <div className="support-step" key={preparedText ? 'prepared' : activeStep} data-direction={direction}>
          {preparedText ? (
            <PreparedRequest
              send={send}
              sending={sending}
              error={deliveryError}
              receipt={receipt}
              text={preparedText}
              headingRef={headingRef}
              headingId={headingId}
              onEdit={() => goToStep(2)}
              onReset={() => {
                attempt.current = {};
                setForm(INITIAL_FORM);
                goToStep(0);
              }}
            />
          ) : (
            <>
              <h2 id={headingId} ref={headingRef} tabIndex={-1}>{question}</h2>
              <p className="support-step-description">{description}</p>

              {activeStep === 0 && (
                <div role="group" aria-labelledby={headingId} className="support-equipment">
                  {EQUIPMENT.map((option) => (
                    <SupportChoice
                      key={option.label}
                      {...option}
                      selected={form.equipment === option.label}
                      onSelect={() => selectAndAdvance('equipment', option.label)}
                    />
                  ))}
                  <SupportChoice
                    label="Something else"
                    Icon={Ellipsis}
                    quiet
                    selected={form.equipment === 'Something else'}
                    onSelect={() => selectAndAdvance('equipment', 'Something else')}
                  />
                </div>
              )}

              {activeStep === 1 && (
                <div role="group" aria-labelledby={headingId} className="support-impact">
                  {IMPACT.map((option) => (
                    <SupportChoice
                      key={option.label}
                      {...option}
                      selected={form.impact === option.label}
                      onSelect={() => selectAndAdvance('impact', option.label)}
                    />
                  ))}
                </div>
              )}

              {activeStep === 2 && (
                <div className="support-contact">
                  <div className="support-contact-names">
                    {field('name', 'Full name', { required: true, autoComplete: 'name' })}
                    {field('organisation', 'Company or organisation', { autoComplete: 'organization' })}
                  </div>
                  <fieldset className="support-methods">
                    <legend>Preferred contact method</legend>
                    <div className="support-method-options">
                      {METHODS.map(({ value, label, Icon }) => (
                        <label key={value}>
                          <input
                            type="radio"
                            name="preferred"
                            value={value}
                            checked={form.preferred === value}
                            onChange={() => setField('preferred', value)}
                          />
                          <Icon size={16} strokeWidth={1.75} aria-hidden="true" /> {label}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <div className="support-contact-details">
                    {field(
                      isEmail ? 'email' : 'phone',
                      method.contactLabel,
                      {
                        type: isEmail ? 'email' : 'tel',
                        autoComplete: isEmail ? 'email' : 'tel',
                        maxLength: isEmail ? 254 : 30,
                        required: true,
                      },
                    )}
                    {field('note', 'Additional note', { type: 'textarea', maxLength: 5000 })}
                  </div>
                  <dl className="support-review" aria-label="Request summary">
                    <div><dt>Equipment</dt><dd>{form.equipment}</dd></div>
                    <div><dt>Impact</dt><dd>{form.impact}</dd></div>
                    <div><dt>Reply via</dt><dd>{method.label}</dd></div>
                  </dl>
                </div>
              )}

              {activeStep > 0 && (
                <div className="support-step-actions">
                  <button type="button" className="support-back" onClick={() => goToStep(activeStep - 1)}>
                    <ArrowLeft size={17} aria-hidden="true" /> Back
                  </button>
                  {activeStep === 2 && (
                    <button type="submit" className="v2-pill v2-primary">
                      Review support request <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  )}
                </div>
              )}

              {activeStep === 2 && (
                <p className="support-delivery-note">
                  Review your details before sending. <Link to="/privacy">Privacy notice</Link>
                </p>
              )}
            </>
          )}
        </div>
      </form>
      <SupportContextPanel activeStep={activeStep} />
    </>
  );
}
