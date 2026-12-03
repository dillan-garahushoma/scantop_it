// FILE LOCATION IN THE SITE: src/routes/_site/products.$categorySlug.jsx
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import ProductTypeCard from "@/components/products/ProductTypeCard";
import { CategoryStrip } from "@/components/products/CategoryCard";
import { getCategory } from "@/lib/site-data";

export const Route = createFileRoute("/_site/products/$categorySlug")({
  loader: ({ params }) => {
    const category = getCategory(params.categorySlug);
    if (!category) throw notFound();
    return category;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.name ?? "Products"} — Scantop IT Solutions, Harare` },
      { name: "description", content: loaderData?.summary ?? "IT equipment supplied by Scantop in Harare." },
    ],
  }),
  component: CategoryPage,
});

function CategoryPage() {
  const category = Route.useLoaderData();

  return (
    <div>
      <nav aria-label="Breadcrumb" className="shell flex flex-wrap items-center gap-1.5 pt-6 text-[13px] text-ink-soft">
        <Link to="/" className="hover:text-ink">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
        <Link to="/products" className="hover:text-ink">
          Products
        </Link>
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
        <span className="text-ink">{category.name}</span>
      </nav>

      <section className="shell grid gap-8 pb-10 pt-5 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:gap-14">
        <div>
          <p className="eyebrow">Product category</p>
          <h1 className="h-page mt-3">{category.name}</h1>
          <p className="body-lg mt-4 max-w-[54ch]">{category.summary}</p>
          <p className="mt-4 max-w-[54ch] text-[13.5px] leading-relaxed text-ink-soft">
            Representative product types, not a stock list. Add what you need to the quote list and we will
            confirm the exact specification, availability and price.
          </p>
          <Link to="/enquiry" search={{ intent: "quotation" }} className="btn-primary mt-6">
            Request a quote <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
        </div>
        <div className="overflow-hidden rounded-2xl border border-line bg-soft">
          <Image
            src={category.image}
            alt={category.imageAlt}
            className="aspect-[4/3] w-full object-cover"
            fittingType="fill"
            loading="eager"
          />
        </div>
      </section>

      <section className="shell border-t border-line py-10 lg:py-12">
        <h2 className="h-section">Product types in {category.name.toLowerCase()}</h2>
        <p className="body-copy mt-2 max-w-[58ch]">
          Add any of these to your quote list, adjust quantities, and send one request.
        </p>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {category.types.map((type) => (
            <li key={type.id}>
              <ProductTypeCard type={type} category={category} />
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line bg-soft">
        <div className="shell py-10">
          <h2 className="font-heading text-[17px] font-semibold text-ink">Other categories</h2>
          <CategoryStrip excludeSlug={category.slug} />
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell flex flex-col gap-5 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="h-section max-w-[26ch]">Need help choosing?</h2>
            <p className="body-copy mt-2 max-w-[52ch]">
              Tell us what the equipment has to do and we will suggest what suits the work and the budget.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
            <Link to="/enquiry" search={{ intent: "quotation" }} className="btn-primary">
              Request a quote
            </Link>
            <Link to="/support" className="btn-secondary">
              Report a fault
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
