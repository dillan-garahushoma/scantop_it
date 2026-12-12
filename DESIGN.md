# Scantop visual foundation — Phases 01–03

The current brief and AGENTS.md govern this implementation. Business facts remain in SCANTOP-PRODUCT-REQUIREMENTS.md; the older strategy's assumed service priorities do not override equal commercial importance for supply and technical services.

## Direction contract

**Thesis.** Precision engineering meets premium technology retail. The opening presents equipment and expertise as one proposition: “Technology. Put to work.”

**Visual world.** Warm ivory #FFFDFA, stone #EAE5DC, graphite #23272C, signal red #E5322A. Use #C4241D for small white-on-red action labels to preserve contrast. The existing supplied logo remains unchanged. Manrope is self-hosted as a variable font; it carries both display and reading roles without another font request.

**First viewport.** On desktop, a measured 64px, two-line headline occupies the open left of the supplied hardware composition. The equipment fills the right and grounds the bottom, without a card. Use the lighter hero-hardware-alt.webp: its screen treatment, directional light and red cable continue the palette. The scene fades into the surrounding ivory at its boundaries. Tablet and mobile place the reading and actions above the hardware with their own image scale.

**Story and action.** Visitors understand equipment supply, infrastructure and technical expertise immediately. Explore products is the dominant action; Explore services is adjacent and directly accessible. Quotation and existing quote-list access live in the header and mobile menu. The final downward link hands off to the existing category grid. This phase leaves the later homepage experiences in their existing layouts.

**Motion.** A single short entrance settles the hardware and headline into place using transform only, with visible content from the first frame. Links provide directional feedback. No loading curtain, looping motion, scroll interception or new animation dependency. Reduced-motion preferences remove movement.

**Interaction.** Desktop menus are click disclosures with outside-click, Escape and focus-leave dismissal. Mobile navigation and the quotation drawer use the installed Radix dialog primitive for keyboard focus, modal semantics and scroll containment. Retain the existing quotation context, local-storage key, enquiry intent parameters and catalogue routes.

## Assets and implementation

- Originals in new_ux/ are preserved. Both hero images are copied to public/assets/hero/; the lighter variant is used by the hero.
- The office cutaway is available in public/assets/experiences/office-cutaway.png. Phase 03 serves responsive WebP derivatives through the connected workplace.
- All existing category, service, brand and hero-main imagery remains available unchanged.
- Font: public/assets/fonts/manrope-latin-variable.woff2; its SIL Open Font License is alongside it.
- Colour and motion roles live in src/index.css; campaign classes are scoped to the opening and header. Existing downstream components continue using their established utilities.

## Review sizes

Review 1440×900 desktop, 768×1024 tablet and 375×812 mobile, plus 320px and intermediate widths for overflow. Keep heading line breaks deliberate, both commercial actions visible, the hardware outside the text, and quotation access available even with an empty list. Form delivery is outside Phase 01.

## Phase 02 — Equipment and expertise

The Phase 01 hero, navigation, palette, font and motion language remain the foundation. Phase 02 replaces only homepage product discovery and the service explorer, extends the catalogue/category routes and services page, and refines the existing quotation interactions. Remaining homepage sections are preserved for subsequent phases.

**Equipment discovery.** All nine supplied category images remain unchanged. A category thumbnail index sits above one larger equipment composition and its relevant product types. Selection changes image, description and catalogue destination together. The index supports arrow keys, Home/End, visible previous/next controls and native horizontal touch scrolling. The equipment stage also accepts deliberate horizontal touch gestures. Automatic positioning keeps the selected tab visible without competing smooth-scroll animations; ResizeObserver maintains that visibility after viewport changes.

**Catalogue and procurement.** Desktop uses an always-available category index beside an image-led range. Smaller screens use a labelled native category selector. Search matches the existing product-type data and combines with category filtering. Enter/Search writes the query into the URL, and browser history restores the field. An empty result provides reset and sourcing paths. Category pages use one prominent category image and a practical product-type list, with requirements guidance and relevant technical-service links. No verified stock, specifications, pricing or individual product models have been invented.

**Quotation feedback.** The existing QuoteContext, data shape and local-storage key are unchanged. Adding a type changes its button immediately and uses the already-installed Sonner notification with a Review quote action. Opening the drawer dismisses that notification. Existing quantity, notes, removal and enquiry flows remain available; adjustment/removal/close touch targets are at least 44px.

**Expertise.** Homepage services use a problem-led vertical index with coordinated image, capability summary and contextual enquiry. Mobile uses inline disclosures so a selected answer appears beside its question in reading order. The services page distinguishes on-demand work from ongoing managed support, then provides a capability index and eight anchored editorial chapters. Preparation details help customers describe requirements. Managed support links use intent=managed; other services use intent=service, with the service ID preserved.

**Honest imagery and motion.** Service scenes are labelled illustrative and do not identify generated people or locations as Scantop staff or premises. Equipment is labelled representative. Selection uses a brief image transition; there is no autoplay, scroll interception or new dependency. Reduced-motion preferences remove selection animation.

**Implementation.** Scoped rules are in src/styles/phase-two.css. Service presentation copy and enquiry mapping are in src/lib/service-presentation.js. The shared roving-focus hook manages keyboard selection across the homepage indexes.

## Phase 03 — Connected workplace

The approved office illustration determines seven capability locations. Reception represents workstations, the ceiling access point represents connectivity, and the rack contains the storage and power protection locations. The printer and entrance camera lead to their corresponding equipment and service paths. The meeting room introduces ongoing IT support for a growing team.

Capability definitions and normalized coordinates are in src/components/home/workplace/capabilities.js. ConnectedWorkplace owns selection through the existing roving-focus hook. WorkplaceMap, WorkplaceDetails and workplace.css handle presentation, commercial destinations and responsive composition. Coordinates use fractions of the full image dimensions and retain alignment as the image scales.

Desktop and tablet support direct marker selection and a numbered capability index. Mobile uses a labelled selector, previous/next controls and one highlighted location. Selection updates the image locator, index, information and enquiry context together. Reduced motion removes the contextual transition. The conceptual-workplace caption identifies the illustration's role.

Production delivery uses 960px and 1672px WebP images of approximately 51 KB and 147 KB. The original PNG remains available alongside them. The workplace follows the technical service explorer in the homepage narrative. Credibility and conversion refinement belongs to Phase 04, and form delivery awaits its subsequent implementation and review.
