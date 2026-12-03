// FILE LOCATION IN THE SITE: src/components/products/CategoryCard.jsx
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { PRODUCT_CATEGORIES } from "@/lib/site-data";

export default function CategoryCard({ category }) {
  return (
    <Link
      to="/products/$categorySlug"
      params={{ categorySlug: category.slug }}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-ink/25"
    >
      <span className="block overflow-hidden bg-mist">
        <Image
          src={category.image}
          alt={category.imageAlt}
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          fittingType="fill"
          loading="lazy"
        />
      </span>
      <span className="flex flex-1 flex-col p-5">
        <span className="h-card">{category.name}</span>
        <span className="mt-2 flex-1 text-[14px] leading-relaxed text-ink-soft">{category.summary}</span>
        <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink">
          View {category.types.length} product types
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
        </span>
      </span>
    </Link>
  );
}

export function CategoryStrip({ excludeSlug }) {
  const others = PRODUCT_CATEGORIES.filter((c) => c.slug !== excludeSlug);
  return (
    <ul className="mt-5 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
      {others.map((c) => (
        <li key={c.id}>
          <Link
            to="/products/$categorySlug"
            params={{ categorySlug: c.slug }}
            className="chip-off whitespace-nowrap"
          >
            {c.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
