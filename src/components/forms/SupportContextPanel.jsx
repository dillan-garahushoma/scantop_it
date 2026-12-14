import { MessageCircle, Phone } from 'lucide-react';
import { CONTACT } from '@/lib/site-data';

const STEP_NOTES = [
  'Include the device model, affected network, or exact message on screen so our team can trace the fault faster.',
  'Letting us know when the fault began and how many people are affected helps prioritise urgent disruptions.',
  'Confirm who Scantop should speak with and whether email, phone, or WhatsApp works best for your reply.',
];

const REPLY_LABELS = {
  email: 'Email',
  phone: 'Phone call',
  whatsapp: 'WhatsApp',
};

export default function SupportContextPanel({ form, activeStep, review }) {
  const deviceLabel = form.device?.trim() || 'Waiting for step 1';
  const onsetLabel = form.startedAt || 'Optional';
  const impactLabel = form.impact || 'Optional';
  const replyMethod = REPLY_LABELS[form.preferred] || 'Email';
  const replyContact =
    form.preferred === 'email'
      ? form.email?.trim()
      : form.phone?.trim() || form.email?.trim();
  const replyValue = replyContact ? `${replyMethod} · ${replyContact}` : replyMethod;

  const statusNote = review
    ? 'Your summary is ready to copy or save on the left, or reach our Harare team directly below.'
    : STEP_NOTES[activeStep] || STEP_NOTES[0];

  return (
    <aside className="support-context-panel" aria-label="Fault brief snapshot and direct contacts">
      <div className="support-context-top">
        <div className="support-context-brand">
          <img
            src="/assets/brand/scantop-logo.png"
            width="3305"
            height="632"
            alt="Scantop IT Solutions"
          />
        </div>

        <div className="support-context-copy">
          <h3>{review ? 'Summary prepared.' : 'Live fault brief.'}</h3>
          <p>{statusNote}</p>
        </div>
      </div>

      <dl className="support-brief-list">
        <div>
          <dt>Device</dt>
          <dd className={form.device?.trim() ? 'is-filled' : ''}>{deviceLabel}</dd>
        </div>
        <div>
          <dt>Onset</dt>
          <dd className={form.startedAt ? 'is-filled' : ''}>{onsetLabel}</dd>
        </div>
        <div>
          <dt>Impact</dt>
          <dd
            className={
              form.impact === 'Work has stopped'
                ? 'is-critical'
                : form.impact
                  ? 'is-filled'
                  : ''
            }
          >
            {impactLabel}
          </dd>
        </div>
        <div>
          <dt>Reply via</dt>
          <dd className={replyContact ? 'is-filled' : ''}>{replyValue}</dd>
        </div>
      </dl>

      <div className="support-context-footer">
        <div className="support-context-pills">
          <a href={CONTACT.landlineHref} className="support-dark-pill">
            <Phone size={15} strokeWidth={2} aria-hidden="true" />
            <span>Call {CONTACT.landline}</span>
          </a>
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="support-dark-pill"
          >
            <MessageCircle size={15} strokeWidth={2} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
        <p className="support-context-hours">
          Belvedere Square, Harare · Mon–Fri 08:00–16:30
        </p>
      </div>
    </aside>
  );
}
