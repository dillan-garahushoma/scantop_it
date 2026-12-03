// FILE LOCATION IN THE SITE: src/routes/_site/products.index.jsx
import { useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Search, X, ArrowRight, ChevronRight, PackageSearch } from "lucide-react";
import CategoryCard from "@/components/products/CategoryCard";
import ProductTypeCard from "@/components/products/ProductTypeCard";
import { BRANDS, PRODUCT_CATEGORIES, getCategory, searchProductTypes } from "@/lib/site-data";

export const Route = createFileRoute("/_site/products/")({
  validateSearch: (search) => ({
    q: typeof search.q === "string" ? search.q : undefined,
    category: typeof search.category === "string" ? search.category : undefined,
  }),
  head: () => ({
    meta: [
      { title: "IT Products & Equipment in Harare — Scantop IT Solutions" },
      {
        name: "description",
        content:
          "Browse computers, servers, networking, printing, power protection, components, accessories, CCTV and licensed software supplied by Scantop in Harare. Add items to a quote list.",
      },
      { property: "og:title", content: "IT products and equipment — Scantop IT Solutions" },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { q, category } = Route.useSearch();
  const navigate = useNavigate();
  const [term, setTerm] = useState(q ?? "");

  const activeCategory = category ? getCategory(category) : null;
  const query = term.trim();
  const results = useMemo(() => searchProductTypes(query), [query]);

  const selectCategory = (slug) => {
    setTerm("");
    navigate({
      to: "/products",
      search: (prev) => ({ ...prev, q: undefined, category: slug === "all" ? undefined : slug }),
      replace: true,
    });
  };

  const submitSearch = (e) => {
    e.preventDefault();
    navigate({ to: "/products", search: (prev) => ({ ...prev, q: query || undefined }), replace: true });
  };

  return (
    <div>
      <nav aria-label="Breadcrumb" className="shell flex items-center gap-1.5 pt-6 text-[13px] text-ink-soft">
        <Link to="/" className="hover:text-ink">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
        <span className="text-ink">Products</span>
      </nav>

      <section className="shell pb-8 pt-5 lg:pb-10">
        <h1 className="h-page max-w-[22ch]">IT products and equipment</h1>
        <p className="body-lg mt-4 max-w-[62ch]">
          Browse the categories Scantop can source, then add what you need to a quote list. We confirm
          specification, availability and price in writing — there are no online prices because
          availability changes.
        </p>

        <form onSubmit={submitSearch} role="search" className="mt-7 max-w-xl">
          <label htmlFor="product-search" className="text-[13px] font-medium text-ink">
            Search equipment
          </label>
          <div className="relative mt-1.5">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" strokeWidth={1.75} aria-hidden="true" />
            <input
              id="product-search"
              type="search"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="Laptop, notebook, printer, UPS, wireless access point…"
              className="field py-3 pl-10 pr-10"
            />
            {term && (
              <button
                type="button"
                onClick={() => {
                  setTerm("");
                  navigate({ to: "/products", search: (prev) => ({ ...prev, q: undefined }), replace: true });
                }}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-ink-soft hover:text-ink"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            )}
          </div>
        </form>
      </section>

      <div className="sticky top-[72px] z-30 border-y border-line bg-surface/95 backdrop-blur">
        <div className="shell no-scrollbar flex gap-2 overflow-x-auto py-3">
          <button type="button" onClick={() => selectCategory("all")} aria-pressed={!activeCategory && !query} className={!activeCategory && !query ? "chip-on" : "chip-off"}>
            All categories
          </button>
          {PRODUCT_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => selectCategory(c.slug)}
              aria-pressed={activeCategory?.slug === c.slug}
              className={activeCategory?.slug === c.slug ? "chip-on" : "chip-off"}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <section className="shell py-10 lg:py-12">
        {query ? (
          <>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-3">
              <h2 className="font-heading text-[19px] font-semibold text-ink">
                {results.length} result{results.length === 1 ? "" : "s"} for “{query}”
              </h2>
              <button type="button" onClick={() => setTerm("")} className="text-[13px] font-medium text-ink-soft underline underline-offset-2 hover:text-ink">
                Clear search
              </button>
            </div>

            {results.length === 0 ? (
              <div className="mt-8 max-w-[54ch] rounded-xl border border-line bg-soft p-6">
                <PackageSearch className="h-6 w-6 text-ink-soft" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="mt-3 font-heading text-[19px] font-semibold text-ink">
                  Nothing matches “{query}” in the index.
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">
                  The index covers the equipment types we commonly supply, not everything we can source.
                  Describe the item and we will confirm availability and price.
                </p>
                <Link to="/enquiry" search={{ intent: "quotation" }} className="btn-primary mt-5">
                  Ask us to source it <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </Link>
              </div>
            ) : (
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((type) => (
                  <li key={`${type.categorySlug}:${type.id}`}>
                    <ProductTypeCard type={type} category={getCategory(type.categorySlug)} showCategory />
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : activeCategory ? (
          <>
            <div className="flex flex-col gap-3 border-b border-line pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="h-section">{activeCategory.name}</h2>
                <p className="body-copy mt-2 max-w-[62ch]">{activeCategory.summary}</p>
              </div>
              <Link to="/products" className="text-[13px] font-medium text-ink-soft underline underline-offset-2 hover:text-ink">
                All categories
              </Link>
            </div>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {activeCategory.types.map((type) => (
                <li key={type.id}>
                  <ProductTypeCard type={type} category={activeCategory} />
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="h-section">Equipment categories</h2>
              <p className="text-[13px] text-ink-soft">9 categories</p>
            </div>
            <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCT_CATEGORIES.map((c) => (
                <li key={c.id}>
                  <CategoryCard category={c} />
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section className="border-t border-line bg-soft">
        <div className="shell grid gap-8 py-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <h2 className="font-heading text-[19px] font-semibold text-ink">Brands we work with</h2>
            <p className="mt-2 max-w-[38ch] text-[14px] leading-relaxed text-ink-soft">
              Representative brands, subject to availability at the time of quotation. If you have a model
              or part number, send it through — that is the fastest way to get an accurate answer.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {BRANDS.map((b) => (
              <li key={b} className="flex items-center justify-center rounded-lg border border-line bg-surface px-3 py-4 text-[14px] font-medium text-ink-soft">
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell flex flex-col gap-5 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="h-section max-w-[24ch]">Can&rsquo;t find what you need?</h2>
            <p className="body-copy mt-2 max-w-[52ch]">
              The index is not a stock list. Describe the item, quantity and timing and we will confirm what
              we can source.
            </p>
          </div>
          <Link to="/enquiry" search={{ intent: "quotation" }} className="btn-primary shrink-0">
            Ask Scantop to source it <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
        </div>
      </section>
    </div>
  );
}
