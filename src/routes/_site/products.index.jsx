import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Search, X, ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import CategoryCard from "@/components/products/CategoryCard";
import ProductTypeCard from "@/components/products/ProductTypeCard";
import { BRANDS, PRODUCT_CATEGORIES, getCategory, searchProductTypes } from "@/lib/site-data";

export const Route = createFileRoute("/_site/products/")({
  validateSearch: search => ({ q: typeof search.q === "string" ? search.q : undefined, category: typeof search.category === "string" ? search.category : undefined }),
  head: () => ({ meta: [
    { title: "IT Products & Equipment in Harare — Scantop IT Solutions" },
    { name: "description", content: "Explore computers, servers, networking, printing, power protection and more. Build a quote list with Scantop IT Solutions, Harare." },
    { property: "og:title", content: "IT products and equipment — Scantop IT Solutions" },
  ] }),
  component: ProductsPage,
});

function ProductsPage() {
  const { q, category } = Route.useSearch();
  const navigate = useNavigate();
  const [term, setTerm] = useState(q ?? "");
  useEffect(() => { setTerm(q ?? ""); }, [q]);
  const activeCategory = getCategory(category);
  const query = term.trim();
  const results = useMemo(() => searchProductTypes(query).filter(type => !activeCategory || type.categorySlug === activeCategory.slug), [query, activeCategory]);

  const updateSearch = (nextQuery, nextCategory = category, replace = false) => {
    navigate({ to: "/products", search: { q: nextQuery || undefined, category: nextCategory || undefined }, replace, resetScroll: false });
  };
  const clearSearch = () => { setTerm(""); updateSearch("", category, true); };

  return (
    <div className="catalogue-page">
      <nav aria-label="Breadcrumb" className="shell page-breadcrumb"><Link to="/">Home</Link><ChevronRight size={14} aria-hidden="true" /><span>Products</span></nav>
      <section className="shell catalogue-intro">
        <div className="catalogue-intro-copy">
          <h1 className="h-page">IT products and equipment.</h1>
          <p>Find the equipment you need, from a single device to an office specification.</p>
        </div>
        <div className="procurement-path">
          <h2>Already have a specification?</h2>
          <p>Send your equipment list, preferred models and quantities for a quotation.</p>
          <Link to="/enquiry" search={{ intent: "quotation" }} className="text-action">Request a quotation <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <form role="search" onSubmit={event => { event.preventDefault(); updateSearch(query); }} className="catalogue-search">
          <label htmlFor="product-search">Search equipment</label>
          <div className="search-control">
            <Search size={19} strokeWidth={1.5} aria-hidden="true" />
            <input id="product-search" type="search" value={term} onChange={event => setTerm(event.target.value)} placeholder="Try laptop, UPS, toner or SSD" aria-controls="catalogue-results" />
            {term && <button type="button" onClick={clearSearch} aria-label="Clear search" className="search-clear"><X size={18} aria-hidden="true" /></button>}
            <button type="submit" className="search-submit">Search <ArrowRight size={17} aria-hidden="true" /></button>
          </div>
        </form>
      </section>

      <div className="shell catalogue-mobile-filter"><label htmlFor="equipment-category-filter">Browse equipment</label><select id="equipment-category-filter" value={activeCategory?.slug ?? ""} onChange={event => updateSearch(query, event.target.value)}><option value="">All categories</option>{PRODUCT_CATEGORIES.map(item => <option key={item.id} value={item.slug}>{item.name}</option>)}</select></div>
      <div className="shell catalogue-layout">
        <aside className="catalogue-navigation">
          <h2>Browse equipment</h2>
          <nav aria-label="Filter equipment categories" className="catalogue-filters">
            <button type="button" aria-pressed={!activeCategory} onClick={() => updateSearch(query, "")}><span>All categories</span><span>{PRODUCT_CATEGORIES.length}</span></button>
            {PRODUCT_CATEGORIES.map(item => <button key={item.id} type="button" aria-pressed={activeCategory?.id === item.id} onClick={() => updateSearch(query, item.slug)}>{item.name}<ArrowUpRight size={14} aria-hidden="true" /></button>)}
          </nav>
          <div className="catalogue-advice"><p>Need help choosing?</p><Link to="/enquiry" search={{ intent: "general" }} className="text-action">Ask Scantop <ArrowUpRight size={15} aria-hidden="true" /></Link></div>
        </aside>

        <section id="catalogue-results" className="catalogue-results" aria-labelledby="catalogue-results-title">
          <div className="catalogue-results-heading">
            <h2 id="catalogue-results-title">{query ? "Search results" : activeCategory ? activeCategory.name : "Explore the range"}</h2>
            <span role="status">{query ? results.length + " matching product " + (results.length === 1 ? "type" : "types") : activeCategory ? activeCategory.types.length + " product types" : "9 equipment categories"}</span>
          </div>
          <p className="catalogue-notice">Representative categories and product types. Specification, availability and price are confirmed on quotation.</p>

          {query && results.length === 0 ? (
            <div className="catalogue-empty">
              <Search size={30} strokeWidth={1.25} aria-hidden="true" />
              <h3>No matches for “{query}”.</h3>
              <p>{activeCategory ? "Try another category or clear the filter to search the full equipment range." : "Try another equipment type, or tell us what you need. The catalogue is a guide to our range."}</p>
              <div className="empty-actions"><button type="button" onClick={() => { setTerm(""); updateSearch("", ""); }} className="text-action">Reset search <ArrowRight size={17} aria-hidden="true" /></button><Link to="/enquiry" search={{ intent: "quotation" }} className="text-action accent-action">Ask us to source it <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
            </div>
          ) : query || activeCategory ? (
            <>
              {activeCategory && !query && <p className="selected-category-summary">{activeCategory.summary} <Link to="/products/$categorySlug" params={{ categorySlug: activeCategory.slug }}>Explore this category <ArrowUpRight size={14} aria-hidden="true" /></Link></p>}
              <ul className="catalogue-grid">{(query ? results : activeCategory.types).map(type => <li key={(type.categorySlug ?? activeCategory.slug) + ":" + type.id}><ProductTypeCard type={type} category={query ? getCategory(type.categorySlug) : activeCategory} showCategory={!!query} /></li>)}</ul>
            </>
          ) : <ul className="catalogue-grid">{PRODUCT_CATEGORIES.map(item => <li key={item.id}><CategoryCard category={item} /></li>)}</ul>}
        </section>
      </div>

      <section className="catalogue-brands"><div className="shell">
        <div><h2>Have a preferred brand?</h2><p>Include the brand or model in your request. Availability is confirmed when we quote.</p></div>
        <ul aria-label="Representative brands">{BRANDS.map(brand => <li key={brand}>{brand}</li>)}</ul>
      </div></section>
      <section className="shell catalogue-close"><h2 className="h-section">Let’s find what fits.</h2><p>Tell us what the equipment needs to do. We can help you choose.</p><Link to="/enquiry" search={{ intent: "general" }} className="text-action accent-action">Discuss your requirements <ArrowRight size={18} aria-hidden="true" /></Link></section>
    </div>
  );
}
