// FILE LOCATION IN THE SITE: src/routes/_site/enquiry.jsx
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle, Mail, Clock, ArrowRight } from "lucide-react";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { useQuote } from "@/lib/QuoteContext";
import { CONTACT, ENQUIRY_INTENTS, getService } from "@/lib/site-data";

export const Route = createFileRoute("/_site/enquiry")({
  validateSearch: (search) => ({
    intent: typeof search.intent === "string" ? search.intent : undefined,
    service: typeof search.service === "string" ? search.service : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Request a Quote or IT Assessment — Scantop IT Solutions" },
      {
        name: "description",
        content:
          "Request a product quotation, a technical service or an IT assessment from Scantop IT Solutions in Harare. We reply with specification, scope and price in writing.",
      },
    ],
  }),
  component: EnquiryPage,
});

function EnquiryPage() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const { items, notes, clear, count } = useQuote();

  const intent = ENQUIRY_INTENTS[search.intent] ? search.intent : "quotation";
  const service = search.service ? getService(search.service) : undefined;
  const current = ENQUIRY_INTENTS[intent];

  const presetItems = items.map((i) => `${i.name} (${i.categoryName}) × ${i.quantity}`);
  const initialMessage = intent === "quotation" && notes ? `Preferred brands or specifications: ${notes}` : "";

  return (
    <div>
      <section className="border-b border-line bg-soft">
        <div className="shell py-12 lg:py-14">
          <p className="eyebrow">Enquiry</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-14">
            <h1 className="h-page max-w-[20ch]">{current.title}</h1>
            <p className="body-lg max-w-[52ch]">{current.blurb}</p>
          </div>
        </div>
      </section>

      <section className="shell py-10 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14">
          <div>
            <p className="text-[13px] font-medium text-ink">What is this about?</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {Object.entries(ENQUIRY_INTENTS).map(([key, value]) => {
                const active = key === intent;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      navigate({ to: "/enquiry", search: (prev) => ({ ...prev, intent: key }), replace: true })
                    }
                    className={`rounded-lg border p-4 text-left transition-colors ${
                      active ? "border-ink bg-surface" : "border-line bg-surface hover:border-ink/25"
                    }`}
                  >
                    <span className={`block text-[13px] font-semibold ${active ? "text-ink" : "text-ink-soft"}`}>
                      {value.label}
                    </span>
                    <span className="mt-1 block text-[12.5px] leading-snug text-ink-soft">{value.blurb}</span>
                  </button>
                );
              })}
            </div>

            {service && (
              <p className="mt-3 rounded-lg border-l-2 border-accent bg-soft px-4 py-2.5 text-[13.5px] text-ink-soft">
                Service of interest: <span className="font-medium text-ink">{service.name}</span>
              </p>
            )}

            {count > 0 && (
              <div className="mt-3 flex flex-col gap-2 rounded-lg border border-line bg-soft px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[13.5px] text-ink-soft">
                  <span className="font-medium text-ink">{count}</span> item{count === 1 ? "" : "s"} from your
                  quote list will be included.
                </p>
                <button type="button" onClick={() => navigate({ to: "/products" })} className="text-[13px] font-semibold text-ink underline underline-offset-2">
                  Edit quote list
                </button>
              </div>
            )}

            <div className="mt-8 border-t border-line pt-7">
              <EnquiryForm
                key={`${intent}-${service?.id ?? ""}`}
                intent={intent}
                presetItems={presetItems}
                presetService={service?.name ?? ""}
                sourcePage="enquiry"
                initialMessage={initialMessage}
                onSubmitted={() => clear()}
              />
            </div>
          </div>

          <aside className="lg:border-l lg:border-line lg:pl-10">
            <h2 className="font-heading text-[17px] font-semibold text-ink">Prefer to talk?</h2>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">
              Written enquiries reach the same team as the phone. If it is easier to explain out loud, call or
              message during opening hours.
            </p>
            <ul className="mt-5 space-y-2.5">
              <li>
                <a href={CONTACT.landlineHref} className="flex items-center gap-3 rounded-lg border border-line px-4 py-3 hover:border-ink/30">
                  <Phone className="h-4 w-4 text-ink" strokeWidth={1.75} />
                  <span className="text-[14.5px] font-medium text-ink">{CONTACT.landline}</span>
                </a>
              </li>
              <li>
                <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-lg border border-line px-4 py-3 hover:border-ink/30">
                  <MessageCircle className="h-4 w-4 text-ink" strokeWidth={1.75} />
                  <span className="text-[14.5px] font-medium text-ink">WhatsApp {CONTACT.mobile}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.salesEmail}`} className="flex items-center gap-3 rounded-lg border border-line px-4 py-3 hover:border-ink/30">
                  <Mail className="h-4 w-4 shrink-0 text-ink" strokeWidth={1.75} />
                  <span className="break-all text-[13.5px] font-medium text-ink">{CONTACT.salesEmail}</span>
                </a>
              </li>
            </ul>

            <div className="mt-6 flex items-start gap-2.5 border-t border-line pt-5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-ink-soft" strokeWidth={1.75} aria-hidden="true" />
              <div className="text-[13px] leading-relaxed text-ink-soft">
                <p className="font-medium text-ink">Monday to Friday, 08:00 – 16:30</p>
                <p className="mt-1">Enquiries sent outside these hours are answered the next working day.</p>
              </div>
            </div>

            <div className="mt-6 border-t border-line pt-5">
              <h3 className="text-[13.5px] font-semibold text-ink">What happens next</h3>
              <ol className="mt-2 space-y-2.5 text-[13px] leading-relaxed text-ink-soft">
                <li className="flex gap-2.5">
                  <span className="font-semibold text-ink">1.</span>
                  We read the requirement and come back with questions if anything is unclear.
                </li>
                <li className="flex gap-2.5">
                  <span className="font-semibold text-ink">2.</span>
                  You receive a written quotation or a scope of work with costs.
                </li>
                <li className="flex gap-2.5">
                  <span className="font-semibold text-ink">3.</span>
                  Nothing proceeds until you approve it.
                </li>
              </ol>
            </div>

            <Link to="/support" className="btn-secondary mt-6 w-full">
              Report a fault <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </aside>
        </div>
      </section>
    </div>
  );
}
