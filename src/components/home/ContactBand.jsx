import { NetworkPhoto } from "@/components/services/ServiceCampaign";
import { Link } from "@tanstack/react-router";
export default function ContactBand() {
  return (
    <section className="approved-closing" aria-labelledby="contact-band-title">
      <NetworkPhoto />
      <div>
        <h2 id="contact-band-title">
          What are you
          <br />
          putting to work?
        </h2>
        <p>Bring us a model, a list or a problem. Start with what you know.</p>
      </div>
      <div className="v2-actions">
        <Link
          to="/enquiry"
          search={{
            intent: "quotation",
          }}
          className="v2-pill v2-primary"
        >
          Discuss equipment
        </Link>
        <Link
          to="/enquiry"
          search={{
            intent: "service",
          }}
          className="v2-pill"
        >
          Discuss technical help
        </Link>
      </div>
    </section>
  );
}
