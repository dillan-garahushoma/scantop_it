import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, ChevronRight } from "lucide-react";
import CategoryCard from "@/components/products/CategoryCard";
import { ServiceClosingCampaign } from "@/components/services/ServiceCampaign";
import ServiceProcess from "@/components/services/ServiceProcess";
import { getCategory, getService } from "@/lib/site-data";
import { getServiceIdFromSlug, SERVICE_PRESENTATION, SERVICE_STORIES, serviceEnquiry } from "@/lib/service-presentation";
import "@/styles/services.css";

export const Route = createFileRoute("/_site/services/$serviceSlug")({
  loader: ({ params }) => {
    const id = getServiceIdFromSlug(params.serviceSlug);
    const service = getService(id);
    if (!service) throw notFound();
    return { service, story: SERVICE_STORIES[service.id], presentation: SERVICE_PRESENTATION[service.id] };
  },
  head: ({ loaderData }) => loaderData && ({
    meta: [
      { title: loaderData.service.name + " — Scantop IT Solutions, Harare" },
      { name: "description", content: loaderData.service.summary + " Talk to Scantop IT Solutions in Harare." },
    ],
  }),
  component: ServiceDetail,
});

function ServiceDetail() {
  const { service, story, presentation } = Route.useLoaderData();
  const enquiry = serviceEnquiry(service);
  const categories = story.equipment.map(getCategory).filter(Boolean);

  return (
    <div className={"services-experience service-detail service-detail--" + story.layout} data-service={service.id}>
      <section className="service-detail-hero" aria-labelledby="service-detail-title">
        <div className="shell">
          <ServiceBreadcrumb service={service} />
          <div className="service-detail-intro">
            <div className="service-detail-intro-copy">
              <h1 id="service-detail-title">
                {story.headline.map((line, index) => <span key={line}>{index > 0 && " "}{line}</span>)}
              </h1>
              <p>{story.introduction}</p>
              <div className="v2-actions">
                <Link to="/enquiry" search={enquiry} className="v2-pill v2-primary">Discuss your requirements</Link>
                {story.faultSupport && <Link to="/support" className="v2-pill">Report a fault</Link>}
              </div>
            </div>
            <figure className="service-detail-photo">
              <img
                src={service.image}
                alt={presentation.alt}
                width={service.imageWidth ?? 1024}
                height={service.imageHeight ?? 1024}
                fetchPriority="high"
                style={{ objectPosition: story.crop, aspectRatio: story.photoRatio }}
              />
              <figcaption>Illustrative service scenario</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <ServiceScenarios situations={story.situations} />
      <ServiceCapabilities service={service} story={story} />
      <ServiceProcess preparation={presentation.prepare} assessment={story.assessment} />
      {categories.length > 0 && <RelatedEquipment categories={categories} />}
      <ServiceClosingCampaign
        headline={story.closing}
        description={story.closingDescription}
        action="Discuss your requirements"
        enquiry={enquiry}
      />
    </div>
  );
}

function ServiceScenarios({ situations }) {
  return (
    <section className="shell service-section service-situations" aria-labelledby="service-situations-title">
      <h2 id="service-situations-title">When this service helps.</h2>
      <ul className="service-scenario-list" data-count={situations.length} role="list">
        {situations.map(({ title, detail }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ServiceCapabilities({ service, story }) {
  return (
    <section className="service-capabilities" aria-labelledby="service-capabilities-title">
      <div className="shell service-section service-capability-layout">
        <figure className="service-capability-photo" aria-hidden="true">
          <img src={service.image} width={service.imageWidth ?? 1024} height={service.imageHeight ?? 1024} loading="lazy" alt="" style={{ objectPosition: story.capabilityCrop }} />
        </figure>
        <div className="service-capability-copy">
          <h2 id="service-capabilities-title">{story.capabilityTitle}</h2>
          <p>{service.response}</p>
          <ul role="list">
            {service.outcomes.map(outcome => (
              <li key={outcome}><Check size={18} strokeWidth={1.7} aria-hidden="true" />{outcome}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ServiceBreadcrumb({ service }) {
  return (
    <nav className="service-breadcrumb" aria-label="Breadcrumb">
      <ol role="list">
        <li><Link to="/">Home</Link></li>
        <li><ChevronRight size={14} aria-hidden="true" /><Link to="/services">Services</Link></li>
        <li><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">{service.name}</span></li>
      </ol>
    </nav>
  );
}

function RelatedEquipment({ categories }) {
  const compact = categories.length === 1;
  return (
    <section className="service-equipment" aria-labelledby="service-equipment-title" data-compact={compact}>
      <div className="shell service-equipment-layout">
        <div className="service-equipment-intro">
          <h2 id="service-equipment-title">The right tools for the job.</h2>
          <p>Explore equipment that complements this service.</p>
        </div>
        <div className="service-equipment-links">
          {categories.map(category => <CategoryCard key={category.id} category={category} compact={compact} />)}
        </div>
      </div>
    </section>
  );
}
