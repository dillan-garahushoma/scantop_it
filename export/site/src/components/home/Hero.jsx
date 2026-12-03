import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { CONTACT, IMAGES } from "@/lib/site-data";

export default function Hero() {
  return (
    <section className="border-b border-line">
      <div className="shell grid gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:py-20">
        <div>
          <p className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            IT sales & technical solutions · Harare
          </p>
          <h1 className="h-display mt-5 max-w-[16ch]">IT equipment and technical support, working together.</h1>
          <p className="body-lg mt-6 max-w-[52ch]">
            From computers and networking equipment to installations, repairs and ongoing IT support,
            Scantop helps individuals and organisations find the right technology and put it to work.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link to="/products" className="btn-primary group">
              Explore products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
            </Link>
            <Link to="/services" className="btn-secondary">
              Explore services
            </Link>
          </div>

          <Link
            to="/enquiry"
            search={{ intent: "quotation" }}
            className="mt-5 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
          >
            Request a quote <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </Link>

          <dl className="mt-10 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
            <Fact label="Showroom" value="Belvedere Square" />
            <Fact label="Opening hours" value="Mon – Fri, 08:00 – 16:30" />
            <Fact label="Sales line" value={CONTACT.landline} href={CONTACT.landlineHref} />
          </dl>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl border border-line bg-soft">
            <Image
              src={IMAGES.hero}
              alt="A laptop, monitor, network switch and office printer on a warm off-white background, with a red cable and indicator light"
              className="aspect-[4/3] w-full object-cover"
              fittingType="fill"
              loading="eager"
            />
          </div>
          <p className="mt-3 text-[12.5px] text-ink-soft">
            Representative equipment categories Scantop can source — specifications confirmed on quotation.
          </p>
        </div>
      </div>
    </section>
  );
}

function Fact({ label, value, href }) {
  return (
    <div>
      <dt className="text-[12.5px] font-medium text-ink-soft">{label}</dt>
      <dd className="mt-1 text-[14.5px] font-medium text-ink">
        {href ? (
          <a href={href} className="hover:text-accent-dark">
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}
