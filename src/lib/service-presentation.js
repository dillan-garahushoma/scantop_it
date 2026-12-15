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
    alt: "IT professional working with a slim laptop while speaking with a colleague in a sunlit contemporary office",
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
    alt: "Outdoor bullet security camera mounted on a concrete column overlooking a sunlit glass office entrance",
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
    alt: "Partially disassembled desktop computer on a workbench showing internal hardware beside replacement components and precision tools",
  },
  cybersecurity: {
    problem: "Secure our devices and network",
    action: "Discuss security requirements",
    prepare: "Describe the devices and network you use and any existing protection or immediate concerns.",
    alt: "IT technician holding a tablet while inspecting structured network switches and cabling in a server rack",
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

/** @typedef {keyof typeof SERVICE_PRESENTATION} ServiceId */

/**
 * @typedef {object} ServiceStory
 * @property {string} slug
 * @property {string} need
 * @property {string[]} headline
 * @property {string} introduction
 * @property {{title: string, detail: string}[]} situations
 * @property {string} capabilityTitle
 * @property {string} assessment
 * @property {string[]} equipment
 * @property {string} closing
 * @property {string} closingDescription
 * @property {'photo-right' | 'photo-left' | 'wide'} layout
 * @property {string} [crop]
 * @property {string} [capabilityCrop]
 * @property {string} [photoRatio]
 * @property {boolean} [faultSupport]
 */

/** @type {Record<ServiceId, ServiceStory>} */
export const SERVICE_STORIES = {
  support: {
    slug: "it-support",
    need: "Get my technology working",
    headline: ["Less downtime.", "More getting things done."],
    introduction: "Practical IT expertise for the technology you rely on every day.",
    situations: [
      { title: "Something isn’t working properly.", detail: "Get help identifying what’s wrong with everyday equipment or office systems." },
      { title: "We’re setting up or moving an office.", detail: "Plan what needs to be connected, installed or moved so the new space is ready for work." },
      { title: "We’re deciding what to buy.", detail: "Get technical input on which hardware or software fits the way your team works." },
      { title: "Our systems need maintenance.", detail: "Review ageing equipment, software updates and recurring problems before they interrupt work again." },
    ],
    capabilityTitle: "Hands-on help for everyday IT.",
    assessment: "We’ll discuss what can be checked first and whether it needs onsite work or a planned follow-up.",
    equipment: ["computers-laptops"],
    closing: "Let's get your technology working again.",
    closingDescription: "Talk through an IT issue, an office move or a decision about equipment.",
    layout: "photo-right",
    crop: "50% 43%",
    capabilityCrop: "66% 82%",
    faultSupport: true,
  },
  managed: {
    slug: "managed-it",
    need: "Keep my business running",
    headline: ["Your business runs better when your IT does."],
    introduction: "Day-to-day support and maintenance for your team, with a scope you agree together.",
    situations: [
      { title: "We need regular help with IT.", detail: "Give your team a point of contact for day-to-day issues without building a full in-house IT team." },
      { title: "The same problems keep coming back.", detail: "Review the issues interrupting work and decide what deserves regular attention." },
      { title: "Nobody owns the routine checks.", detail: "Agree who handles maintenance and updates across the devices and locations you use." },
    ],
    capabilityTitle: "Support that fits how your team works.",
    assessment: "We’ll discuss pay-as-you-go help and recurring support, including what each would cover.",
    equipment: [],
    closing: "Find the right level of IT support for your team.",
    closingDescription: "Discuss routine maintenance, recurring issues and what an ongoing arrangement could cover.",
    layout: "photo-left",
    crop: "56% 38%",
    capabilityCrop: "56% 38%",
  },
  network: {
    slug: "networking",
    need: "Connect my workplace",
    headline: ["Better connected.", "Better together."],
    introduction: "Wired and wireless networks built around the way your workplace connects.",
    situations: [
      { title: "Wi-Fi doesn’t reach where we work.", detail: "Identify the desks, meeting rooms and other areas that need a reliable connection." },
      { title: "We’re fitting out a new workplace.", detail: "Work out where cable runs and access points should sit before desks and equipment go in." },
      { title: "We need help with network equipment.", detail: "Review switches, routers or remote access around the connections your team actually needs." },
    ],
    capabilityTitle: "A network built around your workplace.",
    assessment: "We’ll use your floor plan, equipment and coverage requirements to discuss cabling, Wi-Fi or configuration options.",
    equipment: ["networking"],
    closing: "Let's connect your workplace.",
    closingDescription: "Discuss what your team needs from its Wi-Fi, cabling or remote access.",
    layout: "photo-right",
    crop: "50% 45%",
    capabilityCrop: "67% 56%",
  },
  surveillance: {
    slug: "cctv-surveillance",
    need: "Monitor my premises",
    headline: ["See what matters.", "Protect what matters."],
    introduction: "Camera planning, recording and remote viewing shaped around your premises.",
    situations: [
      { title: "We’re setting up cameras at a new site.", detail: "Start with the entrances, shared spaces and other areas you need to see." },
      { title: "Our cameras leave blind spots.", detail: "Review what your existing cameras cover and where a different position could help." },
      { title: "We need to record or view footage remotely.", detail: "Discuss how footage should be stored and who needs to view it away from the site." },
    ],
    capabilityTitle: "From camera placement to viewing footage.",
    assessment: "We’ll discuss placement, recording and remote viewing around the parts of the site you need to cover.",
    equipment: ["cctv-surveillance"],
    closing: "Plan camera coverage for your premises.",
    closingDescription: "Talk through where you need visibility and how you want to view and record footage.",
    layout: "photo-right",
    crop: "72% 4%",
    capabilityCrop: "72% 36%",
  },
  backup: {
    slug: "backup-recovery",
    need: "Protect my important files",
    headline: ["Be ready for the unexpected."],
    introduction: "Set up backups for the files you depend on, or get practical help when data is at risk.",
    situations: [
      { title: "Important files are in one place.", detail: "Identify the files you can’t afford to lose and where a second copy should live." },
      { title: "Backups happen only when someone remembers.", detail: "Decide what should be backed up automatically and whether local or cloud storage fits." },
      { title: "A drive has failed or files have vanished.", detail: "Describe what happened and which files matter most so recovery options can be assessed." },
    ],
    capabilityTitle: "Plan your backups and assess recovery options.",
    assessment: "We’ll discuss which files need protecting, where backup copies can live or what recovery options are worth exploring.",
    equipment: ["servers-storage"],
    closing: "Make a plan for the files that matter.",
    closingDescription: "Discuss backup options for your setup or ask about help with data you’ve already lost.",
    layout: "photo-right",
    photoRatio: "8 / 5",
  },
  repair: {
    slug: "repairs-upgrades",
    need: "Repair or upgrade a device",
    headline: ["More life from the technology you own."],
    introduction: "Find out what is slowing your device down and what a repair or upgrade could change.",
    situations: [
      { title: "My computer has become noticeably slower.", detail: "Describe when it slows down so we can discuss whether the issue points to software or hardware." },
      { title: "A drive or component may be failing.", detail: "Have the device checked before deciding whether to repair or replace the affected part." },
      { title: "I need more memory or faster storage.", detail: "Check what the device supports and what an upgrade would change for the work you do." },
    ],
    capabilityTitle: "Diagnostics, repairs and practical upgrades.",
    assessment: "We’ll discuss what should be diagnosed first and which replacement parts or upgrades the device can support.",
    equipment: ["components-upgrades"],
    closing: "Talk through your repair or upgrade options.",
    closingDescription: "Describe what’s changed with your device and what you need it to do.",
    layout: "photo-left",
    crop: "55% 58%",
    capabilityCrop: "55% 52%",
    faultSupport: true,
  },
  cybersecurity: {
    slug: "cybersecurity",
    need: "Secure my business",
    headline: ["Work with confidence."],
    introduction: "Practical protection for the devices, software and networks your business uses.",
    situations: [
      { title: "We need protection across several devices.", detail: "Work out which computers need endpoint protection and how that protection should be configured." },
      { title: "Our antivirus licences are up for renewal.", detail: "Review the devices you still use and the licences needed to cover them." },
      { title: "We need help securing the network.", detail: "Discuss firewall settings and the areas of your network that need attention." },
    ],
    capabilityTitle: "Protection for your devices and network.",
    assessment: "We’ll review what is already in place and discuss where licensing, endpoint setup or network configuration can help.",
    equipment: ["software-licensing"],
    closing: "Review the protection your business needs.",
    closingDescription: "Discuss how you use your devices and network, and where you need stronger protection.",
    layout: "photo-right",
    crop: "50% 18%",
    capabilityCrop: "50% 22%",
  },
  licensing: {
    slug: "software-licensing",
    need: "Find the right software",
    headline: ["The right software for the work you do."],
    introduction: "Choose genuine software licences that fit the people, devices and systems you need to support.",
    situations: [
      { title: "Our team needs Microsoft 365.", detail: "Start with the applications each person needs and how many people will use them." },
      { title: "We’re choosing an edition or licence quantity.", detail: "Compare the available editions against the business software and server requirements you have." },
      { title: "We’re reviewing subscriptions or setting up software.", detail: "Bring your current licence or subscription details so you can discuss renewals and new installations." },
    ],
    capabilityTitle: "Choose the software your team will use.",
    assessment: "We’ll discuss editions and quantities based on the software, people and devices you need to cover.",
    equipment: ["software-licensing"],
    closing: "Work out which licences fit your setup.",
    closingDescription: "Discuss the software your team needs and get help choosing editions and quantities.",
    layout: "photo-left",
  },
};

const serviceIds = /** @type {ServiceId[]} */ (Object.keys(SERVICE_STORIES));
const serviceIdBySlug = new Map(serviceIds.map(id => [SERVICE_STORIES[id].slug, id]));

/** @param {string} slug */
export function getServiceIdFromSlug(slug) {
  return serviceIdBySlug.get(slug);
}

/** @param {string} fragment */
export function getLegacyServiceId(fragment) {
  return Object.hasOwn(SERVICE_STORIES, fragment)
    ? /** @type {ServiceId} */ (fragment)
    : getServiceIdFromSlug(fragment);
}

/** @param {ServiceId} id */
export function serviceDetailsLink(id) {
  return {
    to: /** @type {const} */ ("/services/$serviceSlug"),
    params: { serviceSlug: SERVICE_STORIES[id].slug },
  };
}
