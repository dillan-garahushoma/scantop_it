import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getCategory, getService } from "@/lib/site-data";
import { serviceEnquiry } from "@/lib/service-presentation";

export default function WorkplaceDetails({ capability }) {
  const primaryService = getService(capability.services[0]);

  return (
    <div className="workplace-details-content">
      <h3 id="workplace-capability-title">{capability.title}</h3>
      <p className="workplace-location">{capability.location}</p>
      <p className="workplace-summary">{capability.summary}</p>

      <div className="workplace-destinations">
        {capability.products && (
          <div>
            <h4>Equipment</h4>
            <ul>
              {capability.products.map(slug => (
                <li key={slug}>
                  <Link to="/products/$categorySlug" params={{ categorySlug: slug }}>
                    {getCategory(slug).name}<ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div>
          <h4>Technical services</h4>
          <ul>
            {capability.services.map(id => (
              <li key={id}>
                <Link to="/services" hash={id}>
                  {getService(id).name}<ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Link to="/enquiry" search={serviceEnquiry(primaryService)} className="text-action accent-action workplace-enquiry">
        {primaryService.recurring ? "Discuss ongoing support" : "Discuss this requirement"}
        <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </div>
  );
}
