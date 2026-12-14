import { useId, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Mail,
  MessageSquare,
  Monitor,
  Phone,
  RotateCcw,
  Users,
} from 'lucide-react';
import Stepper02 from '@/components/ui/stepper-02';
import { getProduct } from '@/lib/catalogue';
import { enquiryPayload, enquiryText, validateEnquiry } from '@/lib/enquiry-model';
import { CONTACT } from '@/lib/site-data';

export const SUPPORT_STEPS = [
  {
    id: 1,
    value: 'fault',
    title: 'Fault details',
    shortTitle: 'Fault',
    description: 'Device & symptoms',
  },
  {
    id: 2,
    value: 'impact',
    title: 'Timing & impact',
    shortTitle: 'Impact',
    description: 'When & severity',
  },
  {
    id: 3,
    value: 'contact',
    title: 'Contact & reply',
    shortTitle: 'Reply',
    description: 'How to reach you',
  },
];

const SUPPORT_STARTED_OPTIONS = [
  { value: 'Today', label: 'Today' },
  { value: 'In the last few days', label: 'Last few days' },
  { value: 'This week', label: 'This week' },
  { value: 'Longer than a week', label: 'Over a week' },
  { value: 'It has been intermittent', label: 'Intermittent' },
];

const SUPPORT_IMPACT_OPTIONS = [
  {
    value: 'One device or person',
    label: 'One device or person',
    note: 'Single workstation or user',
    Icon: Monitor,
  },
  {
    value: 'Several people',
    label: 'Several people',
    note: 'Shared network or team workflow',
    Icon: Users,
  },
  {
    value: 'Work has stopped',
    label: 'Work has stopped',
    note: 'Critical disruption — call directly',
    Icon: AlertTriangle,
  },
];

const REPLY_OPTIONS = [
  { value: 'email', label: 'Email', note: 'Written reply', Icon: Mail },
  { value: 'phone', label: 'Phone call', note: 'Direct voice call', Icon: Phone },
  { value: 'whatsapp', label: 'WhatsApp', note: 'Quick message', Icon: MessageSquare },
];

const INITIAL_FORM = {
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
  message: '',
};

const STEP_FIELDS = {
  0: ['device', 'message'],
  1: [],
  2: ['name', 'organisation', 'email', 'phone', 'preferred'],
};

function fieldStepIndex(key) {
  return STEP_FIELDS[0].includes(key) ? 0 : 2;
}

export default function SupportForm({ onProgressChange }) {
  const prefix = useId().replace(/:/g, '');
  const [form, setForm] = useState(INITIAL_FORM);
  const [activeStep, setActiveStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [review, setReview] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const summaryRef = useRef(null);
  const reviewHeadingRef = useRef(null);

  const payload = enquiryPayload(form, { intent: 'support', sourcePage: 'support' }, getProduct);
  const summaryText = enquiryText(payload);

  const notifyProgress = (nextForm, nextStep, nextReview) => {
    onProgressChange?.({ form: nextForm, activeStep: nextStep, review: nextReview });
  };

  const setFieldValue = (key, value) => {
    const nextForm = { ...form, [key]: value };
    setForm(nextForm);
    setReview(false);
    setCopyStatus('');
    if (errors[key] || (key === 'preferred' && (errors.email || errors.phone))) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        if (key === 'preferred') {
          delete copy.email;
          delete copy.phone;
        }
        return copy;
      });
    }
    notifyProgress(nextForm, activeStep, false);
  };

  const toggleOption = (key, value) => {
    setFieldValue(key, form[key] === value ? '' : value);
  };

  const goToStep = (nextIdx) => {
    setErrors({});
    setActiveStep(nextIdx);
    notifyProgress(form, nextIdx, review);
  };

  const focusField = (key) => {
    const targetStep = fieldStepIndex(key);
    if (targetStep !== activeStep) {
      setActiveStep(targetStep);
      notifyProgress(form, targetStep, false);
    }
    setTimeout(() => {
      document.getElementById(`${prefix}-${key}`)?.focus();
    }, 220);
  };

  const handleContinue = () => {
    const allErrors = validateEnquiry(form, 'support');
    const stepKeys = STEP_FIELDS[activeStep] || [];
    const stepErrors = {};
    for (const key of stepKeys) {
      if (allErrors[key]) stepErrors[key] = allErrors[key];
    }

    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setErrors({});
    const nextStep = Math.min(activeStep + 1, SUPPORT_STEPS.length - 1);
    const nextMax = Math.max(maxStep, nextStep);
    setActiveStep(nextStep);
    setMaxStep(nextMax);
    notifyProgress(form, nextStep, false);
  };

  const handleBack = () => {
    if (activeStep <= 0) return;
    const prevStep = activeStep - 1;
    setErrors({});
    setActiveStep(prevStep);
    notifyProgress(form, prevStep, false);
  };

  const handleSubmit = (event) => {
    event?.preventDefault?.();
    if (activeStep < SUPPORT_STEPS.length - 1) {
      handleContinue();
      return;
    }

    const found = validateEnquiry(form, 'support');
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setReview(false);
      const firstErrorKey = Object.keys(found)[0];
      const errStep = fieldStepIndex(firstErrorKey);
      if (errStep !== activeStep) {
        setActiveStep(errStep);
      }
      notifyProgress(form, errStep, false);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setReview(true);
    notifyProgress(form, activeStep, true);
    requestAnimationFrame(() => reviewHeadingRef.current?.focus());
  };

  const handleDownload = () => {
    const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'scantop-fault-report-unsent.txt';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleCopy = async () => {
    setCopyStatus('Copying summary…');
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopyStatus('Copied. Share it via WhatsApp, email, or phone.');
    } catch {
      setCopyStatus('Copy was unavailable. Save the text summary instead.');
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setActiveStep(0);
    setMaxStep(0);
    setReview(false);
    setCopyStatus('');
    notifyProgress(INITIAL_FORM, 0, false);
  };

  const renderField = (key, label, { type = 'text', hint = '', required = false, autoComplete } = {}) => {
    const id = `${prefix}-${key}`;
    const describedBy = [hint && `${id}-hint`, errors[key] && `${id}-error`].filter(Boolean).join(' ') || undefined;
    const sharedProps = {
      id,
      name: key,
      value: form[key],
      onChange: (event) => setFieldValue(key, event.target.value),
      required,
      'aria-invalid': Boolean(errors[key]),
      'aria-describedby': describedBy,
      className: 'field',
    };

    return (
      <div className={`request-field field-${key}`}>
        <label htmlFor={id}>
          {label} <span>{required ? '(required)' : '(optional)'}</span>
        </label>
        {type === 'textarea' ? (
          <textarea {...sharedProps} rows={4} maxLength={5000} />
        ) : (
          <input
            {...sharedProps}
            type={type}
            autoComplete={autoComplete}
            maxLength={key === 'phone' ? 30 : key === 'email' ? 254 : 200}
          />
        )}
        {hint && (
          <p id={`${id}-hint`} className="field-hint">
            {hint}
          </p>
        )}
        {errors[key] && (
          <p id={`${id}-error`} className="field-error">
            {errors[key]}
          </p>
        )}
      </div>
    );
  };

  const errorBanner = Object.keys(errors).length > 0 && (
    <div className="form-error-summary mb-5" role="alert" tabIndex={-1} ref={summaryRef}>
      <h3>Check these details</h3>
      <ul>
        {Object.entries(errors).map(([key, message]) => (
          <li key={key}>
            <a
              href={`#${prefix}-${key}`}
              onClick={(e) => {
                e.preventDefault();
                focusField(key);
              }}
            >
              {message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  const renderStepContent = (_step, idx) => {
    if (idx === 0) {
      return (
        <div className="support-step-fields">
          {errorBanner}
          <div className="space-y-5">
            {renderField('device', 'Device or system affected', {
              required: true,
              hint: 'For example, the office Wi-Fi, HP laser printer, or your laptop model.',
            })}
            {renderField('message', 'What is happening?', {
              type: 'textarea',
              required: true,
              hint: 'Describe the symptoms, exact error wording and anything that changed recently. Do not include passwords.',
            })}
          </div>
        </div>
      );
    }

    if (idx === 1) {
      return (
        <div className="support-step-fields space-y-6">
          <div className="visual-option-group mt-0">
            <span className="visual-option-label" id={`${prefix}-startedAt-label`}>
              When did it begin? <span>(optional)</span>
            </span>
            <div className="visual-chip-grid" role="group" aria-labelledby={`${prefix}-startedAt-label`}>
              {SUPPORT_STARTED_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`visual-chip${form.startedAt === opt.value ? ' is-selected' : ''}`}
                  aria-pressed={form.startedAt === opt.value}
                  onClick={() => toggleOption('startedAt', opt.value)}
                >
                  <Clock size={15} strokeWidth={1.75} aria-hidden="true" />
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="visual-option-group mt-0">
            <span className="visual-option-label" id={`${prefix}-impact-label`}>
              Effect on work <span>(optional)</span>
            </span>
            <div className="visual-card-grid" role="group" aria-labelledby={`${prefix}-impact-label`}>
              {SUPPORT_IMPACT_OPTIONS.map(({ value, label, note, Icon }) => (
                <button
                  key={value}
                  type="button"
                  className={`visual-choice-card${form.impact === value ? ' is-selected' : ''}${value === 'Work has stopped' ? ' is-critical' : ''}`}
                  aria-pressed={form.impact === value}
                  onClick={() => toggleOption('impact', value)}
                >
                  <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    <strong>{label}</strong>
                    <small>{note}</small>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {form.impact === 'Work has stopped' && (
            <p className="field-guidance support-critical-note">
              If work has stopped, call{' '}
              <a href={CONTACT.landlineHref}>{CONTACT.landline}</a> or message us on{' '}
              <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp
              </a>{' '}
              right away rather than waiting on a written report.
            </p>
          )}
        </div>
      );
    }

    return (
      <div className="support-step-fields space-y-5">
        {errorBanner}
        <div className="request-field-pair">
          {renderField('name', 'Your name', { required: true, autoComplete: 'name' })}
          {renderField('organisation', 'Organisation', { autoComplete: 'organization' })}
          {renderField('email', 'Email', {
            type: 'email',
            autoComplete: 'email',
            required: form.preferred === 'email',
            hint: 'Provide email or a phone number.',
          })}
          {renderField('phone', 'Phone / WhatsApp', {
            type: 'tel',
            autoComplete: 'tel',
            required: form.preferred !== 'email',
            hint: 'Include your country code.',
          })}
        </div>

        <div className="visual-option-group mt-0">
          <span className="visual-option-label" id={`${prefix}-preferred-label`}>
            Preferred reply method <span>(required)</span>
          </span>
          <div className="visual-card-grid" role="radiogroup" aria-labelledby={`${prefix}-preferred-label`}>
            {REPLY_OPTIONS.map(({ value, label, note, Icon }) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={form.preferred === value}
                className={`visual-choice-card${form.preferred === value ? ' is-selected' : ''}`}
                onClick={() => setFieldValue('preferred', value)}
              >
                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                <span>
                  <strong>{label}</strong>
                  <small>{note}</small>
                </span>
              </button>
            ))}
          </div>
        </div>

        <p className="field-hint">
          Form details stay in this page until you leave.{' '}
          <Link to="/privacy">Read the privacy notice</Link>.
        </p>
      </div>
    );
  };

  const reviewContent = (
    <section className="support-review-panel" aria-labelledby={`${prefix}-review`}>
      <div className="flex items-start gap-3">
        <CheckCircle2 className="mt-1 size-6 shrink-0 text-[#c4241d]" strokeWidth={2} aria-hidden="true" />
        <div>
          <h3 id={`${prefix}-review`} ref={reviewHeadingRef} tabIndex={-1} className="font-heading text-[21px] font-semibold leading-tight text-[#23272c]">
            Fault report ready — unsent
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-[#5c6168]">
            Prepared locally from your details. Copy or save this summary before sharing it with Scantop via WhatsApp, email, or phone.
          </p>
        </div>
      </div>

      <pre className="support-review-pre">{summaryText}</pre>

      <div className="support-review-actions">
        <button type="button" className="v2-pill v2-primary" onClick={handleCopy}>
          <Copy size={16} strokeWidth={2} aria-hidden="true" />
          <span>Copy summary</span>
        </button>
        <button type="button" className="v2-pill" onClick={handleDownload}>
          <Download size={16} strokeWidth={2} aria-hidden="true" />
          <span>Save text summary</span>
        </button>
        <button
          type="button"
          className="plain-action"
          onClick={() => {
            setReview(false);
            notifyProgress(form, activeStep, false);
            requestAnimationFrame(() => document.getElementById(`${prefix}-name`)?.focus());
          }}
        >
          Edit details
        </button>
        <button type="button" className="plain-action inline-flex items-center gap-1.5" onClick={handleReset}>
          <RotateCcw size={14} strokeWidth={2} aria-hidden="true" />
          <span>New report</span>
        </button>
      </div>

      <p role="status" className="mt-3 min-h-[22px] text-sm font-medium text-[#23272c]">
        {copyStatus}
      </p>
    </section>
  );

  return (
    <div className="support-stepper-form">
      <div className="support-form-intro">
        <h2>Describe the fault.</h2>
        <p className="fault-intro">
          Follow the three steps below. Exact error wording helps our technicians; passwords are never needed.
        </p>
      </div>

      <form noValidate onSubmit={handleSubmit}>
        <Stepper02
          embedded
          steps={SUPPORT_STEPS}
          activeStep={activeStep}
          maxReachableStep={maxStep}
          onStepChange={goToStep}
          onNext={handleContinue}
          onBack={handleBack}
          onSubmit={handleSubmit}
          submitLabel="Prepare fault report"
          renderStep={renderStepContent}
          isComplete={review}
          completeContent={reviewContent}
        />
      </form>
    </div>
  );
}
