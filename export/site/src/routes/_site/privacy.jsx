// FILE LOCATION IN THE SITE: src/routes/_site/privacy.jsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { CONTACT } from "@/lib/site-data";

export const Route = createFileRoute("/_site/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy — Scantop IT Solutions" },
      {
        name: "description",
        content:
          "How Scantop IT Solutions handles the information submitted through quotation, service and fault enquiries.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="shell max-w-[820px] py-12 lg:py-16">
      <p className="eyebrow">Privacy</p>
      <h1 className="h-page mt-3">How we handle your information</h1>

      <p className="mt-6 rounded-xl border border-accent/40 bg-accent-tint px-4 py-3 text-[13.5px] leading-relaxed text-ink">
        This page describes the data this website collects. The final privacy notice must be reviewed and
        approved by Scantop before the site is published.
      </p>

      <div className="mt-8 space-y-7 text-[15px] leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-heading text-[19px] font-semibold text-ink">What we collect</h2>
          <p className="mt-2">
            When you send a quotation request, service enquiry or fault report, we collect the name,
            organisation, email address, phone or WhatsApp number and the description you provide. Fault
            reports may also include a file you choose to attach and the device or system affected.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-[19px] font-semibold text-ink">How it is used</h2>
          <p className="mt-2">
            The information is used to respond to your enquiry, prepare a quotation or scope of work, and
            contact you through the channel you selected. Enquiry records are accessible only to authorised
            Scantop administrators.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-[19px] font-semibold text-ink">Attachments</h2>
          <p className="mt-2">
            Files attached to a fault report are stored privately and are not publicly accessible. They are
            used only to diagnose the fault you reported.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-[19px] font-semibold text-ink">Your quote list</h2>
          <p className="mt-2">
            Items you add to the quote list are stored in your own browser so the list survives a page reload.
            No personal enquiry details are stored in the browser.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-[19px] font-semibold text-ink">Contact</h2>
          <p className="mt-2">
            Questions about this notice can be sent to{" "}
            <a href={`mailto:${CONTACT.salesEmail}`} className="font-medium text-ink underline underline-offset-2">
              {CONTACT.salesEmail}
            </a>{" "}
            or raised on {CONTACT.landline}.
          </p>
        </section>
      </div>

      <Link to="/contact" className="btn-secondary mt-10">
        Contact Scantop
      </Link>
    </div>
  );
}
