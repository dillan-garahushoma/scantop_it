import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <div className="hero-scene">
        <img className="hero-hardware" src="/assets/hero/hero-hardware-alt.webp"
          alt="A laptop, monitor, power backup and network switch connected by a red cable — an illustrative equipment composition."
          width="1672" height="941" fetchPriority="high" />
      </div>
      <div className="shell hero-layout">
        <div className="hero-copy">
          <h1 id="hero-title">Technology.<br />Put to work.</h1>
          <p>IT equipment, infrastructure and technical expertise for your home and business.</p>
          <div className="hero-actions">
            <Link to="/products" className="campaign-button">
              Explore products <ArrowRight aria-hidden="true" size={18} strokeWidth={1.75} />
            </Link>
            <Link to="/services" className="campaign-link">
              Explore services <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.75} />
            </Link>
          </div>
        </div>
        <a href="#categories-title" className="hero-discover">
          <span className="discover-icon"><ArrowDown aria-hidden="true" size={17} strokeWidth={1.5} /></span>
          Find your next piece of technology
        </a>
      </div>
    </section>
  );
}
