import { Link } from "@tanstack/react-router";

export function CampaignPhoto({ asset, priority = false }) {
  const path = "/assets/editorial/" + asset;

  return (
    <picture className="service-campaign-photo">
      <source media="(max-width: 640px)" srcSet={path + "-mobile.webp"} width="800" height="850" />
      <img
        src={path + ".webp"}
        srcSet={path + "-1280.webp 1280w, " + path + ".webp 1914w"}
        sizes="100vw"
        width="1914"
        height="822"
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        alt=""
      />
    </picture>
  );
}

export function NetworkPhoto() {
  return (
    <picture className="service-campaign-photo">
      <source media="(max-width: 760px)" srcSet="/assets/signal/network-small.webp" />
      <img src="/assets/signal/network.webp" width="1672" height="941" loading="lazy" alt="" />
    </picture>
  );
}

export function ServiceClosingCampaign({ headline, description, action, enquiry }) {
  return (
    <section className="service-campaign service-closing" aria-labelledby="service-closing-title">
      <NetworkPhoto />
      <div className="shell service-campaign-content">
        <h2 id="service-closing-title">{headline}</h2>
        <p>{description}</p>
        <Link to="/enquiry" search={enquiry} className="v2-pill v2-primary">{action}</Link>
      </div>
    </section>
  );
}
