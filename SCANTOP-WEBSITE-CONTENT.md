# Scantop IT Solutions — Current Website Content & Rebuild Brief

**Captured:** 27 November 2026
**Source:** https://www.scantop.co.zw
**Assets:** `site-assets/` (68 images, ~22 MB) + `site-assets/manifest.json`

This document is a full inventory of what is on the live site today: every page, the copy verbatim, the product/service catalogue, contact details, forms, brand cues, and the assets that were pulled down. It ends with the problems worth fixing in the rebuild.

---

## 1. Snapshot

| Item | Value |
|---|---|
| Business name | Scantop IT Solutions |
| Tagline (home hero) | Your IT Sales and Technical Solutions Trusted Partner! |
| Positioning | Premier Zimbabwean technology firm: IT support services + hardware, software and accessories |
| Location | Shop 23, Belvedere Square, Cnr Princess & Burton Roads, Belvedere, Harare, Zimbabwe |
| Phone | +263 242 740557 (landline) / +263 719 204596 (mobile & WhatsApp) |
| Email | sales@scantop.co.zw |
| Twitter/X | https://twitter.com/Scantop_IT |
| Platform | WordPress + Divi 3.7.1 (Elegant Themes); domain mapped through sitebuilder.co.zw |
| Industry | Computer sales, IT support, networking, security, CCTV |
| Pricing model | Quote-based — no prices published anywhere on the site |

**SEO metadata (homepage)**

- Title: `Scantop IT Solutions | Computer Sales & Support Services`
- Description: `Scantop IT Solutions is a computer sales and service company in Harare, Zimbabwe. Specializing in retail sales of Laptops, Desktops, Printers, Cartridges, Microsoft, Antivirus, Networking, Hard Drives and Technical support`
- Keywords: `computer sales and repairs in Harare Zimbabwe, printers, cartridges, Laptops, hard drives, networking`

Other page titles: `Scantop IT - Services`, `Sales | Scantop IT Solutions`, `Scantop IT - About Us`, `Scantop IT - Contact Us`, `Networking Equipment | Scantop IT Solutions`, `Spares & Accesories | Scantop IT Solutions`, `Toner Cartridges | Scantop IT Solutions`, `Faults Logging | Scantop IT Solutions`.

---

## 2. Brand cues

**Logo**

- `site-assets/logo/New-Logo-2025-CD.png` — 3305 × 844 px, transparent PNG, used in the header.
- `site-assets/logo/favicon-512.png` — 512 × 512 app icon / favicon.

Colours sampled from the logo (quantised): near-black `#303030` / `#000000`, white `#FFFFFF`, red ≈ `#FF3030`, bright green ≈ `#40FF10`, orange ≈ `#FF9050`. So the mark is a dark wordmark with red/green/orange accents — the site itself barely uses those accents.

**Palette currently used by the site CSS**

| Role | Value |
|---|---|
| Body text | `#666666` |
| Page background | `#FFFFFF` |
| Header background | `#FFFFFF`, nav links `#000000` (600 weight) |
| Primary button | `#585F62` background, white text |
| Footer background | `#000000` |
| Headings on dark sections | `#FFFFFF`, ~46 px, 700 weight |

**Typography:** Open Sans throughout (Arial fallback). Body 14 px / 500, nav 14 px / 600, section headings 46 px / 700.

**Tone:** plain, professional, SME-focused. Lots of capitalised CTA labels ("Request for a Quotation!", "VIEW ALL OUR SERVICES"). Several typos are live (see §10).

---

## 3. Site map and navigation

Header nav (appears twice in the DOM — desktop + mobile menu):

| Label | URL | State |
|---|---|---|
| Home | `/` | Live |
| Services | `/?page_id=220` | Live |
| Sales | `/?page_id=1086` | Live — this is the product catalogue page |
| About Us | `/?page_id=229` | Live |
| Contact Us | `/?page_id=231` | Live |
| Faults Logging | `/?page_id=1300` | Live but **not in the nav** (linked from the support/schedule area) |
| Networking Equipment | `/?page_id=670` | Orphan page, effectively empty (one product image, no text) |
| Spares & Accesories | `/?page_id=664` | Orphan page, one paragraph + image |
| Toner Cartridges | `/?page_id=661` | Orphan page, one paragraph + image |
| Product Catalogue | `/desktop-and-laptops` | **Broken** — returns the homepage layout |
| Services (legacy) | `/services-2-2` | **Broken** — returns the homepage layout |
| Request a Quotation | `/contact-us-2` | **Broken** — returns the homepage layout (no form) |

`/desktop-and-laptops/`, `/services-2-2/` and `/contact-us-2/` all resolve with HTTP 200 but render the home page content (identical headings, no contact form). Every "Request for a Quotation!" button on the site points at `/contact-us-2`, so the main conversion path currently goes nowhere.

Sitemap (`/sitemap.xml`) lists 10 URLs: the 9 pages above plus one layout taxonomy URL.

---

## 4. Home page (`/`)

### 4.1 Hero carousel — 8 slides

1. **Robust IT Sales** — "Robust IT Solutions & IT Sales in Networking Equipment, Servers, Desktops, Software, Laptops & Accessories, Printers & Consumables." → CTA **View Product Catalogue** (→ broken catalogue page)
2. **Microsoft Licensing** — "Contact us for all your Genuine and Legitimate Retail Microsoft Licenses" → **Request for a Quotation!**
3. **Network Solutions** — "We can design, install and support your structured cabling systems." → **Request a Quotation!**
4. **ESET Security** — "We proudly offer ESET's award-winning cybersecurity— trusted by over 110 million users worldwide." → **Request for a Quotation**
5. **Cloud Backup** — "Automatically or schedule backup of the entire computer or specific folders to a secure & encrypted iDrive cloud storage." → **Request for a Quotation!**
6. **Synology NAS** — "Synology offers high-performance network storage – scalable solutions with remote access, backup automation, and seamless file sharing" → **Request for a Quotation!**
7. **Storage Drives** — "We supply enterprise HDDs, SSDs, SAS drives, and NAS solutions—ranging from personal computing setups to full-scale Rack and Tower Servers." → **Request for a Quotation!**
8. **CCTV Installations** — "From design and installation to setup and support—ensuring clear surveillance and remote access for homes, businesses, and institutions." → **Request for a Quotation!**

Carousel image assets: `image_2020_12_04T13_44_48_784Z.png`, `Microsoft.png`, `Modern-Network-Switch-with-Blue-Ethernet-Cable.png`, `ESET-Endpoint-Security-Shield-and-Box.png`, `idrive-express_bg.png`, `heading.png`, `Enterprise-Server-Storage-Drives.png`, `Dahua-surveillance.png`.

### 4.2 Intro block

> **Your IT Sales and Technical Solutions Trusted Partner!**
>
> Scantop IT Solutions is a premier Zimbabwean technology firm, recognized for delivering reliable IT support services and supplying high-quality hardware, software, and accessories. With a commitment to excellence and innovation, we empower businesses through tailored solutions that meet today's digital demands.
>
> → **View All our Services**

Image: `20221012_155127.jpg` (shop/team photo).

### 4.3 Products (4 cards)

| Card | Copy | Image |
|---|---|---|
| IT Sales | Servers, Desktops, Laptops, Networking Equipment & Computer Accesories | `c20_black_non-touch.jpg` |
| ESET Security | Protecting what matters most in your digital world —with smart, scalable, and secure solutions. | `eset-2.jpg` |
| CCTV Installations | We install high‑quality cameras, offer remote viewing setup, and provide reliable support to keep your property protected. | `Dahua-surveillance.png` |
| Microsoft Licensing | Need Microsoft software? We've got you covered. We provide competitive quotes for all genuine Microsoft products | `microsofts-logo-gets-a-makeover.jpg` |

### 4.4 Services (4 cards)

| Card | Copy | Image |
|---|---|---|
| Onsite IT Support | Technical expertise to build, secure, and sustain your entire IT infrastructure. | `cyber-security-13-3.png` |
| Office Networking | From cabling an entire office to troubleshooting all networking related issues we can help. | `cyber-security-08-1.png` |
| Nework Security *(sic)* | Secure your network with intelligent, enterprise-class firewalls that inspect every packet and defend every endpoint.. | `cyber-security-14.png` |
| Repair Centre | We also specialize in computer diagnostics, software installations, and hardware repairs, upgrades, and replacements | `laptop.jpg` |

### 4.5 End-to-End IT Support band

> **End-to-End IT Support**
>
> At Scantop IT Solutions, our services are designed to meet all your IT support needs—from individual workstations to enterprise-grade servers, and every essential device across your network. We ensure your entire infrastructure operates efficiently, securely, and without interruption.
>
> → **View All our Services**

### 4.6 Cloud backup band

> **Avoid Losing your Data!**
> **Online Cloud Backup for your PCs, Macs & Mobile devices**
>
> Automatically or schedule backup of the entire computer or specific folders to a secure & encrypted cloud storage. Manage Data Backups of Remote computers.
>
> → **Request for a Quotation!** (external: `https://www.idrive.com/p=scantop`)

Images: `idrive-express_bg.png`, `idrive-72890_25-1.png`.

### 4.7 ESET band

> **Protect your digital World**
> **Trusted Protection for Every User—Powered by ESET**
>
> As an authorized ESET partner in Zimbabwe, Scantop IT Solutions proudly offers genuine licensing, expert support, and tailored cybersecurity solutions to meet your unique needs.
>
> → **Request a Quotation!**

Images: `eset-transparent.png`, ESET partner badges.

### 4.8 SOPHOS MTR band

> **Secure your Digital World**
> **SOPHOS Managed Threat Response (MTR)**
>
> Experience 24/7 threat hunting, detection, and response—delivered as a fully managed service. With SOPHOS MTR, Scantop IT Solutions empowers your organization with expert-led cybersecurity, proactive defense, and rapid incident containment—so you stay protected around the clock.
>
> → **Request a Quotation!**

Images: `2.png`, `sophos-global-partner-program-authorized.png`.

### 4.9 Virtual IT department band

> **Your Virtual IT Department—Affordable, Scalable, Reliable**
>
> Scantop IT Solutions serves as the trusted virtual IT department for businesses across Zimbabwe. We offer cost-effective support services tailored to fit every budget and business need—whether through flexible pay-as-you-go options or structured support and maintenance contracts. Our goal is to deliver dependable, scalable IT solutions that empower your organization without the overhead.

Two cards:

- **Pay as you Go** — "We can take care of your IT support services so you focus on running your business. Offering competitive prices on a pay as you go basis." (`cyber-security-illustrated-icons-06.png`)
- **Managed IT Services** — "We also provide full range of services tailormade to keep your business running, helping you to avoid unproductive and costly downtime." (`cyber-security-10.png`)

### 4.10 Footer

Three link lists:

- **Product Range:** Laptops & Desktops · Printers & Projectors · Routers & Access Points · UPS & Surge Protectors · Printer Toner Cartridges
- **Technical Support:** Systems Support · IT consulting and advise *(sic)* · I.T Recommendations · I.T Support Contracts · Office Relocation
- **IT Solutions:** Antivirus · Cloud Backup · Endpoint Solutions · Device Protection · Network Security

Search box, repeated nav, social icon (Twitter only), credit line "Designed by Scantop IT Solutions".

---

## 5. Services page (`/?page_id=220`)

> **Smart IT Support for Growing Businesses**
>
> For many small to medium-sized enterprises, hiring full-time IT staff isn't practical—high salaries and limited workload often make it unsustainable. That's where Scantop IT Solutions steps in. We act as the virtual IT department for numerous companies across Zimbabwe, delivering affordable, scalable support services tailored to each business's unique needs.
>
> Whether you prefer pay-as-you-go flexibility or structured support and maintenance contracts, we ensure your systems stay secure, efficient, and professionally managed—without the overhead.

**What We Offer** (6 items)

| Service | Copy | Image |
|---|---|---|
| Onsite IT Support | With a vast experience in software and hardware, we are more than able to assist you with regards to software and hardware issues. | `rk.jpg` (engineer at work) |
| Networking Solutions | From cabling an entire office, or setting up a wireless network to troubleshooting all networking related issues we can help. | `cyber-security-09-1.png` |
| CCTV Installations | We provide reliable, high-quality CCTV installation services tailored to secure homes, businesses, and institutions across Zimbabwe. | `cyber-security-icon-36.png` |
| File Backup Solution | We provide a comprehensive solution to backup your data and synchronize PCs, Macs, Servers, Notebooks & online storage space utilizing Standard Copying, Exact Mirror, and SmartTracking | `cyber-security-11-1.png` |
| Computer Repair Centre | Your One Stop for all Laptop Diagnostics, Hardware & Software repairs, upgrades and replacements | `cyber-security-icon-12.png` |
| Network Security | We provide enterprise-class network security solutions with stateful inspection firewall, VPN and IPS, offering the Human Layer 8 identity-based control | `cyber-security-icon-28.png` |

Then:

> We can come to your premise for Onsite technical services. Our assessment quotations are free of charge if you are within Harare.
>
> **Schedule**

Two closing cards:

- **Pay as you GO!** — "Call us today or schedule an appointment online by clicking the SCHEDULE button below. Our charges are very competitive."
- **Managed IT Services** — "For ongoing IT support services you can opt for a much affordable option and pay a fixed monthly IT support services fee."

---

## 6. Sales / catalogue page (`/?page_id=1086`)

Top strip: "Shop 23, Belvedere Square, DIVARIS Shops, Belvedere • Open Weekdays 8am-5pm" · "(263) 719 204 596".

### 6.1 ESET CyberSecurity Solutions block

> **ESET CyberSecurity Solutions**
> **LIGHTER ON SYSTEM**
> → **Explore Business Solutions** / **REQUEST A QUOTE**
>
> Antivirus | Internet & Smart Security | Mobile & Parental Security
> ENTERPRISE | Endpoint Antivirus | Endpoint | Sever Security *(sic)*

### 6.2 New Arrivals

| Item | Copy | Image |
|---|---|---|
| 10Kva UPS | "UP TO 10Kva UPS — available in APC from 650VA" → REQUEST A QUOTE | (banner/bg) |
| Dell 24 Monitor: P2417H | "brings greater productivity to the workplace with added user comfort and convenience." → Product Catalogue | (bg) |
| Samsung 27 inch Borderless Full HD Monitor | "Full HD 1080p 75Hz Borderless Monitor With HDMI, VGA" | `LD0006028466_0006028636.jpg` |
| ASUS VA27EHF Eye Care Monitor – 27 inch | "27-inch, IPS, Full HD, Frameless, 100Hz, Adaptive-Sync, 1ms MPRT, HDMI, Low Blue Light, Flicker Free, Wall Mountable" | `71G4oiAPpxL.jpg` |
| Lenovo ThinkSystem ST50v2 Xeon 4 Core Tower Server | "Xeon E-2324G 4 Core 3.1GHz CPU; 16GB DDR4 3200MHz ECC Memory; 2 x 960GB Enterprise SSD; GBe LAN" | `Lenovo-ThinkSystem-ST50-v2.jpg` |
| Lenovo ThinkSystem ST250v2 Xeon 8 Core Tower Server | "Xeon E-2378 8 Core 2.6GHz CPU; 32GB DDR4 3200MHz ECC Memory; RAID 5350-8i; Dual GBe LAN" | `LN16617380.jpg` |
| Ubiquiti Unifi wifi 7 Pro Tri-band AP \| U7-Pro | "1x 2.5Gbps Ethernet port as well as 6 GHz support for interference-free WiFi in demanding environments." | `uap-ac-pro-.jpg` |
| Cudy WR3000 AX3000 Gigabit Wi-Fi 6 | "WiFi 6 router featuring 4x Gigabit Ethernet ports and an aggregate data rate of up to 3000Mbps" | `CD-WR3000_b-600x600-1.png` |
| Cudy Gigabit Multi-WAN VPN Router \| R700 | "Supports PPTP/ L2TP/ WireGuard/ OpenVPN/ IPsec protocols. The dashboard allows you to assign all or specific clients to use the VPN." | `CDY.jpg` |
| Cudy AC1200 Wi-Fi Mesh Kit 3 Pack | "AC1200 Mesh Wi-Fi Solution — 867Mbps on 5GHz and 300Mbps on 2.4GHz — Seamless Roaming, Whole Home Coverage" | `M1200-3PACK_wr_01a.jpg` |
| SEAGATE BARRACUDA | 1TB SATA LAPTOP | `laptop-1tb.jpg` |
| SEAGATE BARRACUDA | 2TB SATA DESKTOP | `Desktop-2TB.jpg` |
| SEAGATE EXOS | 12TB Enterprise SATA LFF 3.5″ HDD | `EXS.jpg` |
| SEAGATE SKYHAWK | 8TB Surveillance Hard Drive | `IRON.jpg` |
| MS Office 365 | Home & Business Subscriptions | `365.jpg` |
| ESET Internet Security | Home & Business Subscriptions | `eset.jpg` |
| Device Protection | Absolute Home & Office License Subscriptions | `absolute-hm.jpg` |
| Windows Server | 2019 Editions | `win-server.jpg` |
| APC Surge | Surge Protectors | `apc.jpg` |
| TOSHIBA | up to 10TB External Hard Drives | `external-hdd-toshiba-canvio-500gb-usb-30.jpg` |
| RAM Memory | Up to 32GB Laptop, Desktop & Server RAM | `a-data_DRAM_DDR3_4GB.jpg` |
| Generic Toners | 36A, 78A, 83A, 85A, 05A, CRG737 | `AFRI.jpg` |

Also on the page: `csm_protection-plans-essp.png` (ESET protection plans banner) and `laptop.jpg` (repair image).

### 6.3 Microsoft licensing band

> Genuine Microsoft licenses – Available in both single-user and volume license options
> We provide competitive quotes for all Microsoft software

### 6.4 Available Products (category list, 26 items)

Laptop Chargers · Surge Protectors · Keyboards & Mouse · Computer Cables · Flash Drives · Memory Cards · Laptops · Tower Desktops · All In One Desktops · Monitors · Servers · Printers · Laptop Hard Drives · Desktop Hard Drives · Server Hard Drives · Surveillance Drives · External Hard Drives · SSD & MC Hard Drives · Toner Cartridges · Ink Cartridges · Network Routers · Network Switches · Network Cables · Accessories

### 6.5 Contact strip (bottom of sales page)

- **Call:** (263) 719-204596
- **Address:** Shop 23 Ground Floor, Cnr Princess & Burton Roads, Belvedere Square, Divaris Shops, Belvedere
- **Email:** sales@scantop.co.zw
- **Twitter**

Fine print: "Offers valid while Stock last, please contact us for stock availability. Free Delivery within Harare"

---

## 7. About Us (`/?page_id=229`)

> **Who we Are!**
>
> Scantop IT Solutions is a trusted provider of IT sales and support services in Zimbabwe, known for delivering comprehensive, reliable, and affordable solutions tailored to diverse business needs. Over the years, we've partnered with clients both locally and internationally—helping them formulate and implement viable, scalable IT strategies that drive operational success.
>
> Whether you're a startup or an established enterprise, we work closely with you to design systems that keep your business running smoothly. With Scantop, you receive the same level of expertise and responsiveness as having a full-time, on-site IT team—without the overhead.
>
> **Our Clients**
>
> With extensive experience in the IT industry, Scantop IT Solutions has served a wide range of clients—from medium-sized enterprises and small businesses to individual home users. Backed by traceable references and a reputation for excellence, we guarantee professional, reliable service tailored to your unique needs.

Images: `IMG_20250224_123307.jpg` (team photo, 3120 × 4208), `cloud-edt.jpg`.

No team names, no client logos (the client-logo row was not present in the rendered page).

---

## 8. Contact Us (`/?page_id=231`)

> **Get In Touch with Us**
>
> **HARARE**
> Shop 23 Belvedere Square
> Cnr Princess & Burton Roads
> Belvedere Shopping Centre
> Harare
>
> **Phone Number** 263 242 740557
> **MOBILE / WHATSAPP NUMBER** 263 719 204596
> **EMAIL ADDRESS** sales@scantop.co.zw

Images: `Network.jpg` (1536 × 2048), `20200309_102655.jpg` (shop front, 4128 × 3096), `map.jpg` (static map, 716 × 474).

**There is no contact form on this page** — only the site search form. No WhatsApp deep link, no click-to-call, no embedded Google Map (just the static `map.jpg`).

---

## 9. Faults Logging (`/?page_id=1300`)

> **Enter Fault Details Below:**

Form fields (Divi contact form):

| Field | Name |
|---|---|
| Company | `et_pb_contact_company_1` |
| User Name | `et_pb_contact_user_name_1` |
| Date (dd/mm/yy) | `et_pb_contact_date_1` |
| Contact Number | `et_pb_contact_contact_number_1` |
| General Problem Discription *(sic)* | textarea `et_pb_contact_general_problem_discription_1` |

Plus an email signup module wired to **Mailchimp account `elegantthemestest`** (Divi's demo account) — that signup is effectively broken.

Sidebar/footer content on this page:

> **Working Hours**
> Monday: 8am – 16.30pm · Tuesday: 8am – 16.30pm · Wednesday: 8am – 16.30pm · Thursday: 8am – 16.30pm · Friday: 8am – 16.30pm · S & S: Closed
>
> **Contact** 263 719 204596 · sales@scantop.co.zw
> **ONSITE Address** Shop 13 Belvedere Square, Cnr Princess & Burton Roads Belvedere Divaris Shops
> Facebook · Twitter · Youtube · Instagram (icons; only Twitter has a link)

Note the address here says **Shop 13**, everywhere else says **Shop 23**. Image: `SCAN-WEB.jpg`.

---

## 10. Orphan category pages

**Networking Equipment** (`/?page_id=670`) — page renders no heading or body copy, just a router product image (`300Mbps-Router.jpeg`). Looks like an unfinished product template.

**Spares & Accesories** (`/?page_id=664`)

> **Spares & Accesories**
> Contact or visit us for all your laptop and desktop accesories

Image: `laptop.jpg`.

**Toner Cartridges** (`/?page_id=661`)

> **Toner Cartridges**
> We understand the high cost of consumables that most companies are facing henceforth we have introduced into the market what we term our budget toners. Save up to 60% on your cartridge costs

Image: `TH-CE285A-5.jpg` (HP CE285A compatible toner).

---

## 11. Partners / brands referenced

- **Microsoft** — licensing (single-user + volume), Office 365, Windows Server 2019
- **ESET** — authorised partner in Zimbabwe; Antivirus, Internet & Smart Security, Mobile & Parental, Endpoint, Server Security
- **Sophos** — Managed Threat Response (MTR), authorised partner badge
- **iDrive** — cloud backup, affiliate link `idrive.com/p=scantop`
- **Synology** — NAS
- **Dahua** — CCTV
- **APC** — UPS (650VA–10kVA) and surge protection
- **Absolute** — device protection / Home & Office licences
- **Seagate** — Barracuda, Exos, Skyhawk drives
- **Toshiba** — external HDDs up to 10TB
- **Lenovo** — ThinkSystem tower servers
- **Dell** — P2417H monitor
- **Samsung / ASUS** — monitors
- **Ubiquiti** — UniFi U7-Pro access point
- **Cudy** — routers and mesh Wi-Fi
- **A-DATA** — RAM
- **ABB** — badge present in the asset set (`abb.png`), not referenced in copy
- **HP** — toner part numbers (36A, 78A, 83A, 85A, 05A, CRG737)

---

## 12. Contact & operating details (consolidated)

| Detail | Value(s) on site |
|---|---|
| Physical shop | Shop 23, Ground Floor, Belvedere Square, Cnr Princess & Burton Roads, Divaris Shops, Belvedere, Harare — *one page says Shop 13* |
| Landline | +263 242 740557 |
| Mobile / WhatsApp | +263 719 204596 (also written 719-204596, 719 204 596) |
| Email | sales@scantop.co.zw |
| Hours | Mon–Fri 08:00–16:30 (faults page), "Open Weekdays 8am–5pm" (sales banner); weekends closed |
| Delivery | Free delivery within Harare |
| Quotes | Free assessment quotations within Harare |
| Social | Twitter/X only linked (`@Scantop_IT`); Facebook, YouTube, Instagram icons shown without links |

---

## 13. Asset inventory

All files live under `site-assets/`. `manifest.json` carries source URL, dimensions, byte size, alt text and which page(s) each image appeared on, so you can trace anything back.

- `logo/` — header logo + favicon/app icon
- `products/` — product photography from the sales catalogue and category pages
- `partners/` — vendor/partner logos and badges (Microsoft, ESET, Sophos, iDrive, Dahua, ABB, Absolute)
- `site/` — section illustrations, hero/slide imagery, team and shop photos, map, icons

### Logo & icons (2)

| File | Dimensions | Size | Used on |
|---|---|---|---|
| `logo/favicon-512.png` | 512 × 512 | 9 KB | home |
| `logo/New-Logo-2025-CD.png` | 3305 × 844 | 109 KB | home, services, sales, about, contact, networking, spares, toner, faults, homepage duplicate |

### Products (24)

| File | Dimensions | Size | Used on |
|---|---|---|---|
| `products/300Mbps-Router.jpeg` | 832 × 691 | 74 KB | networking |
| `products/365.jpg` | 572 × 572 | 52 KB | sales |
| `products/71G4oiAPpxL.jpg` | 2500 × 2500 | 165 KB | sales |
| `products/a-data_DRAM_DDR3_4GB.jpg` | 1276 × 1181 | 397 KB | sales |
| `products/absolute-hm.jpg` | 550 × 550 | 32 KB | sales |
| `products/AFRI.jpg` | 730 × 730 | 50 KB | sales |
| `products/apc.jpg` | 500 × 500 | 69 KB | sales |
| `products/CD-WR3000_b-600x600-1.png` | 600 × 600 | 126 KB | sales |
| `products/CDY.jpg` | 1000 × 1000 | 58 KB | sales |
| `products/csm_protection-plans-essp.png` | 600 × 412 | 121 KB | sales |
| `products/Desktop-2TB.jpg` | 1500 × 1500 | 243 KB | sales |
| `products/eset.jpg` | 2000 × 2000 | 509 KB | sales |
| `products/EXS.jpg` | 250 × 250 | 5 KB | sales |
| `products/external-hdd-toshiba-canvio-500gb-usb-30.jpg` | 458 × 458 | 25 KB | sales |
| `products/IRON.jpg` | 825 × 825 | 110 KB | sales |
| `products/laptop-1tb.jpg` | 355 × 355 | 23 KB | sales |
| `products/laptop.jpg` | 2440 × 2731 | 433 KB | home, spares, homepage duplicate |
| `products/LD0006028466_0006028636.jpg` | 1600 × 1600 | 202 KB | sales |
| `products/Lenovo-ThinkSystem-ST50-v2.jpg` | 300 × 300 | 8 KB | sales |
| `products/LN16617380.jpg` | 250 × 250 | 20 KB | sales |
| `products/M1200-3PACK_wr_01a.jpg` | 800 × 800 | 21 KB | sales |
| `products/TH-CE285A-5.jpg` | 500 × 500 | 75 KB | toner |
| `products/uap-ac-pro-.jpg` | 700 × 700 | 8 KB | sales |
| `products/win-server.jpg` | 600 × 600 | 30 KB | sales |

### Partner / vendor marks (12)

| File | Dimensions | Size | Used on |
|---|---|---|---|
| `partners/abb.png` | 1280 × 175 | 17 KB | home, homepage duplicate |
| `partners/Dahua-surveillance.png` | 709 × 309 | 149 KB | home, homepage duplicate |
| `partners/eset-2.jpg` | 240 × 105 | 12 KB | home, homepage duplicate |
| `partners/ESET-Authorized-Partner-logo-JPG-1.jpg` | 2400 × 544 | 136 KB | home, homepage duplicate |
| `partners/ESET-Endpoint-Security-Shield-and-Box.png` | 1536 × 1024 | 1685 KB | home, homepage duplicate |
| `partners/eset-transparent.png` | 518 × 552 | 156 KB | home, homepage duplicate |
| `partners/idrive-72890_25-1.png` | 728 × 90 | 52 KB | home, homepage duplicate |
| `partners/idrive-express_bg.png` | 430 × 230 | 84 KB | home, homepage duplicate |
| `partners/Microsoft.png` | 666 × 375 | 153 KB | home, homepage duplicate |
| `partners/microsofts-logo-gets-a-makeover.jpg` | 1200 × 900 | 25 KB | home, homepage duplicate |
| `partners/reseller-badge-print-Copy-2.png` | 168 × 168 | 13 KB | home, homepage duplicate |
| `partners/sophos-global-partner-program-authorized.png` | 215 × 100 | 6 KB | home, homepage duplicate |

### Page imagery & photos (30)

| File | Dimensions | Size | Used on |
|---|---|---|---|
| `site/2.png` | 1104 × 736 | 110 KB | home, homepage duplicate |
| `site/20200309_102655.jpg` | 4128 × 3096 | 3179 KB | contact |
| `site/20221012_155127.jpg` | 1908 × 2930 | 616 KB | home, homepage duplicate |
| `site/c20_black_non-touch.jpg` | 970 × 1000 | 426 KB | home, homepage duplicate |
| `site/cloud-edt.jpg` | 2365 × 1774 | 349 KB | about |
| `site/coding-dots.png` | 607 × 806 | 15 KB | home, homepage duplicate |
| `site/coding-isometric-03.png` | 800 × 542 | 17 KB | services |
| `site/coding-isometric-12.png` | 800 × 700 | 19 KB | services |
| `site/cyber-security-08-1.png` | 1000 × 1000 | 107 KB | home, homepage duplicate |
| `site/cyber-security-09-1.png` | 1000 × 1000 | 80 KB | services |
| `site/cyber-security-10.png` | 1000 × 1000 | 69 KB | home, homepage duplicate |
| `site/cyber-security-11-1.png` | 1000 × 1000 | 74 KB | services |
| `site/cyber-security-13-3.png` | 1000 × 1089 | 215 KB | home, homepage duplicate |
| `site/cyber-security-14.png` | 1000 × 1000 | 125 KB | home, homepage duplicate |
| `site/cyber-security-icon-12.png` | 100 × 100 | 3 KB | services |
| `site/cyber-security-icon-18.png` | 100 × 100 | 5 KB | services |
| `site/cyber-security-icon-28.png` | 100 × 100 | 2 KB | services |
| `site/cyber-security-icon-36.png` | 100 × 100 | 4 KB | services |
| `site/cyber-security-illustrated-icons-06.png` | 100 × 101 | 5 KB | home, homepage duplicate |
| `site/download-5-1.png` | 225 × 83 | 14 KB | home, homepage duplicate |
| `site/Enterprise-Server-Storage-Drives.png` | 1774 × 887 | 2053 KB | home, homepage duplicate |
| `site/heading.png` | 1030 × 210 | 241 KB | home, homepage duplicate |
| `site/image_2020_12_04T13_44_48_784Z.png` | 1024 × 683 | 637 KB | home, homepage duplicate |
| `site/IMG_20250224_123307.jpg` | 3120 × 4208 | 4239 KB | about |
| `site/map.jpg` | 716 × 474 | 60 KB | contact |
| `site/Modern-Network-Switch-with-Blue-Ethernet-Cable.png` | 1774 × 887 | 1110 KB | home, homepage duplicate |
| `site/network-cables.png` | 500 × 500 | 210 KB | home, homepage duplicate |
| `site/Network.jpg` | 1536 × 2048 | 548 KB | contact |
| `site/rk.jpg` | 3096 × 4128 | 2069 KB | services |
| `site/SCAN-WEB.jpg` | 766 × 285 | 31 KB | faults |

Total: 68 images, 21.6 MB.
---

## 14. What is broken or worth fixing in the rebuild

**Functionality**

1. Every "Request for a Quotation!" button goes to `/contact-us-2`, which renders the homepage — no form, no confirmation. This is the site's main CTA.
2. "View Product Catalogue" points to `/desktop-and-laptops`, also a homepage duplicate. There is no catalogue landing page.
3. `/services-2-2` is a third homepage duplicate; old links are still live.
4. No contact/quote form anywhere. Only the Divi "Faults Logging" form works as a real form.
5. The newsletter module posts to Mailchimp demo account `elegantthemestest`.
6. Footer social icons have no links except Twitter; no Facebook page, Instagram or YouTube URL is published.
7. No prices, stock status, product detail pages, cart or enquiry-per-product. Everything is "contact us".
8. No WhatsApp click-to-chat even though a WhatsApp number is advertised.
9. No Google Map embed, only a low-res static `map.jpg`.
10. Networking Equipment page is empty scaffolding; category pages (spares, toner) are one paragraph each and orphaned from the nav.

**Content**

- Typos live in production: "Nework Security", "Spares & Accesories", "General Problem Discription", "Sever Security", "IT consulting and advise".
- Address conflict: Shop 23 vs Shop 13; hours conflict: 16:30 vs 17:00 close.
- Phone numbers formatted four different ways.
- Home page has no `<h1>`; contact page has no `<h1>`.
- Product copy is mixed-capitalisation ("UP TO 10Kva", "SEAGATE BARRACUDA 1TB SATA LAPTOP"), and several items are just brand + capacity with no model number.
- No company history, team, certifications, case studies or testimonials beyond "traceable references".
- Image alt text is empty on almost every product image (bad for SEO and accessibility).

**Performance / technical**

- Very heavy media: 4.2 MB and 3.2 MB phone photos, multiple 1–2 MB PNGs, 22 MB of imagery in total.
- WordPress running Divi 3.7.1 — a 2018-era theme version — with inline theme CSS, jQuery and several plugins (events-and-bookings, gg-monarch sidebar, domain mapping).
- Three duplicate homepage URLs create duplicate-content SEO issues.
- No blog/news section, so no fresh content for SEO.

---

## 15. Suggested structure for the new build

A five-page core plus product catalogue and support:

1. **Home** — hero (IT sales + support), trust strip (Microsoft / ESET / Sophos / iDrive / Synology / Dahua partner badges), 4 product cards, 4 service cards, cloud backup + security bands, virtual IT department CTA.
2. **Services** — Onsite IT Support, Office Networking, Network Security, CCTV, Backup & Recovery, Repair Centre, plus Pay-as-you-go vs Managed IT contracts. Keep the free-quote-in-Harare promise.
3. **Shop / Products** — category landing (Laptops & Desktops, Servers, Monitors, Networking, Storage, Printers & Consumables, Software & Licensing, Power/UPS, Accessories) with product cards, "request a quote" per item, and a real product detail template (specs, brand, availability).
4. **About** — the existing copy, plus team, partners, and client proof.
5. **Support** — fault logging form (company, contact, device, description, preferred date), hours, escalation contacts, remote-support link.
6. **Contact** — address + embedded map, click-to-call, WhatsApp button, email, hours, and a proper quote-request form (name, company, email, phone, product/service, message).

Keep: the quote-led model, the Harare delivery/assessment promises, partner badges, the "virtual IT department" positioning, and the plain-spoken service copy. Fix: CTA destinations, the address/hours/phone inconsistencies, the typos, and the missing form.

---

*Everything above was read from the rendered live site on 27 Nov 2026; copy is reproduced verbatim, including the site's own spelling.*
