import { Link } from "@tanstack/react-router";
export default function Hero() {
  return (
    <section className="approved-campaign" aria-labelledby="hero-title">
      <picture className="approved-campaign-media">
        <source
          media="(max-width: 760px)"
          srcSet="/assets/signal/hardware-small.webp"
          width="1160"
          height="653"
        />
        <img
          className="approved-campaign-art"
          src="/assets/signal/hardware.webp"
          width="1672"
          height="941"
          alt="Laptop, storage, memory and a network switch surrounded by strands of red light."
          fetchPriority="high"
        />
      </picture>
      <div className="approved-campaign-copy">
        <h1 id="hero-title">
          Technology.
          <br />
          Put to work.
        </h1>
        <p>IT equipment and technical expertise for your home and business.</p>
        <div className="v2-actions">
          <Link to="/products" className="v2-pill v2-primary">
            Explore products
          </Link>
          <Link to="/services" className="v2-pill">
            Explore services
          </Link>
        </div>
      </div>
    </section>
  );
}
