import { createFileRoute } from '@tanstack/react-router';
import { ArrowDown, Phone } from 'lucide-react';
import SupportForm from '@/components/forms/SupportForm';
import { CONTACT } from '@/lib/site-data';
import '@/styles/support.css';

export const Route = createFileRoute('/_site/support')({
  head: () => ({
    meta: [
      { title: 'Technical support — Scantop IT Solutions' },
      {
        name: 'description',
        content: 'Get help with your equipment or IT systems. Prepare a support request or call the Scantop team in Harare.',
      },
    ],
  }),
  component: SupportPage,
});

function SupportPage() {
  return (
    <div className="support-page">
      <section className="support-hero" aria-labelledby="support-title">
        <picture className="support-hero-photo">
          <source media="(max-width: 640px)" srcSet="/assets/editorial/support-hero-mobile.webp" />
          <img
            src="/assets/editorial/support-hero.webp"
            width="1817"
            height="866"
            fetchPriority="high"
            alt=""
          />
        </picture>
        <div className="support-hero-content">
          <h1 id="support-title">Something not working?</h1>
          <p>Tell us what needs attention. We'll help you get things working again.</p>
          <div className="v2-actions">
            <a className="v2-pill v2-primary" href="#support-intake">
              Get technical help <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a className="v2-pill support-hero-call" href={CONTACT.landlineHref}>
              <Phone size={16} aria-hidden="true" /> Call our team
            </a>
          </div>
        </div>
      </section>

      <section id="support-intake" className="shell support-intake" aria-label="Technical support request" tabIndex={-1}>
        <SupportForm />
      </section>
    </div>
  );
}
