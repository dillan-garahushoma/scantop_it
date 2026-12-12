# Scantop IT Solutions redevelopment report

Prepared on 12 December 2026. This report records the implementation and reasoning for creative redevelopment Phases 01–03 in the active repository-root application.

## Purpose and business direction

Scantop supplies IT equipment and provides technical services for individuals and organisations. The website presents both commercial journeys prominently and connects them through the workplace experience. The direction follows the supplied concept, **Precision engineering meets premium technology retail**, and the workspace rules on measured typography, restrained colour and clear commercial pathways.

The product requirements document supplies business facts. The phase briefs establish the implementation scope. Earlier strategy assumptions about prioritising particular services were superseded by the confirmed equal importance of equipment supply and technical services.

## Phase 01 — Opening experience and foundation

The hero uses “Technology. Put to work.” with the supplied supporting message. The lighter hardware composition was selected because its warm lighting, open space at the left and red cable support the intended palette and text placement. It fills the composition with a measured two-line headline and direct product and service actions.

The palette combines warm ivory, stone and graphite with signal red. Small white-on-red action labels use the darker red #C4241D for readable contrast. Manrope is self-hosted with its font licence to reduce external font requests and keep the typography consistent.

Navigation retains access to products, services, support, contact, quotation requests and the quote list. Desktop menus use click disclosures. Mobile navigation and the quotation drawer use the installed Radix dialog primitive for modal semantics, focus containment, Escape dismissal and focus restoration. The opening loading curtain was removed so visitors can interact immediately. A short hardware entrance and directional link feedback establish the motion language, with reduced-motion support.

## Phase 02 — Equipment discovery and technical expertise

Homepage product discovery combines the nine supplied category thumbnails with a larger selected equipment composition. Selection updates the image, description, product types and category destination together. Previous/next controls, keyboard navigation and touch interaction provide several ways to browse. The thumbnail rail keeps the selected category visible during selection and viewport resizing.

The catalogue supports prepared buyers through search and a direct quotation path. Desktop category navigation stays visible beside the results. Smaller screens use a labelled native selector. Search combines with category filtering, writes submitted queries into the URL and restores the search field during browser navigation. Empty results offer reset and sourcing actions.

Category pages place one prominent category image beside a description and then present practical product-type lists. Requirements guidance helps customers specify quantities, compatibility, preferences and timing. Related service links connect procurement to technical help.

Adding equipment provides immediate button feedback and a notification with a quote-review action. Quantity, notes, removal and reload persistence use the existing quote context and storage format. Critical drawer adjustment, removal and close controls have 44px touch targets.

The homepage service explorer uses customer problems to select a coordinated service image, summary and enquiry path. Mobile disclosures place the selected response beneath its question. The services page distinguishes on-demand assistance from ongoing managed support, then presents all eight capabilities through an index and anchored editorial sections. Preparation guidance helps customers describe their environment. Managed-support enquiries carry the managed intent and corresponding service identifier.

## Phase 03 — Connected workplace

The supplied isometric office illustration became an explorable environment after the technical service section. Seven visible locations connect business requirements to actual catalogue categories, service anchors and enquiry destinations.

| Location | Capability | Reason for the connection |
| --- | --- | --- |
| Reception desk | Workstations | Connect computing equipment to software, configuration and support |
| Ceiling access point | Connectivity | Explain the relationship between Wi-Fi, wired equipment and network setup |
| Rack storage unit | Storage and backup | Connect shared files to storage supply and recovery planning |
| Rack backup power unit | Power protection | Explain equipment sizing and temporary power for critical systems |
| Shared printer station | Printing | Connect printing equipment, consumables and network configuration |
| Entrance camera | Surveillance | Connect camera coverage, recording and installation |
| Meeting room | Ongoing IT support | Introduce maintenance and assistance as a team grows |

One active selection synchronizes the marker, index and contextual information. Desktop and tablet visitors can select locations directly or use the numbered capability index. Mobile visitors use a native selector and previous/next controls, with the active location emphasized above the information panel.

The implementation separates capability definitions, normalized coordinates, selection state, map presentation and contextual destinations. Coordinates are fractions of the full 1672 × 941 image, so they scale with the illustration. The image remains uncropped. Keyboard arrow keys, Home/End, native button activation, visible focus states and status announcements support accessible exploration.

The mobile locator number is offset from the equipment to keep the selected object visible. The original illustration is retained, while 960px and 1672px WebP derivatives reduce the delivered files to approximately 51 KB and 147 KB. A conceptual-workplace caption communicates the illustration's role.

## Engineering and maintenance

The website uses the existing Vite, React, TanStack Router, Tailwind, Radix and Sonner dependencies. These phases added no application dependencies. Routes, catalogue data, service identifiers and quote-storage conventions continue to provide the commercial foundation. Assets are served from the repository's public directory.

| Area | Main implementation files |
| --- | --- |
| Hero and navigation | `src/components/home/Hero.jsx`, `src/components/site/SiteHeader.jsx` |
| Visual foundation | `src/index.css`, `index.html`, `public/assets/fonts/` |
| Product discovery | `src/components/home/CategoryGrid.jsx` |
| Catalogue and category pages | `src/routes/_site/products.index.jsx`, `src/routes/_site/products.$categorySlug.jsx`, `src/components/products/` |
| Service exploration | `src/components/home/ServicesGrid.jsx`, `src/routes/_site/services.jsx`, `src/lib/service-presentation.js` |
| Phase 02 styling | `src/styles/phase-two.css` |
| Quote interaction | `src/components/quote/QuoteDrawer.jsx`, `src/components/products/ProductTypeCard.jsx` |
| Workplace | `src/components/home/workplace/` |
| Shared keyboard selection | `src/lib/useExplorerSelection.js` |
| Business data and persisted quote state | `src/lib/site-data.js`, `src/lib/QuoteContext.jsx` |

Original creative sources are retained under `new_ux/`. Production assets and the Manrope licence are under `public/assets/`. The site builds from the repository root with `npm.cmd run build` and runs locally with `npm.cmd run dev`.

## Validation and review evidence

Browser verification used Microsoft Edge through Playwright CLI on Windows. Review included rendered desktop, tablet and mobile compositions, active selections, keyboard focus, touch controls, quotation persistence and contextual navigation. JSON evidence from the phase checks is included in [validation/](validation/).

| Verification | Result |
| --- | --- |
| Phase 01 visual and commercial journeys | Responsive, image, reduced-motion, navigation and quote checks passed |
| Phase 02 interaction checks | 48 explorer checks and 24 catalogue/quotation checks passed |
| Phase 02 responsive checks | 28 page/width combinations passed across 320–1920px |
| Phase 03 interaction checks | 47 checks passed across markers, selection, keyboard, touch and destinations |
| Phase 03 responsive geometry | 10 widths passed from 320 to 1920px, with marker alignment error below one CSS pixel |
| Phase 03 asset delivery | 24 image assets decoded successfully, including high-density WebP delivery |
| Reduced motion | Verified in the hero, selection experiences and workplace |
| Runtime errors in recorded phase checks | Zero |
| Production build | Passed during each phase and rechecked for this repository handoff |
| Patch whitespace | `git diff --check` passed |

The project currently provides dev, build and preview scripts. It has no dedicated lint or automated test script. The browser evidence records the interaction checks used for this work. Form submissions were deferred and were not exercised as part of these checks.

## Page snapshots

The snapshot index links full-page desktop and mobile captures of every page route, all nine product categories, all four enquiry intents and the fallback page. Captures use 1440 × 900 and 375 × 812 viewports with reduced motion enabled for stable images. Additional workplace states and component captures show the interactive experiences.

Open the [snapshot index](SNAPSHOTS.md) or the [snapshot manifest](snapshots/manifest.json).

The embedded Google map on the contact page appeared blank in this capture session after requesting its lazy-loaded frame. The snapshots retain that observed state. The external directions link is available on the page. External-map rendering needs verification during launch review.

## Remaining work before public launch

- Phase 04 covers the remaining credibility and conversion sections, including the audience, enquiry-process and closing-contact experiences.
- Form delivery needs implementation and end-to-end verification. The current transport has an empty `ENQUIRY_ENDPOINT` and opens a visitor's email app as its fallback. Attachment handling and confirmation behaviour require review in that work.
- The existing privacy page explicitly requests Scantop's review and approval. Its claims about private attachment storage and administrator access need reconciliation with the final delivery implementation.
- Business contact details, service terms, coverage, imagery and any inventory claims need final owner review. Equipment is presented through representative categories and types. Service images and the workplace are labelled illustrative or conceptual.
- The supplied source images and the implemented UI require local creative review before proceeding with the remaining redevelopment.

Repository publication records the implementation, report and evidence for review. Public hosting and deployment are separate operational steps.
