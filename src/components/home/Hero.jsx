import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, FileText, Headset, MapPin, Wrench } from "lucide-react";
import { serviceDetailsLink } from "@/lib/service-presentation";
import "./campaign.css";

const campaigns = [
  {
    image: "laptop",
    alt: "Illustration of a silver laptop encircled by a ribbon of red glass",
    headline: ["Technology.", "Put to work."],
    description: "IT equipment, installation and technical support for homes and businesses in Harare.",
    equipment: { to: "/products" },
    primary: "Explore products",
    service: { to: "/services" },
    secondary: "Our services",
  },
  {
    image: "network",
    alt: "Illustration of a network switch and a wireless access point",
    headline: ["One office.", "One network."],
    description: "Connect desks and meeting rooms with structured cabling, switches and Wi-Fi.",
    equipment: { to: "/products/$categorySlug", params: { categorySlug: "networking" } },
    primary: "View equipment",
    service: serviceDetailsLink("network"),
    secondary: "Plan a network",
  },
  {
    image: "camera",
    alt: "Illustration of an outdoor CCTV camera with a ruby reflection in its lens",
    headline: ["Your space.", "In clear view."],
    description: "Choose cameras and recording systems for your home, shop or office.",
    equipment: { to: "/products/$categorySlug", params: { categorySlug: "cctv-surveillance" } },
    primary: "Explore CCTV",
    service: serviceDetailsLink("surveillance"),
    secondary: "CCTV installation",
  },
];

const shortcuts = [
  { title: "Request a quote", detail: "Equipment or services", icon: FileText, link: { to: "/enquiry", search: { intent: "quotation" } } },
  { title: "Repairs & upgrades", detail: "Computers and laptops", icon: Wrench, link: serviceDetailsLink("repair") },
  { title: "Technical support", detail: "Report an IT problem", icon: Headset, link: { to: "/support" } },
  { title: "Visit Scantop", detail: "Belvedere Square, Harare", icon: MapPin, link: { to: "/contact" } },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const touch = useRef(null);
  const campaign = campaigns[index];
  const step = (delta) => setIndex(previous => (previous + delta + campaigns.length) % campaigns.length);

  function finishSwipe(event) {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const { clientX, clientY } = event.changedTouches[0];
    const dx = clientX - start.clientX;
    if (Math.abs(dx) > 55 && Math.abs(dx) > 1.5 * Math.abs(clientY - start.clientY)) {
      step(dx < 0 ? 1 : -1);
    }
  }

  return (
    <>
      <section className="orbit" aria-label="Featured equipment and services" aria-roledescription="carousel">
        <div className="orbit-stage">
          <div className="orbit-content">
            <div aria-live="polite" aria-atomic="true">
              <div key={campaign.image} className="orbit-copy">
                <h1>{campaign.headline[0]}<br /><span>{campaign.headline[1]}</span></h1>
                <p>{campaign.description}</p>
              </div>
              <div className="orbit-actions">
                <Link {...campaign.equipment} className="v2-pill v2-primary">
                  {campaign.primary} <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link {...campaign.service} className="v2-pill">{campaign.secondary}</Link>
              </div>
            </div>
            <div className="orbit-controls">
              <button type="button" aria-label="Previous feature" onClick={() => step(-1)}>
                <ArrowLeft size={19} aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next feature" onClick={() => step(1)}>
                <ArrowRight size={19} aria-hidden="true" />
              </button>
              <span className="orbit-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
                <span className="orbit-track"><span style={{width: (index + 1) / campaigns.length * 100 + "%"}} /></span>
                <span>{String(campaigns.length).padStart(2, "0")}</span>
              </span>
            </div>
          </div>
          <div className="orbit-art"
            onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null; }}
            onTouchCancel={() => { touch.current = null; }}
            onTouchEnd={finishSwipe}
          >
            {campaigns.map(({ image, alt }, position) => (
              <picture key={image} aria-hidden={index !== position}>
                <source media="(max-width: 760px)" srcSet={'/assets/orbit/' + image + '-small.webp'} />
                <img src={'/assets/orbit/' + image + '.webp'} width="1254" height="1254"
                  fetchPriority={position === 0 ? "high" : "low"} alt={alt} draggable="false" />
              </picture>
            ))}
          </div>
        </div>
      </section>
      <nav className="scantop-shortcuts" aria-label="Quotes, repairs and contact">
        {shortcuts.map(({ title, detail, icon: Icon, link }) => (
          <Link key={title} {...link}>
            <Icon aria-hidden="true" strokeWidth={1.55} />
            <span><strong>{title}</strong><small>{detail}</small></span>
          </Link>
        ))}
      </nav>
    </>
  );
}
