import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Plus, Minus } from "lucide-react";
import { SERVICES } from "@/lib/site-data";
import { SERVICE_PRESENTATION, SERVICE_STORIES, serviceDetailsLink, serviceEnquiry } from "@/lib/service-presentation";
import { useExplorerSelection } from "@/lib/useExplorerSelection";

export default function ServicesGrid() {
  const { index, select, onKeyDown, buttons } = useExplorerSelection(SERVICES.length, "vertical");
  const [mobileExpanded, setMobileExpanded] = useState(true);
  const service = SERVICES[index];

  return (
    <section aria-labelledby="services-title" className="expertise-section">
      <div className="shell">
        <div className="section-heading">
          <div>
            <h2 id="services-title" className="h-section">Beyond the hardware.</h2>
            <p>The expertise to install, maintain, protect and support your technology.</p>
          </div>
          <Link to="/services" className="text-action">All technical services <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>

        <div className="expertise-explorer">
          <div className="expertise-navigation">
            <div role="tablist" aria-label="What do you need help with?" aria-orientation="vertical" className="service-tabs">
              {SERVICES.map((item, itemIndex) => (
                <button key={item.id} type="button" role="tab" id={"service-tab-" + item.id} aria-selected={index === itemIndex}
                  aria-controls="service-panel" tabIndex={index === itemIndex ? 0 : -1} ref={element => { buttons.current[itemIndex] = element; }}
                  onClick={() => select(itemIndex)} onKeyDown={event => onKeyDown(event, itemIndex)}>
                  <span>{SERVICE_PRESENTATION[item.id].problem}</span><ArrowUpRight aria-hidden="true" size={17} />
                </button>
              ))}
            </div>
            <Link to="/enquiry" search={{ intent: "general" }} className="explorer-help">Not sure where to start? <span>Talk to us <ArrowUpRight size={15} aria-hidden="true" /></span></Link>
          </div>
          <div id="service-panel" className="service-feature desktop-service-result" role="tabpanel" aria-labelledby={"service-tab-" + service.id} tabIndex={0}>
            <ServiceFeature service={service} />
          </div>
          <div className="service-mobile-index">
            {SERVICES.map((item, itemIndex) => { const expanded = index === itemIndex && mobileExpanded; return (
              <div key={item.id}>
                <button type="button" className="service-mobile-trigger" id={"mobile-service-trigger-" + item.id} aria-expanded={expanded} aria-controls={expanded ? "mobile-service-panel-" + item.id : undefined}
                  onClick={() => { if (index === itemIndex) setMobileExpanded(!mobileExpanded); else { select(itemIndex); setMobileExpanded(true); } }}>
                  {SERVICE_PRESENTATION[item.id].problem}{expanded ? <Minus size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
                </button>
                {expanded && <div className="service-feature" id={"mobile-service-panel-" + item.id} role="region" aria-labelledby={"mobile-service-trigger-" + item.id}><ServiceFeature service={item} /></div>}
              </div>
            ); })}
            <Link to="/enquiry" search={{ intent: "general" }} className="text-action">Not sure? Talk to us <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceFeature({ service }) {
  const presentation = SERVICE_PRESENTATION[service.id];
  const { crop } = SERVICE_STORIES[service.id];
  return <>
    <figure>
      <div className="service-feature-image"><img key={service.id} src={service.image} alt={presentation.alt} width={service.imageWidth ?? 1024} height={service.imageHeight ?? 1024} loading="lazy" className="selection-image" style={crop ? { objectPosition: crop } : undefined} /></div>
      <figcaption>Illustrative service scenario</figcaption>
    </figure>
    <div className="service-feature-copy">
      <h3>{service.name}</h3><p>{service.summary}</p>
      <div className="service-feature-actions">
        <Link to="/enquiry" search={serviceEnquiry(service)} className="text-action accent-action">{presentation.action} <ArrowRight size={17} aria-hidden="true" /></Link>
        <Link {...serviceDetailsLink(service.id)} className="text-action">Service details <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </div>
  </>;
}
