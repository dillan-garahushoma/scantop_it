// FILE LOCATION IN THE SITE: src/components/products/ProductTypeCard.jsx
import { Link } from "@tanstack/react-router";
import { Check, Plus } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useQuote } from "@/lib/QuoteContext";

export default function ProductTypeCard({ type, category, showCategory = false }) {
  const { add, has, setOpen } = useQuote();
  const key = `${category.slug}:${type.id}`;
  const added = has(key);

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface">
      <div className="overflow-hidden bg-mist">
        <Image
          src={category.image}
          alt={`Representative ${type.name.toLowerCase()} — illustration, not a specific stock item`}
          className="aspect-[16/10] w-full object-cover"
          fittingType="fill"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        {showCategory && (
          <Link
            to="/products/$categorySlug"
            params={{ categorySlug: category.slug }}
            className="text-[12px] font-medium text-ink-soft hover:text-ink"
          >
            {category.name}
          </Link>
        )}
        <h3 className="mt-1 font-heading text-[17px] font-semibold leading-snug text-ink">{type.name}</h3>
        <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-ink-soft">{type.description}</p>
        <button
          type="button"
          onClick={() => (added ? setOpen(true) : add(type, category))}
          className={`mt-4 w-full ${added ? "btn-secondary" : "btn-primary"} px-4 py-2.5 text-[14px]`}
        >
          {added ? (
            <>
              <Check className="h-4 w-4" strokeWidth={2.25} /> In quote list
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" strokeWidth={2.25} /> Add to quote
            </>
          )}
        </button>
      </div>
    </div>
  );
}
