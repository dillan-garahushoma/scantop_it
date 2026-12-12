import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/lib/site-data";

export default function CategoryCard({ category }) {
  return (
    <Link to="/products/$categorySlug" params={{ categorySlug: category.slug }} className="catalogue-category">
      <div className="catalogue-category-image"><img src={category.image} alt={"Representative " + category.name.toLowerCase() + " equipment"} width="1024" height="1024" loading="lazy" /></div>
      <div className="catalogue-category-copy">
        <div><h3>{category.name}</h3><ArrowUpRight aria-hidden="true" size={20} /></div>
        <p>{category.summary}</p>
        <span>{category.types.length} product types</span>
      </div>
    </Link>
  );
}

export function CategoryStrip({ excludeSlug }) {
  return (
    <nav aria-label="Other equipment categories" className="category-directory">
      {PRODUCT_CATEGORIES.filter(c => c.slug !== excludeSlug).map(category => (
        <Link key={category.id} to="/products/$categorySlug" params={{ categorySlug: category.slug }}>
          {category.name}<ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      ))}
    </nav>
  );
}
