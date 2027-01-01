import { Link } from "@tanstack/react-router";
import "./campaign.css";

export default function Hero() {
  return (
    <section className="fibre-hero" aria-labelledby="fibre-title">
      <picture aria-hidden="true">
        <source media="(max-aspect-ratio: 4/5)" srcSet="/assets/hero/fibre-light-portrait.webp" />
        <img src="/assets/hero/fibre-light.webp" width="1672" height="941"
          fetchPriority="high" alt="" />
      </picture>
      <div className="fibre-message">
        <h1 id="fibre-title">Technology in sync.</h1>
        <p>IT equipment, network installation and technical support for homes and businesses in Harare.</p>
        <div className="fibre-actions">
          <Link to="/products">Explore products</Link>
          <Link to="/services">Our services</Link>
        </div>
      </div>
    </section>
  );
}
