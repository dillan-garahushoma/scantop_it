import { useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import SupportContextPanel from '@/components/forms/SupportContextPanel';
import SupportForm from '@/components/forms/SupportForm';
import DirectContacts from '@/components/site/DirectContacts';
import { CONTACT } from '@/lib/site-data';

export const Route = createFileRoute('/_site/support')({
  head: () => ({
    meta: [
      {
        title: 'Technical support & fault reports — Scantop IT Solutions',
      },
      {
        name: 'description',
        content:
          'Describe a device, symptom or error message to prepare a useful fault report. Find Scantop’s direct phone, email and WhatsApp support contacts in Harare.',
      },
    ],
  }),
  component: SupportPage,
});

function SupportPage() {
  const [progress, setProgress] = useState({
    form: {
      device: '',
      startedAt: '',
      impact: '',
      preferred: 'email',
      email: '',
      phone: '',
    },
    activeStep: 0,
    review: false,
  });

  return (
    <div className="support-page-v2">
      <section className="support-hero-v2">
        <div className="support-hero-copy">
          <h1>
            Something
            <br />
            not working?
          </h1>
          <p>
            Start with what you can see. A device, a symptom or an error message helps us trace the fault faster.
          </p>
          <p className="support-urgent">
            If work has stopped, contact Scantop directly.
            <br />
            <a href={CONTACT.landlineHref}>{CONTACT.landline}</a> or{' '}
            <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </p>
          <div className="v2-actions">
            <a className="v2-pill v2-primary" href="#support-intake">
              Start fault report
            </a>
            <a className="v2-pill" href={CONTACT.landlineHref}>
              Call {CONTACT.landline}
            </a>
          </div>
        </div>
        <figure className="support-hero-art">
          <img
            src="/assets/editorial/support-continuity-1344.webp"
            srcSet="/assets/editorial/support-continuity-768.webp 768w, /assets/editorial/support-continuity-1344.webp 1344w"
            sizes="100vw"
            width="1344"
            height="756"
            fetchPriority="high"
            alt="Illustrative study of an anodized aluminum cable channel carrying braided graphite and signal-red lines across a pale mineral wall."
          />
          <figcaption>Illustrative signal continuity study</figcaption>
        </figure>
      </section>

      <section id="support-intake" className="shell support-intake-section">
        <div className="support-split-card">
          <div className="support-split-form">
            <SupportForm onProgressChange={setProgress} />
          </div>
          <SupportContextPanel
            form={progress.form}
            activeStep={progress.activeStep}
            review={progress.review}
          />
        </div>
      </section>

      <section className="shell support-guidance-grid">
        <DirectContacts urgent />
        <section className="enquiry-next">
          <h2>Before you call.</h2>
          <ul>
            <li>Note the exact error wording on screen.</li>
            <li>Have the model and serial number to hand if available.</li>
            <li>Describe how many devices or people are affected.</li>
          </ul>
          <p>
            Screenshots and error photos can help once you connect with our team via WhatsApp or email.
          </p>
          <Link to="/products">Looking for equipment?</Link>
        </section>
      </section>
    </div>
  );
}
