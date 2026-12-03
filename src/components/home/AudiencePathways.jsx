// FILE LOCATION IN THE SITE: src/components/home/AudiencePathways.jsx
import { Link } from "@tanstack/react-router";
import { ArrowRight, Wrench } from "lucide-react";
import { AUDIENCES } from "@/lib/site-data";

const INTENT = { businesses: "general", organisations: "service", individuals: "quotation" };

export default function AudiencePathways() {
  return (
    <section aria-labelledby="audience-title" className="border-b border-line">
      <div className="shell py-14 lg:py-20">
        <p className="eyebrow">Who we support</p>
        <h2 id="audience-title" className="h-section mt-3 max-w-[20ch]">
          Different customers, one conversation.
        </h2>

        <ul className="mt-9 grid gap-5 lg:grid-cols-3">
          {AUDIENCES.map((a) => (
            <li key={a.id} className="flex h-full flex-col rounded-xl border border-line bg-surface p-6">
              <h3 className="h-card">{a.label}</h3>
              <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-ink-soft">{a.body}</p>
              <Link
                to={a.id === "individuals" ? "/products" : "/enquiry"}
                search={a.id === "individuals" ? {} : { intent: INTENT[a.id] }}
                className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink hover:text-accent-dark"
              >
                {a.action.label} <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col gap-4 rounded-xl border border-line bg-soft p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface text-ink">
              <Wrench className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-[15px] font-semibold text-ink">Already a customer with a fault?</p>
              <p className="mt-1 text-[14px] text-ink-soft">
                Report the problem with the details our technicians need, or call us directly.
              </p>
            </div>
          </div>
          <Link to="/support" className="btn-secondary shrink-0">
            Report a fault
          </Link>
        </div>
      </div>
    </section>
  );
}
