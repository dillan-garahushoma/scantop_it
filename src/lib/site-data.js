// FILE LOCATION IN THE SITE: src/lib/site-data.js
// Grounded strictly in SCANTOP-PRODUCT-REQUIREMENTS.md.

const belvedereSquarePin = encodeURIComponent("-17.8204599,31.0234708");

export const CONTACT = {
  company: "Scantop IT Solutions",
  tagline: "Your IT Sales and Technical Solutions Trusted Partner!",
  landline: "+263 242 740557",
  landlineHref: "tel:+263242740557",
  mobile: "+263 719 204596",
  mobileHref: "tel:+263719204596",
  whatsappHref: "https://wa.me/263719204596",
  salesEmail: "sales@scantop.co.zw",
  addressLines: [
    "Belvedere Square",
    "Corner Princess & Burton Roads",
    "Belvedere, Harare, Zimbabwe",
  ],
  mapsHref:
    "https://www.google.com/maps/dir/?api=1&destination=" + belvedereSquarePin,
  mapEmbedHref:
    "https://maps.google.com/maps?q=" + belvedereSquarePin + "&z=17&output=embed",
  hours: [
    { days: "Monday – Friday", time: "08:00 – 16:30" },
  ],
  socials: [
    {
      id: "facebook",
      name: "Facebook",
      label: "Scantop IT Solutions on Facebook",
      handle: "Scantop I.T Solutions",
      href: "https://web.facebook.com/p/Scantop-IT-Solutions-100089207623214/",
    },
    {
      id: "x",
      name: "X",
      label: "Scantop IT Solutions (@Scantop_IT) on X",
      handle: "@Scantop_IT",
      href: "https://x.com/Scantop_IT",
    },
  ],
};

export const IMAGES = {
  hero: "/assets/hero/hero-main.png",
};

export const PRODUCT_CATEGORIES = [
  {
    id: "computers-laptops",
    slug: "computers-laptops",
    name: "Computers & Laptops",
    summary: "Laptops, desktop computers and workstations for business teams and personal use.",
    image: "/assets/categories/computers-laptops.png",
    imageAlt: "Business laptop and workstation hardware category placeholder",
    types: [
      {
        id: "business-laptops",
        name: "Business Laptops",
        description: "Portable notebooks configured for office productivity, accounting and remote work.",
      },
      {
        id: "desktop-pcs",
        name: "Desktop Computers",
        description: "Reliable tower and compact desktops for reception desks, offices and administration.",
      },
      {
        id: "workstations",
        name: "Workstations & Displays",
        description: "Higher-specification machines and external monitors from Dell, Samsung and ASUS.",
      },
    ],
  },
  {
    id: "servers-storage",
    slug: "servers-storage",
    name: "Servers & Storage",
    summary: "Business servers, NAS systems, internal drives and external backup storage.",
    image: "/assets/categories/servers-storage.png",
    imageAlt: "Enterprise servers and storage hardware category placeholder",
    types: [
      {
        id: "business-servers",
        name: "Business Servers",
        description: "Tower and rackmount servers including Lenovo ThinkSystem options for shared files and applications.",
      },
      {
        id: "nas-appliances",
        name: "NAS Storage Appliances",
        description: "Synology network-attached storage for centralised office file sharing and automated backups.",
      },
      {
        id: "hard-drives",
        name: "Internal & External Drives",
        description: "Seagate internal and surveillance drives alongside Toshiba external portable storage.",
      },
    ],
  },
  {
    id: "networking",
    slug: "networking",
    name: "Networking Equipment",
    summary: "Routers, switches, wireless access points, mesh systems and structured cabling.",
    image: "/assets/categories/networking.png",
    imageAlt: "Office networking hardware category placeholder",
    types: [
      {
        id: "wifi-routers",
        name: "Routers & Mesh Wi-Fi",
        description: "Cudy routers and mesh Wi-Fi systems for dependable small-office and home connectivity.",
      },
      {
        id: "access-points",
        name: "Managed Access Points",
        description: "Ubiquiti UniFi wireless access points designed for multi-room and commercial coverage.",
      },
      {
        id: "switches-cabling",
        name: "Switches & Structured Cabling",
        description: "Managed and unmanaged network switches, patch panels and Ethernet cabling supplies.",
      },
    ],
  },
  {
    id: "printing-scanning",
    slug: "printing-scanning",
    name: "Printing & Consumables",
    summary: "Office printers, multifunction units, toner cartridges and ink supplies.",
    image: "/assets/categories/printing-scanning.png",
    imageAlt: "Office printing and consumables category placeholder",
    types: [
      {
        id: "office-printers",
        name: "Office & Workgroup Printers",
        description: "Laser and multifunction printers suited to daily administrative and finance workflows.",
      },
      {
        id: "toner-ink",
        name: "Toner & Ink Cartridges",
        description: "Replacement toner cartridges and ink supplies for regular office printing.",
      },
    ],
  },
  {
    id: "cctv-surveillance",
    slug: "cctv-surveillance",
    name: "CCTV & Surveillance",
    summary: "Security cameras, recording units and surveillance storage for commercial and home sites.",
    image: "/assets/categories/cctv-surveillance.png",
    imageAlt: "CCTV and surveillance hardware category placeholder",
    types: [
      {
        id: "ip-cameras",
        name: "IP & Dome Security Cameras",
        description: "Indoor and outdoor surveillance cameras including Dahua options for offices and premises.",
      },
      {
        id: "nvr-storage",
        name: "Recorders & Surveillance Drives",
        description: "Network video recorders and continuous-duty surveillance hard drives.",
      },
    ],
  },
  {
    id: "power-protection",
    slug: "power-protection",
    name: "Power Protection",
    summary: "Uninterruptible power supplies (UPS) and surge protection for critical hardware.",
    image: "/assets/categories/power-protection.png",
    imageAlt: "UPS and surge protection hardware category placeholder",
    types: [
      {
        id: "ups-units",
        name: "UPS Backup Units",
        description: "APC UPS systems sized to protect workstations, routers, servers and point-of-sale equipment.",
      },
      {
        id: "surge-protection",
        name: "Surge & Voltage Protection",
        description: "Power protection units helping guard sensitive electronics against power fluctuations.",
      },
    ],
  },
  {
    id: "software-licensing",
    slug: "software-licensing",
    name: "Software & Licensing",
    summary: "Legitimate business operating systems, productivity suites and endpoint security licences.",
    image: "/assets/categories/software-licensing.png",
    imageAlt: "Business software and security licensing category placeholder",
    types: [
      {
        id: "microsoft-365",
        name: "Microsoft 365 & Windows Server",
        description: "Business email, Office productivity and Windows Server licensing tailored to your user count.",
      },
      {
        id: "security-licences",
        name: "Security & Endpoint Subscriptions",
        description: "ESET, Sophos and Absolute protection subscriptions for business and personal devices.",
      },
    ],
  },
  {
    id: "accessories-peripherals",
    slug: "accessories-peripherals",
    name: "Accessories & Peripherals",
    summary: "Keyboards, mice, docking stations, cables, bags and everyday office peripherals.",
    image: "/assets/categories/accessories-peripherals.png",
    imageAlt: "Computer accessories and peripherals category placeholder",
    types: [
      {
        id: "desk-peripherals",
        name: "Keyboards, Mice & Audio",
        description: "Everyday wired and wireless peripherals for workstations and meeting rooms.",
      },
      {
        id: "cables-adapters",
        name: "Adapters, Docks & Cables",
        description: "Display adapters, laptop docks, power cables and connectivity accessories.",
      },
    ],
  },
  {
    id: "components-upgrades",
    slug: "components-upgrades",
    name: "Components & Upgrades",
    summary: "RAM, SSDs and replacement hardware components to extend device lifespan.",
    image: "/assets/categories/components-upgrades.png",
    imageAlt: "Memory, SSD and replacement components category placeholder",
    types: [
      {
        id: "memory-ram",
        name: "Memory (RAM) Modules",
        description: "Desktop and laptop memory upgrades including A-DATA options to improve responsiveness.",
      },
      {
        id: "ssd-upgrades",
        name: "Solid State Drives (SSDs)",
        description: "SSD upgrades and replacement drives to speed up older laptops and workstations.",
      },
    ],
  },
];

/**
 * @typedef {object} Service
 * @property {import("./service-presentation.js").ServiceId} id
 * @property {string} name
 * @property {string} summary
 * @property {string} image
 * @property {string} imageAlt
 * @property {boolean} recurring
 * @property {string} challenge
 * @property {string} response
 * @property {string[]} outcomes
 */

/** @type {Service[]} */
export const SERVICES = [
  {
    id: "support",
    name: "IT Support & Consulting",
    summary: "Onsite assistance, troubleshooting, office moves and practical technology advice.",
    image: "/assets/services/support.png",
    imageAlt: "Scantop IT Solutions premises in Belvedere Square, Harare",
    recurring: false,
    challenge: "Teams lose productive hours when systems stall or technology decisions are made without clear technical input.",
    response: "Scantop provides onsite support, systems troubleshooting, office relocation IT planning and practical consulting matched to your setup.",
    outcomes: [
      "Onsite IT support and troubleshooting",
      "Technology advice before purchasing",
      "Office relocation IT coordination",
      "General systems maintenance",
    ],
  },
  {
    id: "managed",
    name: "Managed IT Support",
    summary: "Ongoing IT support for organisations that need dependable day-to-day maintenance without an internal IT team.",
    image: "/assets/services/service-managed-it-support.webp",
    imageWidth: 1152,
    imageHeight: 864,
    imageAlt: "IT professional in an ivory blouse seated with a laptop in conversation with a colleague in a sunlit office",
    recurring: true,
    challenge: "Relying strictly on emergency call-outs leaves small and growing organisations vulnerable to recurring downtime.",
    response: "Work with Scantop either on a pay-as-you-go basis or through a recurring support arrangement with scope agreed in writing.",
    outcomes: [
      "Pay-as-you-go or recurring support",
      "External IT partner for SMEs",
      "Scheduled updates and routine checks",
      "Direct point of contact in Harare",
    ],
  },
  {
    id: "network",
    name: "Networking Solutions",
    summary: "Structured cabling, office Wi-Fi, routers, switches, firewalls and VPN configuration.",
    image: "/assets/services/network.png",
    imageAlt: "Technician configuring an office network cabinet and structured cabling",
    recurring: false,
    challenge: "Patchy Wi-Fi, unlabelled cabling and misconfigured routers slow down teams and create avoidable bottlenecks.",
    response: "We design, cable, configure and troubleshoot wired and wireless office networks using dependable hardware.",
    outcomes: [
      "Structured network cabling",
      "Office Wi-Fi and access point setup",
      "Switch, router and firewall setup",
      "VPN connectivity and fault diagnosis",
    ],
  },
  {
    id: "surveillance",
    name: "CCTV & Surveillance",
    summary: "Camera system design, installation, configuration and remote viewing setup.",
    image: "/assets/services/service-cctv-surveillance.webp",
    imageWidth: 1448,
    imageHeight: 1086,
    imageAlt: "Bullet security camera mounted beside a sunlit commercial office entrance",
    recurring: false,
    challenge: "Unplanned camera installations leave blind spots, unreliable recording or inaccessible remote feeds.",
    response: "Scantop designs, installs and configures CCTV systems with recording storage and remote viewing support.",
    outcomes: [
      "Site layout and camera planning",
      "Professional installation and setup",
      "Remote viewing configuration",
      "Ongoing technical support",
    ],
  },
  {
    id: "backup",
    name: "Data Backup & Recovery",
    summary: "Scheduled backups, NAS appliances, cloud sync and data recovery support.",
    image: "/assets/services/backup.png",
    imageAlt: "Multi-bay NAS backup unit with enterprise hard drives on a technical workbench",
    recurring: false,
    challenge: "Hardware failure, accidental deletion or theft can put critical business records at risk without a tested backup plan.",
    response: "We help configure local NAS and cloud backup workflows for PCs, Macs and servers, plus recovery assistance when data is at risk.",
    outcomes: [
      "Scheduled and automated backups",
      "Synology NAS and cloud backup setup",
      "PC, Mac and server protection",
      "Practical data recovery assistance",
    ],
  },
  {
    id: "repair",
    name: "Computer Repairs & Maintenance",
    summary: "Hardware diagnostics, component replacements, SSD/RAM upgrades and software fixes.",
    image: "/assets/services/service-computer-repairs.webp",
    imageWidth: 1152,
    imageHeight: 864,
    imageAlt: "Open graphite desktop computer chassis on a stone workbench beside a solid-state drive, memory modules, cooling fan and precision tool kit",
    recurring: false,
    challenge: "Slow workstations, failing drives or damaged components disrupt work unnecessarily when they can often be diagnosed and repaired.",
    response: "Bring affected laptops or desktops for diagnostics, component replacement, performance upgrades and software maintenance.",
    outcomes: [
      "Accurate hardware diagnostics",
      "Component repairs and replacement",
      "RAM and SSD performance upgrades",
      "OS and software maintenance",
    ],
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    summary: "Endpoint protection, antivirus licensing and network security configuration.",
    image: "/assets/services/service-cybersecurity.webp",
    imageWidth: 1448,
    imageHeight: 1086,
    imageAlt: "IT technician holding a tablet while inspecting network switches and cabling in a server rack",
    recurring: false,
    challenge: "Unprotected endpoints and outdated software expose business devices and data to avoidable threats.",
    response: "We supply and configure endpoint protection and network security tools, including ESET and Sophos solutions.",
    outcomes: [
      "Endpoint protection deployment",
      "Antivirus and security licensing",
      "Firewall and network security setup",
      "Practical security guidance",
    ],
  },
  {
    id: "licensing",
    name: "Software & Licensing",
    summary: "Genuine Microsoft 365, Windows Server and business security software licensing.",
    image: "/assets/services/licensing.png",
    imageAlt: "Business software licensing and workplace productivity setup",
    recurring: false,
    challenge: "Navigating editions, user counts and renewals across Microsoft and security software often leads to over-buying or compliance gaps.",
    response: "Scantop helps businesses identify the right legitimate licences and assists with supply and setup.",
    outcomes: [
      "Microsoft 365 & Windows Server",
      "Microsoft business software licences",
      "ESET security subscriptions",
      "Guidance on editions and quantities",
    ],
  },
];

export const RELATIONSHIP = [
  {
    title: "Identify what fits",
    body: "Tell us what your team or household needs to accomplish. We recommend suitable hardware or software rather than pushing stock.",
  },
  {
    title: "Supply with clarity",
    body: "You receive a written quotation confirming exact specification, lead time and price before committing.",
  },
  {
    title: "Install and configure",
    body: "Where required, our technical team deploys networks, servers, backups, security tools and workstations.",
  },
  {
    title: "Support over time",
    body: "Call us for once-off repairs and troubleshooting, or discuss recurring managed IT support tailored to your organisation.",
  },
];

export const AUDIENCES = [
  {
    id: "businesses",
    label: "Small & medium businesses",
    body: "Reliable office hardware, networks, backups, security and ongoing IT support — without needing to employ a full internal IT department.",
    action: { label: "Discuss business IT" },
  },
  {
    id: "organisations",
    label: "Larger organisations",
    body: "Procurement quotations for servers, networking, CCTV and software licensing alongside project and technical support capacity.",
    action: { label: "Request an assessment" },
  },
  {
    id: "individuals",
    label: "Individuals & home users",
    body: "Laptops, desktops, upgrades, diagnostics, repairs, peripherals and genuine software with straightforward advice.",
    action: { label: "Browse equipment" },
  },
];

export const PROCESS = [
  {
    title: "Share your requirement",
    body: "Send a quote list, describe a technical issue, or call our Harare showroom directly.",
  },
  {
    title: "Clarify scope and specs",
    body: "If anything is open-ended, we ask practical questions so the recommendation matches your environment.",
  },
  {
    title: "Receive a written quote",
    body: "We confirm product specifications, availability, service scope and costs clearly in writing.",
  },
  {
    title: "Proceed on approval",
    body: "Nothing is ordered or billed automatically — supply or technical work begins only when you approve.",
  },
];

export const BRANDS = [
  "Dell",
  "Lenovo",
  "HP",
  "ASUS",
  "Samsung",
  "Microsoft",
  "APC",
  "Seagate",
  "Toshiba",
  "Ubiquiti",
  "Cudy",
  "Synology",
  "Dahua",
  "ESET",
  "Sophos",
  "iDrive",
  "A-DATA",
];

export const ENQUIRY_INTENTS = {
  quotation: {
    label: "Product quotation",
    title: "Request a product quotation",
    blurb: "Tell us what equipment, software or quantities you need and we will confirm availability and price in writing.",
  },
  service: {
    label: "Technical service",
    title: "Enquire about a technical service",
    blurb: "Describe the installation, network project, CCTV requirement or technical assessment you need.",
  },
  managed: {
    label: "Managed IT support",
    title: "Discuss managed IT support",
    blurb: "Tell us about your team and environment so we can explore an ongoing support arrangement.",
  },
  general: {
    label: "General enquiry",
    title: "Start a conversation with Scantop",
    blurb: "Not sure which product or service fits best? Explain what you are trying to achieve.",
  },
};

export function getCategory(slug) {
  return PRODUCT_CATEGORIES.find((c) => c.slug === slug);
}

export function getService(id) {
  return SERVICES.find((s) => s.id === id);
}

export function searchProductTypes(query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return [];
  const matches = [];
  for (const cat of PRODUCT_CATEGORIES) {
    for (const type of cat.types) {
      if (
        type.name.toLowerCase().includes(q) ||
        type.description.toLowerCase().includes(q) ||
        cat.name.toLowerCase().includes(q)
      ) {
        matches.push({ ...type, categorySlug: cat.slug, categoryName: cat.name });
      }
    }
  }
  return matches;
}
