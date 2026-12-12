// FILE LOCATION IN THE SITE: src/routes/_site/index.jsx
import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import CategoryGrid from "@/components/home/CategoryGrid";
import ServicesGrid from "@/components/home/ServicesGrid";
import ConnectedWorkplace from "@/components/home/workplace/ConnectedWorkplace";
import AudiencePathways from "@/components/home/AudiencePathways";
import EnquirySteps from "@/components/home/EnquirySteps";
import ContactBand from "@/components/home/ContactBand";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "Scantop IT Solutions — IT equipment and technical support, Harare" },
      {
        name: "description",
        content:
          "Computers, servers, networking, CCTV and software supplied in Harare, with the IT support, installations and repairs that keep them working. Request a quote.",
      },
      { property: "og:title", content: "Scantop IT Solutions — IT equipment and technical support" },
      {
        property: "og:description",
        content: "IT equipment and technical support, working together. Belvedere Square, Harare.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <ServicesGrid />
      <ConnectedWorkplace />
      <AudiencePathways />
      <EnquirySteps />
      <ContactBand />
    </>
  );
}
