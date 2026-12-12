// Presentation copy only. Service scope and offerings remain in site-data.js.
export const SERVICE_PRESENTATION = {
  support: {
    problem: "Get help with an IT issue",
    action: "Discuss technical support",
    prepare: "Tell us which systems are affected, what is happening and where you need assistance.",
    alt: "Illustrative IT support scene with a technician working on equipment at a desk",
  },
  managed: {
    problem: "Keep our IT running day to day",
    action: "Discuss ongoing support",
    prepare: "Tell us about your team, devices, locations and the support you currently have.",
    alt: "Illustrative managed support scene in an office environment",
  },
  network: {
    problem: "Connect an office",
    action: "Discuss a network project",
    prepare: "Share the number of users, site layout and any Wi-Fi or connectivity problems.",
    alt: "Illustrative network installation with a technician connecting an office equipment rack",
  },
  surveillance: {
    problem: "Set up security cameras",
    action: "Discuss a CCTV installation",
    prepare: "Describe the site, areas you need to cover and any existing camera equipment.",
    alt: "Illustrative CCTV installation with a technician fitting an outdoor camera",
  },
  backup: {
    problem: "Protect or recover our data",
    action: "Discuss backup and recovery",
    prepare: "Tell us what needs protecting, where the data lives and whether data has already been lost.",
    alt: "Illustrative data backup scene with a laptop and external storage equipment",
  },
  repair: {
    problem: "Repair or upgrade a device",
    action: "Discuss a repair or upgrade",
    prepare: "Include the device make and model, symptoms and any changes before the fault appeared.",
    alt: "Illustrative computer repair with a technician examining internal laptop components",
  },
  cybersecurity: {
    problem: "Secure our devices and network",
    action: "Discuss security requirements",
    prepare: "Describe the devices and network you use and any existing protection or immediate concerns.",
    alt: "Illustrative cybersecurity scene with a laptop in an office workspace",
  },
  licensing: {
    problem: "Choose the right software licences",
    action: "Discuss software licensing",
    prepare: "Share the software you need, user or device numbers and any current subscriptions.",
    alt: "Illustrative software licensing workspace with a laptop and business equipment",
  },
};

export function serviceEnquiry(service) {
  return { intent: service.recurring ? "managed" : "service", service: service.id };
}
