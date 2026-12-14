# Scantop production review — 13 December 2026

The approved Campaign A direction is implemented in the existing production application and ready for local review. Nothing has been publicly deployed, committed or pushed. The independent reviewer scored the three requested finish corrections **resolved**, with disposition **ship at that correction scope**; this is not deployment approval.

Open the [interactive capture review](http://127.0.0.1:5173/reports/production-completion-2026-12-13/review.html), [live application](http://127.0.0.1:5173/) or [built preview](http://127.0.0.1:5183/). These addresses require the local servers to remain running.

## Scope and approval boundaries

| Phase | Result |
|---|---|
| B.1 | Deferred by the user's later instruction. The existing connected workplace component, art and interactions remain unchanged. The new generated concept was not integrated or represented as finished. |
| C | Implemented and tested: 22 historical equipment listings, category browsing, search/filters, detail URLs, product photographs and exact-product quotation state. |
| D | Campaign A hero, approved typography, original production equipment/expertise explorers, process narrative and closing composition integrated in React. |
| E | Services, Support, Contact, Enquiry and Privacy completed for the authorised local review. Forms produce explicitly unsent summaries. |
| F | Local build, data/form/browser checks, responsive inspection, accessibility sampling, metadata and performance measured. Public delivery and hosting verification remain outside this completed local scope. |

Enquiry delivery, provider and recipient are intentionally deferred by the user. No backend integration, file upload or real receipt is claimed. There is no silent mailto fallback. Direct contact links remain available, and form input survives validation errors and review/edit operations.

## Decision map

| Approved decision | Implementation |
|---|---|
| Campaign A, “Hardware, with presence” | `/`; `src/components/home/Hero.jsx` |
| Original logo close to viewport edge; useful discovery | `SiteHeader.jsx`; responsive gutter and catalogue search |
| Preserve equipment explorer | `CategoryGrid.jsx` and its existing design/interactions remain byte-identical; real catalogue destinations work |
| Preserve “Beyond the hardware” | `ServicesGrid.jsx` and existing interactions remain byte-identical |
| Connected workplace | All five component/data/style files unchanged; no completion work performed |
| Message → requirements → quotation → approval | `EnquirySteps.jsx`; original approved vector objects, static readable sequence, optional desktop replay and reduced-motion alternative |
| “What are you putting to work?” | `ContactBand.jsx` |
| Distinct interior compositions | `/services`, `/support`, `/contact`, `/enquiry`; compact native service disclosures, single-page fault form, editorial contact facts and editable product summary |

The full [direction contract](DIRECTION.md), [decision log](DECISIONS.md), [current product context](../../PRODUCT.md) and [production design system](../../DESIGN.md) explain the implementation boundaries. The original laboratory remains in `design-intelligence/`.

## Catalogue and commercial evidence

There are **22 historical records**, including 16 with a supplied model identifier; this count does not imply every specification has been independently manufacturer-verified. Seven categories have records: computers/displays 3, servers/storage 7, networking 4, software/licensing 4, power 2, components 1 and printing 1. CCTV/surveillance and accessories/peripherals honestly offer a contextual requirement enquiry without fabricated products.

Eighteen records have usable historical photographs. Four photographs remain held back: Dell P2417H, UniFi U7-Pro, Seagate SkyHawk 8TB and APC UPS range. The U7 and SkyHawk legacy images conflict with their listings; missing or unverified images appear as clear placeholders. Family-level records and unresolved specification issues remain disclosed in product evidence panels.

- [Catalogue inventory and outstanding issues](catalogue-inventory.json)
- [54 derived product images and their source hashes](catalogue-asset-manifest.json)
- [Editorial artwork, generation prompt and verified font axes/licences](editorial-and-font-manifest.json)
- [Original mapping and provenance](../../design-intelligence/asset-intelligence/product-asset-mapping.json)
- [Preservation check](validation/preservation.json): all 70 legacy originals, the two protected homepage components, phase-two CSS and connected workplace files are unchanged.

Current stock, configuration, price, warranty and publication rights require commercial confirmation. Historical listings are not stock promises. No prices, checkout, payment flow, certifications or partnership claims were invented.

Schibsted Grotesk is a verified 400–900 variable font; Public Sans is 100–900. Both actual WOFF2 files are local and have supplied SIL OFL licences. System sans fallbacks remain in the font stacks.

## Validation and visual review

- **17/17 unit checks:** data validation, search/filter composition, URL state, legacy quotation migration, quantities, exact payloads, reply-method validation, summary formatting, explicit mock receipt failures and discovery-origin configuration.
- **14/14 browser journeys:** search, browser history, empty-state recovery, stored quote migration, lightbox/focus, reload persistence, editable quotation, all three form routes, service deep links, mobile menu/filter focus and not-found routes.
- **22/22 product detail URLs:** direct navigation resolves to the correct record and a single route title.
- **72 route/width combinations:** 9 routes at 360, 390, 600, 768, 850, 1024, 1366 and 1440 pixels. No document overflow, broken images, unlabeled main form controls, failed requests or page exceptions in this sweep.
- After correcting duplicate initial tags, **14 exact first-viewport checks** confirm one title and one description. Product route checks also confirm one title per detail page.
- Six representative routes passed sampled computed text contrast, main landmark/skip-link and form-label checks. Keyboard/focus behaviours were exercised in the browser journeys. Reduced-motion replay computes to `animation-name: none`. This is local WCAG 2.2 AA-oriented verification, not an external accessibility certification; photographic surfaces also received visual inspection.
- `npm.cmd run build` passes; final recorded build **22.64 seconds**. No lint or typecheck scripts existed. No runtime dependencies were added, and package-lock is unchanged. `npm.cmd test` was added.

The independent review identified stale design documentation, blank summary rows and textual service disclosure glyphs. Documentation was updated by the documenter; summaries now omit empty optional rows; disclosures use SVG chevrons. [Initial review](validation/independent-review.md) and [scored final verdict](validation/independent-verdict.md) preserve the scope of that judgement. The detector returned no findings on the checked campaign JSX/CSS. Context loading was unavailable earlier, so existing project context and documented fallback review were used; Playwright supplied the actual browser evidence.

Raw results: [unit tests](validation/unit-tests.txt), [journeys](validation/journeys.json), [detail URLs](validation/detail-routes.json), [responsive small](validation/responsive-small.json), [medium](validation/responsive-medium.json), [large](validation/responsive-large.json), [metadata](validation/review-captures.json), [accessibility](validation/accessibility.json), [build](validation/build-final.txt).

## Measured local performance

Edge against the built Vite preview, cold HTTP cache, 4× CPU slowdown, 4 Mbps download / 1 Mbps upload and 150 ms simulated latency. One run per page/width. These are lab samples, not field data or field INP.

| Page / width | LCP | CLS | Maximum observed interaction duration |
|---|---:|---:|---:|
| Home / 1440 | 2.280s | 0.0031 | 256ms |
| Catalogue / 1440 | 1.848s | 0.0031 | 168ms |
| Support / 1440 | 1.808s | 0.0031 | 144ms |
| Home / 390 | 1.812s | 0 | 152ms |
| Catalogue / 390 | 1.720s | 0 | 208ms |
| Support / 390 | 1.676s | 0 | 152ms |

LCP and CLS meet the stated targets in these samples. The existing hero was previously discovered around 1.7s after navigation; a small nonblocking, homepage-only preload now discovers the same image while application chunks load. Original art and composition are unchanged. Two interaction samples exceed 200ms under the specified slowdown, so responsiveness is not claimed to meet the target in every case. Field INP and realistic hosting latency require staging/production measurement. [Initial](validation/performance.json), [diagnostic](validation/performance-home.json) and [final raw metrics](validation/performance-final.json) are retained.

## Local run and release prerequisites

From this workspace, use the existing dependency installation. If dependencies are missing:

```powershell
npm.cmd ci --fetch-timeout=15000 --prefer-offline
```

Development:

```powershell
npm.cmd run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Checks and built preview:

```powershell
npm.cmd test
npm.cmd run build
npm.cmd run preview -- --host 127.0.0.1 --port 5183 --strictPort
```

The current development and built-preview processes were left running. The existing laboratory server on 4178 was preserved. Do not start duplicate servers if those ports are already in use.

Before any public release: obtain deployment approval; resolve the user's deferred workplace and enquiry delivery scope; approve image publication rights, unresolved catalogue records and the privacy notice; confirm the actual hosting environment and HTTPS origin. The host must support SPA route fallback. Configure public `VITE_SITE_ORIGIN` from `.env.example` and rebuild to emit matching canonical URLs, sitemap and robots rules. With no approved origin, this review emits `Disallow: /`, no sitemap and a noindex meta tag. No domain was guessed, and no offer/pricing schema was added. No server-side delivery or real message receipt has been externally verified.

## Changed-file groups

Production changes cover catalogue data/model/components/routes; quotation persistence/migration; shared request validation and unsent review UI; home hero/process/closing; header search; interior routes; typography/CSS; route metadata and origin-driven discovery output. Added assets are 54 product derivatives, two existing-lab editorial derivatives and two licensed font files. Added tests, PRODUCT.md, updated DESIGN.md/sidecar and this review package. No dependency was added. The pre-existing deletion of `NEW-CHAT-KICKOFF-PROMPT.md` is preserved. No legacy original or deferred workplace source file was changed.
