import { Link } from "@tanstack/react-router";
import { Check, Plus, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { useQuote } from "@/lib/QuoteContext";

export default function ProductTypeCard({ type, category, showCategory = false, layout = "card" }) {
  const { add, has, setOpen } = useQuote();
  const added = has(category.slug + ":" + type.id);
  const addToQuote = () => {
    if (added) { toast.dismiss("quote-added"); setOpen(true); return; }
    add(type, category);
    toast(type.name + " added to quote list", {
      id: "quote-added", duration: 5000,
      description: "Adjust quantities and specifications in your quote list.",
      action: { label: "Review quote", onClick: () => { toast.dismiss("quote-added"); setOpen(true); } },
    });
  };

  return (
    <article className={"product-type product-type-" + layout}>
      {layout !== "row" && <div className="product-type-image"><img src={category.image} alt={"Representative " + category.name.toLowerCase() + " category, not a specific stock item"} width="1024" height="1024" loading="lazy" /></div>}
      <div className="product-type-copy">
        {showCategory && <Link to="/products/$categorySlug" params={{ categorySlug: category.slug }} className="product-type-category">{category.name} <ArrowUpRight size={14} aria-hidden="true" /></Link>}
        <h3>{type.name}</h3>
        <p>{type.description}</p>
        {layout !== "row" && <span className="product-type-note">Representative product type</span>}
      </div>
      <button type="button" onClick={addToQuote} className={"quote-add" + (added ? " is-added" : "")} aria-label={(added ? "Review " : "Add ") + type.name + (added ? " in quote list" : " to quote list")}>
        {added ? <Check size={17} strokeWidth={2} aria-hidden="true" /> : <Plus size={17} strokeWidth={1.75} aria-hidden="true" />}
        {added ? "In quote list" : "Add to quote"}
      </button>
    </article>
  );
}
