// Directory: connected-workplace/
// Single place to reconcile destinations with the real routes.
// Replace these with your own paths or URLs.
export const INTENTS = {
  computers: "/products/computers-laptops",
  networking: "/services#network",
  storage: "/services#backup",
  power: "/products/power-protection",
  cctv: "/services#surveillance",
  enquiry: "/enquiry?intent=general",
};

export function hrefFor(intent) {
  return INTENTS[intent] || INTENTS.enquiry;
}
