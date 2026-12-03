// FILE LOCATION IN THE SITE: src/routes/_site/contact.jsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import { CONTACT } from "@/lib/site-data";

export const Route = createFileRoute("/_site/contact")({
  head: () => ({
    meta: [
      { title: "Contact Scantop IT Solutions — Belvedere Square, Harare" },
      {
        name: "description",
        content:
          "Visit Scantop IT Solutions at Belvedere Square, corner Princess and Burton Roads, Harare. Call +263 242 740557, WhatsApp +263 719 204596 or email sales@scantop.co.zw.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div>
      <section className="border-b border-line bg-soft">
        <div className="shell py-12 lg:py-14">
          <p className="eyebrow">Contact</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-14">
            <h1 className="h-page max-w-[18ch]">Come and see us, or call.</h1>
            <p className="body-lg max-w-[52ch]">
              We are in Belvedere Square, Harare. Walk in during opening hours, call the office, or send a
              message on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="shell py-10 lg:py-12">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ContactCell icon={Phone} label="Office" href={CONTACT.landlineHref} value={CONTACT.landline} note="Sales and general enquiries" />
          <ContactCell icon={MessageCircle} label="Mobile & WhatsApp" href={CONTACT.whatsappHref} value={CONTACT.mobile} note="Fastest route during the day" external />
          <ContactCell icon={Mail} label="Email" href={`mailto:${CONTACT.salesEmail}`} value={CONTACT.salesEmail} note="Quotations and written enquiries" />
          <ContactCell icon={MapPin} label="Showroom" href={CONTACT.mapsHref} value="Belvedere Square, Harare" note="Cnr Princess & Burton Roads" external />
        </ul>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <h2 className="h-section">Belvedere Square</h2>
            <address className="mt-3 not-italic text-[15px] leading-relaxed text-ink-soft">
              {CONTACT.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <p className="mt-2 max-w-[46ch] text-[13px] leading-relaxed text-ink-soft">
              Shop number within the square is being confirmed — call ahead and we will direct you to the unit.
            </p>

            <div className="mt-5 overflow-hidden rounded-xl border border-line bg-soft">
              <iframe
                title="Map showing Belvedere Square, Harare"
                src={CONTACT.mapEmbedHref}
                className="h-[300px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href={CONTACT.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink hover:text-accent-dark"
            >
              Open directions in Google Maps <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
            </a>
          </div>

          <div className="lg:border-l lg:border-line lg:pl-10">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-ink-soft" strokeWidth={1.75} aria-hidden="true" />
              <h2 className="font-heading text-[17px] font-semibold text-ink">Opening hours</h2>
            </div>
            <dl className="mt-3 divide-y divide-line border-y border-line">
              {CONTACT.hours.map((h) => (
                <div key={h.days} className="flex items-baseline justify-between gap-6 py-3">
                  <dt className="text-[14px] text-ink-soft">{h.days}</dt>
                  <dd className="text-[13.5px] font-medium text-ink">{h.time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">
              Saturday visits by arrangement. Call before travelling on a public holiday.
            </p>

            <div className="mt-6 rounded-xl border border-line bg-soft p-5">
              <h3 className="text-[15px] font-semibold text-ink">Send it in writing</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-soft">
                Quote requests, service enquiries and fault reports all reach the same team.
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                <Link to="/enquiry" search={{ intent: "quotation" }} className="btn-primary">
                  Request a quote <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </Link>
                <Link to="/enquiry" search={{ intent: "service" }} className="btn-secondary">
                  Enquire about a service
                </Link>
                <Link to="/support" className="btn-secondary">
                  Report a fault
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactCell({ icon: Icon, label, href, value, note, external = false }) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        className="flex h-full flex-col justify-between gap-5 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-ink/30"
      >
        <Icon className="h-5 w-5 text-ink" strokeWidth={1.75} aria-hidden="true" />
        <span>
          <span className="block text-[12px] text-ink-soft">{label}</span>
          <span className="mt-1 block break-all text-[15px] font-semibold text-ink">{value}</span>
          <span className="mt-1 block text-[12.5px] leading-snug text-ink-soft">{note}</span>
        </span>
      </a>
    </li>
  );
}
