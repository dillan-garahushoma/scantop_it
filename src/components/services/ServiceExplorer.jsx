import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "motion/react";
import { SERVICES } from "@/lib/site-data";
import { SERVICE_PRESENTATION, SERVICE_STORIES, serviceDetailsLink, serviceEnquiry } from "@/lib/service-presentation";

export default function ServiceExplorer() {
  return (
    <section id="service-explorer" tabIndex={-1} className="shell service-section service-explorer" aria-labelledby="service-explorer-title">
      <p className="service-eyebrow">Our expertise</p>
      <h2 id="service-explorer-title">Built around the way you work.</h2>
      <DesktopExplorer />
      <TouchExplorer />
    </section>
  );
}

function DesktopExplorer() {
  const [service, setService] = useState(SERVICES[0]);
  const requestedId = useRef(service.id);
  const reduceMotion = useReducedMotion();
  const { crop } = SERVICE_STORIES[service.id];
  const transition = { duration: reduceMotion ? 0 : 0.24, ease: "easeOut" };

  function preview(item) {
    if (requestedId.current === item.id) return;
    requestedId.current = item.id;
    const photo = new Image();
    photo.src = item.image;
    const show = () => { if (requestedId.current === item.id) setService(item); };
    void photo.decode().then(show, show);
  }

  return (
    <div className="service-explorer-desktop">
      <nav aria-label="Explore technical services">
        <ul className="service-explorer-index" role="list">
          {SERVICES.map(item => (
            <li key={item.id}>
              <Link
                {...serviceDetailsLink(item.id)}
                aria-label={SERVICE_STORIES[item.id].need + " — " + item.name}
                className="service-explorer-entry"
                data-previewed={service.id === item.id}
                preload={false}
                onPointerEnter={event => { if (event.pointerType === "mouse") preview(item); }}
                onFocus={() => preview(item)}
              >
                <span>{SERVICE_STORIES[item.id].need}</span>
                <ArrowUpRight aria-hidden="true" size={18} />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="service-preview">
        <figure>
          <div className="service-preview-image">
            <AnimatePresence initial={false}>
              <PreviewImage key={service.id} service={service} crop={crop} transition={transition} />
            </AnimatePresence>
          </div>
          <figcaption>Illustrative service scenario</figcaption>
        </figure>
        <div className="service-preview-text">
          <motion.div key={service.id} initial={{ opacity: reduceMotion ? 1 : 0.55 }} animate={{ opacity: 1 }} transition={transition}>
            <PreviewDescription service={service} />
          </motion.div>
        </div>
        <PreviewActions service={service} />
      </div>
    </div>
  );
}

function TouchExplorer() {
  const [expandedIndex, setExpandedIndex] = useState(-1);
  const pendingAnchor = useRef(null);

  useLayoutEffect(() => {
    if (!pendingAnchor.current) return;
    const { button, top } = pendingAnchor.current;
    pendingAnchor.current = null;
    const shift = button.getBoundingClientRect().top - top;
    if (shift < -1) window.scrollBy({ top: shift, behavior: "instant" });
  }, [expandedIndex]);

  function toggle(index, button) {
    // Keep the tapped row in view when an open preview higher in the list closes.
    if (expandedIndex >= 0 && expandedIndex < index) {
      pendingAnchor.current = { button, top: button.getBoundingClientRect().top };
    }
    setExpandedIndex(expandedIndex === index ? -1 : index);
  }

  return (
    <ul className="service-explorer-touch service-explorer-index" role="list">
      {SERVICES.map((service, index) => {
        const expanded = index === expandedIndex;
        const labelId = "service-toggle-" + service.id;
        const panelId = "service-preview-" + service.id;
        const { need, crop } = SERVICE_STORIES[service.id];

        return (
          <li key={service.id}>
            <button
              id={labelId}
              type="button"
              className="service-explorer-entry"
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={event => toggle(index, event.currentTarget)}
            >
              <span>{need}</span>
              {expanded ? <Minus aria-hidden="true" size={18} /> : <Plus aria-hidden="true" size={18} />}
            </button>
            <div id={panelId} className="service-preview service-touch-preview" role="region" aria-labelledby={labelId} hidden={!expanded}>
              {expanded && (
                <>
                  <figure>
                    <div className="service-preview-image">
                      <ServiceImage service={service} crop={crop} eager />
                    </div>
                    <figcaption>Illustrative service scenario</figcaption>
                  </figure>
                  <PreviewDescription service={service} />
                  <PreviewActions service={service} />
                </>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function PreviewImage({ service, crop, transition }) {
  const present = useIsPresent();

  return (
    <motion.div
      className="service-preview-image-layer"
      aria-hidden={!present}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={transition}
    >
      <ServiceImage service={service} crop={crop} />
    </motion.div>
  );
}

function ServiceImage({ service, crop, eager = false }) {
  return (
    <img
      src={service.image}
      alt={SERVICE_PRESENTATION[service.id].alt}
      width={service.imageWidth ?? 1024}
      height={service.imageHeight ?? 1024}
      loading={eager ? "eager" : "lazy"}
      style={crop ? { objectPosition: crop } : undefined}
    />
  );
}

function PreviewDescription({ service }) {
  return <div><h3>{service.name}</h3><p>{service.summary}</p></div>;
}

function PreviewActions({ service }) {
  return (
    <div className="v2-actions service-preview-actions">
      <Link {...serviceDetailsLink(service.id)} className="v2-pill v2-primary">Explore service</Link>
      <Link to="/enquiry" search={serviceEnquiry(service)} className="v2-pill">Discuss a requirement</Link>
    </div>
  );
}
