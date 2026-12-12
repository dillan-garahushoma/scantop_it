import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import ProductTypeCard from "@/components/products/ProductTypeCard";
import { CategoryStrip } from "@/components/products/CategoryCard";
import { getCategory, getService } from "@/lib/site-data";

export const Route = createFileRoute("/_site/products/$categorySlug")({
  loader: ({ params }) => { const category = getCategory(params.categorySlug); if (!category) throw notFound(); return category; },
  head: ({ loaderData }) => ({ meta: [
    { title: (loaderData?.name ?? "Products") + " — Scantop IT Solutions, Harare" },
    { name: "description", content: loaderData?.summary ?? "IT equipment supplied by Scantop in Harare." },
  ] }),
  component: CategoryPage,
});

const RELATED_SERVICES = {
  "computers-laptops": ["support", "repair"], "servers-storage": ["backup", "network"],
  networking: ["network", "cybersecurity"], "printing-scanning": ["support"], "cctv-surveillance": ["surveillance"],
  "power-protection": ["support"], "software-licensing": ["licensing", "cybersecurity"],
  "accessories-peripherals": ["support"], "components-upgrades": ["repair"],
};

function CategoryPage() {
  const category = Route.useLoaderData();
  return (
    <div className="category-page">
      <nav aria-label="Breadcrumb" className="shell page-breadcrumb"><Link to="/">Home</Link><ChevronRight size={14} aria-hidden="true" /><Link to="/products">Products</Link><ChevronRight size={14} aria-hidden="true" /><span>{category.name}</span></nav>
      <section className="shell category-intro">
        <div className="category-intro-copy">
          <h1 className="h-page">{category.name}</h1>
          <p className="category-summary">{category.summary}</p>
          <a href="#product-types" className="campaign-button">Explore product types <ArrowRight size={18} aria-hidden="true" /></a>
          <p className="category-image-note">Representative category imagery. Exact specification, availability and price are confirmed on quotation.</p>
        </div>
        <div className="category-intro-image"><img src={category.image} alt={"Representative " + category.name.toLowerCase() + " equipment"} width="1024" height="1024" fetchPriority="high" /></div>
      </section>

      <section id="product-types" aria-labelledby="product-types-title" className="category-types-section">
        <div className="shell category-types-layout">
          <div><h2 id="product-types-title" tabIndex={-1} className="h-section">What do you need?</h2><p>Choose the product types for your quote list. Quantities, preferred brands and specifications can be added before you enquire.</p></div>
          <ul className="product-type-list">{category.types.map(type => <li key={type.id}><ProductTypeCard type={type} category={category} layout="row" /></li>)}</ul>
        </div>
      </section>

      <section className="shell quote-preparation">
        <div><h2 className="h-section">A more useful quotation<br className="hidden sm:block" /> starts with your requirements.</h2><Link to="/enquiry" search={{ intent: "quotation" }} className="text-action accent-action">Discuss a specification <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
        <ul><li><h3>Quantity and purpose</h3><p>How many items you need, who will use them and the work they need to support.</p></li><li><h3>Preferences and compatibility</h3><p>Any preferred make, model, specification or existing equipment it needs to work with.</p></li><li><h3>Timing and technical help</h3><p>When you need the equipment, and whether you also need installation or configuration.</p></li></ul>
      </section>

      <section className="related-expertise"><div className="shell"><div><h2>Need the expertise as well?</h2><p>Technical services can be discussed alongside your equipment requirements. Scope is agreed separately.</p></div><nav aria-label="Related technical services">{(RELATED_SERVICES[category.slug] ?? ["support"]).map(id => { const service = getService(id); return <Link key={id} to="/services" hash={id} className="text-action">{service.name}<ArrowUpRight size={17} aria-hidden="true" /></Link>; })}</nav></div></section>
      <section className="shell category-other"><h2 className="h-section">More equipment to explore.</h2><CategoryStrip excludeSlug={category.slug} /></section>
    </div>
  );
}
