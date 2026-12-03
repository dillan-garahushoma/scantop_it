// FILE LOCATION IN THE SITE: src/routes/_site/support.jsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Phone, MessageCircle, Mail } from "lucide-react";
import SupportForm from "@/components/forms/SupportForm";
import { CONTACT } from "@/lib/site-data";

export const Route = createFileRoute("/_site/support")({
  head: () => ({
    meta: [
      { title: "Support & Fault Reporting — Scantop IT Solutions, Harare" },
      {
        name: "description",
        content:
          "Report a faulty laptop, printer, network or server to Scantop IT Solutions in Harare. Call, WhatsApp or submit a fault report with the details our technicians need.",
      },
    ],
  }),
  component: SupportPage,
});

function SupportPage() {
  return (
    <div>
      <section className="border-b border-line bg-soft">
        <div className="shell py-12 lg:py-14">
          <p className="eyebrow">Support</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-14">
            <h1 className="h-page max-w-[18ch]">How can we help?</h1>
            <p className="body-lg max-w-[54ch]">
              Existing customers can report a fault or contact us directly. Tell us what the device or system
              is doing — error messages, when it started and whether anything changed all help.
            </p>
          </div>
        </div>
      </section>

      <section className="shell py-10 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14">
          <div>
            <h2 className="font-heading text-[19px] font-semibold text-ink">Fault report</h2>
            <p className="mt-1 text-[14px] text-ink-soft">Takes a couple of minutes. The more detail, the faster the diagnosis.</p>
            <div className="mt-6">
              <SupportForm />
            </div>
          </div>

          <aside className="lg:border-l lg:border-line lg:pl-10">
            <h2 className="font-heading text-[17px] font-semibold text-ink">Urgent? Talk to someone</h2>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">
              If the problem is stopping work right now, call or message instead of waiting for a written
              reply.
            </p>
            <ul className="mt-5 space-y-2.5">
              <li>
                <a href={CONTACT.landlineHref} className="flex items-center gap-3 rounded-lg border border-line px-4 py-3 transition-colors hover:border-ink/30">
                  <Phone className="h-4 w-4 text-ink" strokeWidth={1.75} />
                  <span>
                    <span className="block text-[12px] text-ink-soft">Office</span>
                    <span className="text-[14.5px] font-medium text-ink">{CONTACT.landline}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-lg border border-line px-4 py-3 transition-colors hover:border-ink/30">
                  <MessageCircle className="h-4 w-4 text-ink" strokeWidth={1.75} />
                  <span>
                    <span className="block text-[12px] text-ink-soft">WhatsApp</span>
                    <span className="text-[14.5px] font-medium text-ink">{CONTACT.mobile}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.salesEmail}`} className="flex items-center gap-3 rounded-lg border border-line px-4 py-3 transition-colors hover:border-ink/30">
                  <Mail className="h-4 w-4 shrink-0 text-ink" strokeWidth={1.75} />
                  <span className="min-w-0">
                    <span className="block text-[12px] text-ink-soft">Email</span>
                    <span className="block break-all text-[13.5px] font-medium text-ink">{CONTACT.salesEmail}</span>
                  </span>
                </a>
              </li>
            </ul>

            <div className="mt-6 border-t border-line pt-5">
              <h3 className="text-[13.5px] font-semibold text-ink">Before you call</h3>
              <ul className="mt-2 space-y-1.5 text-[13px] leading-relaxed text-ink-soft">
                <li>Note the exact wording of any error on screen.</li>
                <li>Check the power and network cables first.</li>
                <li>Have the model and serial number to hand if you can.</li>
                <li>Do not switch a failing drive on and off repeatedly.</li>
              </ul>
            </div>

            <div className="mt-6 border-t border-line pt-5">
              <p className="text-[13.5px] text-ink-soft">Looking for equipment rather than a repair?</p>
              <Link to="/products" className="mt-1.5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink hover:text-accent-dark">
                Browse products <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
