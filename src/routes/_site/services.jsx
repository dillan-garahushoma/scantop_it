import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { SERVICES } from "@/lib/site-data";
import { SERVICE_PRESENTATION, serviceEnquiry } from "@/lib/service-presentation";

export const Route = createFileRoute("/_site/services")({
  head: () => ({ meta: [
    { title: "IT Support, Networking, CCTV & Managed Services — Scantop, Harare" },
    { name: "description", content: "Explore IT support, managed support, networking, repairs, backup, CCTV, cybersecurity and licensing with Scantop IT Solutions in Harare." },
    { property: "og:title", content: "Technical services — Scantop IT Solutions" },
  ] }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div className="services-page">
      <nav aria-label="Breadcrumb" className="shell page-breadcrumb"><Link to="/">Home</Link><ChevronRight size={14} aria-hidden="true" /><span>Services</span></nav>
      <section className="shell services-intro">
        <div><h1 className="h-page">Beyond the hardware.</h1><p>Expertise for the technology you depend on. From a device that needs attention to the systems behind your business.</p><div className="services-intro-actions"><a href="#service-directory" className="campaign-button">Find a service <ArrowRight size={18} aria-hidden="true" /></a><Link to="/support" className="text-action">Report a fault <ArrowUpRight size={17} aria-hidden="true" /></Link></div></div>
        <figure><img src="/assets/services/network.png" alt={SERVICE_PRESENTATION.network.alt} width="1024" height="1024" fetchPriority="high" /><figcaption>Illustrative networking installation</figcaption></figure>
      </section>

      <section className="engagement-section" aria-labelledby="engagement-title"><div className="shell">
        <div className="section-heading"><h2 id="engagement-title" className="h-section">The help you need.<br />The arrangement that fits.</h2><p>A specific job or an ongoing relationship. We agree scope, coverage and costs with you.</p></div>
        <div className="engagement-options">
          <article><h3>Help when you need it.</h3><p className="engagement-type">On-demand technical assistance</p><p>A fault, a repair, an installation or advice before a purchase. Start with the issue or project you need help with.</p><Link to="/enquiry" search={{ intent: "service" }} className="text-action accent-action">Discuss a job or project <ArrowRight size={17} aria-hidden="true" /></Link></article>
          <article><h3>Support that stays with you.</h3><p className="engagement-type">Ongoing managed IT support</p><p>Discuss an external IT support relationship for your organisation. Maintenance, assistance and service terms are tailored to your environment.</p><Link to="/enquiry" search={{ intent: "managed", service: "managed" }} className="text-action accent-action">Discuss an ongoing arrangement <ArrowRight size={17} aria-hidden="true" /></Link></article>
        </div>
        <p className="engagement-note">Inclusions, response times and coverage hours are confirmed per engagement.</p>
      </div></section>

      <section id="service-directory" aria-labelledby="service-directory-title" className="shell service-directory-section">
        <div className="section-heading"><div><h2 id="service-directory-title" tabIndex={-1} className="h-section">What needs to work better?</h2><p>Start with your situation. Find the expertise behind the next step.</p></div></div>
        <div className="service-directory-layout">
          <nav aria-label="Technical capabilities" className="capability-directory">
            {SERVICES.map(service => <Link key={service.id} to="/services" hash={service.id}>{service.name}<ArrowUpRight size={14} aria-hidden="true" /></Link>)}
            <Link to="/enquiry" search={{ intent: "general" }} className="capability-help">Not sure? Talk to us <ArrowUpRight size={14} aria-hidden="true" /></Link>
          </nav>
          <div className="service-chapters">
            {SERVICES.map(service => { const presentation = SERVICE_PRESENTATION[service.id]; return (
              <article key={service.id} id={service.id} className="service-chapter" aria-labelledby={"capability-" + service.id}>
                <figure><img src={service.image} alt={presentation.alt} width="1024" height="1024" loading="lazy" /><figcaption>Illustrative service scenario</figcaption></figure>
                <div className="service-chapter-copy">
                  <h3 id={"capability-" + service.id}>{service.name}</h3>
                  <p className="service-situation">{presentation.problem}.</p>
                  <p>{service.response}</p>
                  <ul>{service.outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}</ul>
                  <details className="service-prepare"><summary>What to share with us</summary><p>{presentation.prepare}</p></details>
                  <Link to="/enquiry" search={serviceEnquiry(service)} className="text-action accent-action">{presentation.action}<ArrowUpRight size={17} aria-hidden="true" /></Link>
                </div>
              </article>
            ); })}
          </div>
        </div>
      </section>

      <section className="services-close"><div className="shell"><div><h2 className="h-section">Tell us what needs attention.</h2><p>You don’t need a technical brief to start a conversation.</p></div><Link to="/enquiry" search={{ intent: "service" }} className="campaign-button">Discuss your requirements <ArrowRight size={18} aria-hidden="true" /></Link><Link to="/support" className="text-action">Need help with a fault? <ArrowUpRight size={17} aria-hidden="true" /></Link></div></section>
    </div>
  );
}
