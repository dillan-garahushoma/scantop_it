import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { PRODUCT_CATEGORIES } from "@/lib/site-data";

export default function CategoryGrid() {
  return (
    <section aria-labelledby="categories-title" className="bg-soft">
      <div className="shell py-14 lg:py-20">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Products</p>
            <h2 id="categories-title" className="h-section mt-3 max-w-[20ch]">
              Explore our IT equipment.
            </h2>
            <p className="body-copy mt-4 max-w-[56ch]">
              Discover the equipment categories Scantop can help you source for work, business and home.
            </p>
          </div>
          <Link to="/products" className="btn-secondary self-start sm:self-auto">
            View all products <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_CATEGORIES.map((c) => (
            <li key={c.id}>
              <Link
                to="/products/$categorySlug"
                params={{ categorySlug: c.slug }}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-ink/25"
              >
                <span className="block overflow-hidden bg-mist">
                  <Image
                    src={c.image}
                    alt={c.imageAlt}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    fittingType="fill"
                    loading="lazy"
                  />
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <span className="h-card">{c.name}</span>
                  <span className="mt-2 flex-1 text-[14px] leading-relaxed text-ink-soft">{c.summary}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink">
                    Discover category
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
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
