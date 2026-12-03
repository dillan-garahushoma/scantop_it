import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { CONTACT } from "@/lib/site-data";

export default function ContactBand() {
  return (
    <section aria-labelledby="contact-band-title" className="border-b border-line">
      <div className="shell py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="eyebrow">Next step</p>
            <h2 id="contact-band-title" className="h-section mt-3 max-w-[16ch]">
              Tell us what you need.
            </h2>
            <p className="body-copy mt-4 max-w-[50ch]">
              Whether you are looking for a single device, equipment for your organisation or technical
              assistance, start with an enquiry.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link to="/enquiry" search={{ intent: "quotation" }} className="btn-primary">
                Request a quote <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
              <Link to="/contact" className="btn-secondary">
                Contact Scantop
              </Link>
              <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" className="btn-secondary">
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} /> WhatsApp
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-soft p-6">
            <p className="text-[13px] font-medium text-ink-soft">Direct lines</p>
            <ul className="mt-4 space-y-4">
              <li>
                <a href={CONTACT.landlineHref} className="flex items-center gap-2.5 text-[16px] font-semibold text-ink hover:text-accent-dark">
                  <Phone className="h-4 w-4 text-ink-soft" strokeWidth={1.75} />
                  {CONTACT.landline}
                </a>
              </li>
              <li>
                <a href={CONTACT.mobileHref} className="flex items-center gap-2.5 text-[16px] font-semibold text-ink hover:text-accent-dark">
                  <MessageCircle className="h-4 w-4 text-ink-soft" strokeWidth={1.75} />
                  {CONTACT.mobile}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.salesEmail}`} className="break-all text-[14.5px] text-ink-soft hover:text-ink">
                  {CONTACT.salesEmail}
                </a>
              </li>
            </ul>
            <p className="mt-5 border-t border-line pt-4 text-[13px] leading-relaxed text-ink-soft">
              {CONTACT.addressLines.join(", ")}
            </p>
            <Link to="/contact" className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink hover:text-accent-dark">
              Location and hours <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
