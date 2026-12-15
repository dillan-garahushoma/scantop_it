import { createFileRoute, Link, Navigate, useLocation } from "@tanstack/react-router";
import { CampaignPhoto, ServiceClosingCampaign } from "@/components/services/ServiceCampaign";
import ServiceExplorer from "@/components/services/ServiceExplorer";
import ServiceProcess from "@/components/services/ServiceProcess";
import { getLegacyServiceId, serviceDetailsLink } from "@/lib/service-presentation";
import "@/styles/services.css";

export const Route = createFileRoute("/_site/services/")({
  head: () => ({
    meta: [
      { title: "Technical services — Scantop IT Solutions, Harare" },
      {
        name: "description",
        content: "Explore IT support, managed IT, networking, CCTV, backups, repairs, cybersecurity and software licensing from Scantop IT Solutions in Harare.",
      },
    ],
  }),
  component: ServicesOverview,
});

const generalEnquiry = { intent: "service" };

function ServicesOverview() {
  const hash = useLocation({ select: location => location.hash });
  const legacyId = getLegacyServiceId(hash);
  if (legacyId) return <Navigate {...serviceDetailsLink(legacyId)} replace />;

  return (
    <div className="services-experience">
      <section className="service-campaign service-opening" aria-labelledby="services-title">
        <CampaignPhoto asset="services-campaign-hero" priority />
        <div className="shell service-campaign-content">
          <h1 id="services-title">Technology that works for you.</h1>
          <p className="service-opening-description">From everyday IT support to the infrastructure your business depends on.</p>
          <div className="v2-actions service-opening-actions">
            <a href="#service-explorer" className="v2-pill v2-primary">Explore our services</a>
            <Link to="/enquiry" search={generalEnquiry} className="v2-pill service-photo-outline">Discuss a requirement</Link>
          </div>
        </div>
      </section>
      <ServiceExplorer />
      <EngagementModels />
      <ServiceProcess />
      <ServiceClosingCampaign
        headline={<><span>Good technology.</span> <span>Better business.</span></>}
        description="Whatever your next step looks like, let's find the right technology to support it."
        action="Discuss your requirements"
        enquiry={generalEnquiry}
      />
    </div>
  );
}

function EngagementModels() {
  return (
    <section className="service-engagement" aria-labelledby="service-engagement-title">
      <div className="shell service-section service-engagement-layout">
        <h2 id="service-engagement-title">The right support, when you need it.</h2>
        <div className="service-engagement-options">
          <article>
            <h3>One-off technical assistance</h3>
            <p>Get help with troubleshooting, an installation, a repair or an upgrade. We'll discuss what you need and agree the scope for that piece of work.</p>
            <Link to="/enquiry" search={generalEnquiry} className="service-inline-link">Discuss a requirement</Link>
          </article>
          <article>
            <h3>Ongoing IT partnership</h3>
            <p>Arrange recurring support, routine checks and maintenance around the needs of your organisation.</p>
            <Link {...serviceDetailsLink("managed")} className="service-inline-link">Explore Managed IT</Link>
          </article>
        </div>
      </div>
    </section>
  );
}
