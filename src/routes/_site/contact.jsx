import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import EnquiryForm from "@/components/forms/EnquiryForm";
import SocialLinks from "@/components/site/SocialLinks";
import { CONTACT } from "@/lib/site-data";
import "@/styles/contact.css";

export const Route = createFileRoute("/_site/contact")({
  head: () => ({
    meta: [
      { title: "Contact Scantop — Belvedere Square, Harare" },
      { name: "description", content: "Visit Scantop IT Solutions in Belvedere Square, Harare. Call +263 242 740557, WhatsApp +263 719 204596 or email sales@scantop.co.zw." },
    ],
  }),
  component: ContactPage,
});

const channels = [
  { label: "Call", detail: CONTACT.landline, href: CONTACT.landlineHref, Icon: Phone },
  { label: "WhatsApp", detail: CONTACT.mobile, href: CONTACT.whatsappHref, Icon: MessageCircle, external: true },
  { label: "Email", detail: CONTACT.salesEmail, href: "mailto:" + CONTACT.salesEmail, Icon: Mail },
];

function ContactPage() {
  return (
    <div className="contact-page">
      <section className="contact-hero" aria-labelledby="contact-hero-title">
        <img
          className="contact-hero-photo"
          src="/assets/editorial/contact-entrance-1920.webp"
          srcSet="/assets/editorial/contact-entrance-960.webp 960w, /assets/editorial/contact-entrance-1920.webp 1920w"
          sizes="100vw"
          width="1920"
          height="1079"
          fetchPriority="high"
          alt=""
        />
        <div className="shell contact-hero-content">
          <h1 id="contact-hero-title">Contact Scantop</h1>
          <div className="v2-actions">
            <a className="v2-pill v2-primary" href="#contact-enquiry">Prepare an enquiry</a>
            <a className="v2-pill contact-hero-outline" href="#contact-visit">Find us</a>
          </div>
        </div>
      </section>
      <div className="shell contact-opening">
        <section className="contact-intro" aria-labelledby="contact-title">
          <h2 id="contact-title">A conversation starts here.</h2>
          <p>Talk to Scantop about equipment, technical services or what you need for your workplace.</p>
          <ul className="contact-channels" role="list">
            {channels.map(({ label, detail, href, Icon, external }) => (
              <li key={label}>
                <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
                  <Icon className="contact-channel-icon" size={20} strokeWidth={1.65} aria-hidden="true" />
                  <span><small>{label}</small><strong>{detail}</strong></span>
                  <ArrowUpRight size={17} strokeWidth={1.65} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact-visit" className="contact-visit-link"><MapPin size={17} aria-hidden="true" /> Visiting Scantop</a>
        </section>

        <section id="contact-enquiry" className="contact-form-panel" tabIndex={-1} aria-labelledby="contact-enquiry-title">
          <h2 id="contact-enquiry-title">General enquiry</h2>
          <p>Tell us what you need and choose how you’d like Scantop to reply.</p>
          <EnquiryForm intent="general" sourcePage="contact" />
          <div className="contact-form-links">
            <Link to="/support">Report a fault</Link>
            <Link to="/enquiry" search={{ intent: "quotation" }}>Prepare a quotation enquiry</Link>
          </div>
        </section>

        <figure className="contact-consultation">
          <img
            src="/assets/editorial/contact-belvedere-square-800.webp"
            srcSet="/assets/editorial/contact-belvedere-square-800.webp 800w, /assets/editorial/contact-belvedere-square-1440.webp 1440w"
            sizes="(max-width: 767px) 100vw, 45vw"
            width="1440"
            height="1080"
            loading="lazy"
            alt="The Scantop IT Solutions sign on the Belvedere Square building."
          />
          <figcaption>Scantop IT Solutions at Belvedere Square</figcaption>
        </figure>
      </div>
      <VisitScantop />
    </div>
  );
}

function VisitScantop() {
  return (
    <section id="contact-visit" className="contact-visit" tabIndex={-1} aria-labelledby="contact-visit-title">
      <div className="shell contact-location">
        <div className="contact-location-copy">
          <h2 id="contact-visit-title">Visit us in Belvedere.</h2>
          <address>
            {CONTACT.addressLines.map(line => <span key={line}>{line}</span>)}
          </address>
          <div className="contact-hours">
            <h3>Opening hours</h3>
            {CONTACT.hours.map(({ days, time }) => <p key={days}>{days}<br />{time}</p>)}
          </div>
          <p>Walk in to discuss equipment, request a quotation or bring in a device with a fault.</p>
          <a className="v2-pill" href={CONTACT.mapsHref} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16} aria-hidden="true" /></a>
          <SocialLinks className="contact-socials" linkClassName="inline-flex items-center gap-2" />
        </div>
        <LocationMap />
      </div>
    </section>
  );
}

function LocationMap() {
  const frame = useRef(null);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setStatus("loading");
      observer.disconnect();
    }, { rootMargin: "240px" });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (status !== "loading") return;
    const timer = window.setTimeout(() => setStatus("unavailable"), 8000);
    return () => window.clearTimeout(timer);
  }, [status]);

  return (
    <div className="contact-location-map" ref={frame} data-state={status} aria-busy={status === "loading"}>
      {(status === "loading" || status === "ready") && (
        <iframe
          title="Map of Belvedere Square, Harare"
          src={CONTACT.mapEmbedHref}
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("unavailable")}
        />
      )}
      {status !== "ready" && (
        <div className="contact-map-placeholder" role="status">
          <MapPin size={25} strokeWidth={1.5} aria-hidden="true" />
          {status === "unavailable" ? (
            <p>The map is unavailable. <a href={CONTACT.mapsHref} target="_blank" rel="noreferrer">Open directions in Google Maps</a>.</p>
          ) : <p>{status === "loading" ? "Loading map…" : "Map of Belvedere Square"}</p>}
        </div>
      )}
    </div>
  );
}
