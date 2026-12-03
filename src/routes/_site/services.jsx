// FILE LOCATION IN THE SITE: src/routes/_site/services.jsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Image } from "@/components/ui/image";
import { SERVICES } from "@/lib/site-data";

export const Route = createFileRoute("/_site/services")({
  head: () => ({
    meta: [
      { title: "IT Support, Networking, CCTV & Managed Services — Scantop, Harare" },
      {
        name: "description",
        content:
          "IT support and consulting, managed IT support, networking, CCTV, backup and recovery, repairs, cybersecurity and software licensing in Harare, Zimbabwe.",
      },
      { property: "og:title", content: "Technical services — Scantop IT Solutions" },
    ],
  }),
  component: ServicesPage,
});

const MODELS = [
  {
    label: "On-demand support",
    title: "Pay for the work when you need it",
    body: "A repair, an installation, a network fault or an assessment before a purchase. You contact us, we scope the work, agree it in writing and carry it out. No retainer, no commitment beyond the job.",
    points: ["Single jobs and call-outs", "Assessment before purchase", "Project and installation work"],
  },
  {
    label: "Managed IT support",
    title: "Ongoing responsibility for the routine",
    body: "An arrangement where we take responsibility for the routine health of your systems: user support, maintenance, updates, backup checks and a point of contact. Scope, coverage and cost are agreed with you — not sold as a fixed package.",
    points: ["Agreed scope in writing", "Scheduled maintenance", "A named point of contact"],
    accent: true,
  },
];

function ServicesPage() {
  return (
    <div>
      <section className="border-b border-line bg-soft">
        <div className="shell py-12 lg:py-16">
          <p className="eyebrow">Services</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-14">
            <h1 className="h-page max-w-[20ch]">Technical solutions that keep your technology working.</h1>
            <p className="body-lg max-w-[56ch]">
              Support, infrastructure and technical services for individuals and organisations — for a single
              device, an office network or an entire organisation.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="models-title" className="border-b border-line">
        <div className="shell py-12 lg:py-16">
          <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div>
              <p className="eyebrow">Engagement</p>
              <h2 id="models-title" className="h-section mt-3 max-w-[18ch]">
                Two ways to work with us.
              </h2>
            </div>
            <p className="body-copy max-w-[58ch] lg:pt-8">
              Neither is better than the other; they suit different situations. What matters is that the
              scope is clear before work starts, and that you know who to call afterwards.
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {MODELS.map((m) => (
              <div
                key={m.label}
                className={`flex h-full flex-col justify-between gap-6 rounded-xl border p-6 sm:p-7 ${
                  m.accent ? "border-ink/20 bg-soft" : "border-line bg-surface"
                }`}
              >
                <div>
                  <p className="text-[13px] font-semibold text-ink-soft">{m.label}</p>
                  <h3 className="mt-2 font-heading text-[21px] font-semibold leading-snug text-ink">{m.title}</h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">{m.body}</p>
                </div>
                <ul className="space-y-2">
                  {m.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-[13.5px] text-ink-soft">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-dark" strokeWidth={2.5} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-4 max-w-[76ch] text-[12.5px] leading-relaxed text-ink-soft">
            Response times, coverage hours and service terms are confirmed with you for your environment —
            we do not publish tiers or guarantees we have not agreed with you.
          </p>
        </div>
      </section>

      <section aria-labelledby="service-lines-title" className="shell py-12 lg:py-16">
        <div className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Service lines</p>
            <h2 id="service-lines-title" className="h-section mt-3 max-w-[24ch]">
              Eight things we are called for.
            </h2>
          </div>
          <Link to="/enquiry" search={{ intent: "service" }} className="btn-secondary self-start sm:self-auto">
            Request an assessment <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
        </div>

        <ul className="mt-8 grid gap-5 lg:grid-cols-2">
          {SERVICES.map((s) => (
            <li key={s.id} id={s.id} className="scroll-mt-24">
              <article className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface">
                <div className="overflow-hidden bg-mist">
                  <Image
                    src={s.image}
                    alt={s.imageAlt ?? s.name}
                    className="aspect-[16/7] w-full object-cover"
                    fittingType="fill"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2">
                    <h3 className="font-heading text-[20px] font-semibold leading-snug text-ink">{s.name}</h3>
                    {s.recurring && (
                      <span className="rounded-full bg-accent-tint px-2.5 py-0.5 text-[11.5px] font-semibold text-ink">
                        Recurring
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-[14px] font-medium text-ink">{s.challenge}</p>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{s.response}</p>
                  <ul className="mt-4 grid gap-x-5 gap-y-1.5 border-t border-line pt-4 sm:grid-cols-2">
                    {s.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2 text-[13px] text-ink-soft">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {o}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/enquiry"
                    search={{ intent: "service", service: s.id }}
                    className="mt-5 inline-flex items-center gap-1.5 self-start text-[13.5px] font-semibold text-ink hover:text-accent-dark"
                  >
                    Enquire about {s.name.toLowerCase()} <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line bg-ink-navy text-white">
        <div className="shell flex flex-col gap-6 py-12 lg:flex-row lg:items-center lg:justify-between lg:py-14">
          <div>
            <h2 className="h-section max-w-[26ch] text-white">Describe the problem. We&rsquo;ll help you identify the next step.</h2>
            <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-white/70">
              Not sure which service you need? Explain the situation in plain language and we will tell you
              what is likely involved.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
            <Link to="/enquiry" search={{ intent: "service" }} className="btn-primary">
              Request an assessment
            </Link>
            <Link to="/support" className="btn border border-white/30 text-white hover:bg-white hover:text-ink">
              Report a fault
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
