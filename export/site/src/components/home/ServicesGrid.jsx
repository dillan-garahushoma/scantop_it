import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { SERVICES } from "@/lib/site-data";

export default function ServicesGrid() {
  return (
    <section aria-labelledby="services-title" className="border-b border-line">
      <div className="shell py-14 lg:py-20">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Services</p>
            <h2 id="services-title" className="h-section mt-3 max-w-[22ch]">
              Technology needs more than the equipment itself.
            </h2>
            <p className="body-copy mt-4 max-w-[58ch]">
              From keeping devices working to supporting the infrastructure behind an organisation,
              explore Scantop&rsquo;s technical services.
            </p>
          </div>
          <Link to="/services" className="btn-secondary self-start sm:self-auto">
            View all services <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <li key={s.id}>
              <Link
                to="/services"
                hash={s.id}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-ink/25"
              >
                <span className="block overflow-hidden bg-mist">
                  <Image
                    src={s.image}
                    alt={s.imageAlt ?? s.name}
                    className="aspect-[16/10] w-full object-cover"
                    fittingType="fill"
                    loading="lazy"
                  />
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <span className="font-heading text-[17px] font-semibold leading-snug text-ink">{s.name}</span>
                  <span className="mt-2 flex-1 text-[13.5px] leading-relaxed text-ink-soft">{s.summary}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink">
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
