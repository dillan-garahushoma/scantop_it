import { Link } from '@tanstack/react-router';
export default function Hero() {
  return <section className="approved-campaign" aria-labelledby="hero-title">
    <picture className="approved-campaign-media">
      <source media="(max-width: 600px)" srcSet="/assets/hero/hero-hardware-alt-mobile.webp" width="756" height="1344" />
      <img className="approved-campaign-art" src="/assets/hero/hero-hardware-alt.webp" width="1672" height="941" alt="Illustrative composition of a laptop, display, backup power and networking equipment connected by a red cable." fetchPriority="high" />
    </picture>
    <div className="approved-campaign-copy"><h1 id="hero-title">Technology.<br />Put to work.</h1><p>IT equipment and technical expertise for your home and business.</p><div className="v2-actions"><Link to="/products" className="v2-pill v2-primary">Explore products</Link><Link to="/services" className="v2-pill">Explore services</Link></div></div>
    <p className="approved-campaign-bottom">Equipment. Infrastructure. Technical support.</p>
  </section>;
}
