# Scantop V2 — Phase A/B handover
Prepared 12 December 2026 · Africa/Harare. Stop at the creative approval gate. This package demonstrates a proposed experience; it does not approve production rollout.

## Open and use the laboratory
From C:\Users\garah\Downloads\scantop project\scantop_it:
```powershell
python design-intelligence/experiments/server.py
```
Open [Creative review](http://127.0.0.1:4178/index.html). The server is a separate standard-library Python process on 4178; production remains on its existing5173 server. The prepared workspace runs without frontend package installation. Asset preparation scripts use the already available Pillow; they are not required merely to view the delivered lab.

Isolated syntax check:
```powershell
npm.cmd --prefix design-intelligence/experiments run check
```
Browser evidence was produced with playwright-cli.cmd --browser=msedge. Reproducible file-based scripts are in validation/; each run-code script is read by Playwright CLI. The installed CLI is0.1.25 and captured Edge is158. No production package manifest or lockfile changed.

## Decisions for Dillan
| Decision | Recommended | Alternative / evidence |
|---|---|---|
| Typography |Schibsted Grotesk display + Public Sans body |Manrope incumbent; Public Sans single-family;6 real [specimens](http://127.0.0.1:4178/type.html), [scorecard](typography/selection-report.md) |
| Campaign |[A: integrated hardware](http://127.0.0.1:4178/prototype.html?view=home-a) |[B: architectural infrastructure](http://127.0.0.1:4178/prototype.html?view=home-b), explicitly illustrative |
| Catalogue |Cards by default, compact table for specification review |[Try search/filter/table/quote](http://127.0.0.1:4178/prototype.html?view=catalogue);22 historical records, not approved stock |
| Workplace |[Architectural cutaway](http://127.0.0.1:4178/prototype.html?view=workplace) |[Exploded systems](http://127.0.0.1:4178/prototype.html?view=exploded) for a more technical context; [no-script fallback](http://127.0.0.1:4178/workplace-static.html) |
| Process |[Original continuous path](http://127.0.0.1:4178/prototype.html?view=process), labels attached to mobile objects |Static reduced-motion treatment; no looping effect or generic numbered cards |
| Interior direction |Architectural [services](http://127.0.0.1:4178/prototype.html?view=services), fault-first [support](http://127.0.0.1:4178/prototype.html?view=support), editorial [contact](http://127.0.0.1:4178/prototype.html?view=contact), contextual [enquiry](http://127.0.0.1:4178/prototype.html?view=enquiry) |Approve each composition/behavior before production integration |

These are recommendations, not approvals made on your behalf. A selection should identify the typography, campaign, catalogue view, workplace, process and interior directions to take forward. Catalogue currentness and asset rights are separate approvals.

## Demonstrated work and evidence
Two complete homepage sequences; exact-model monitor/server detail; searchable22-record historical catalogue with category-specific filtering, supported sort, count, empty/reset, cards/table; exact product-ID quote items with quantities, notes, removal, reload persistence and enquiry context;7 workplace relationships; original process and diagnostic vector art;8 service capabilities; invalid/filled/unsent preview forms;6 licensed typography specimens. The quote key is scantop-lab-quote-v2 on a separate origin. It never migrates or overwrites scantop-quote-v1.

Research:15 original live references at desktop and mobile,21 plausible typography candidates,70 legacy files/68 images, no exact duplicates and one near-duplicate review candidate. Full status distinctions and blocked attempts are in [the source registry](source-registry.json). The old catalogue itself timed out, so its dated client export is the historical evidence. Manufacturer references support selected ASUS attributes and Lenovo platform/processor facts; they do not establish Scantop availability or exact current configurations.

Review original work: [A desktop](validation/captures/home-a-1440.jpg), [A mobile](validation/captures/home-a-390.jpg), [B](validation/captures/home-b-1440.jpg), [catalogue](validation/captures/catalogue-1440.jpg), [monitor](validation/captures/monitor-1440.jpg), [server](validation/captures/server-1440.jpg), [workplace](validation/captures/workplace-1440.jpg), [exploded mobile](validation/captures/exploded-390.jpg), [process mobile](validation/captures/process-390.jpg), [support invalid](validation/captures/state-support-invalid.jpg), [support filled](validation/captures/state-support-filled.jpg), [preview success](validation/captures/state-support-preview-success.jpg), [quote mobile](validation/captures/state-quote-mobile.jpg), [specimens](validation/captures/typography-1440.jpg).

Validation:75 baseline and75 selected lab route/viewport cases, five required sizes,25 final affected recaptures, five static fallback captures;55/55 interaction checks. Console/HTTP, font loading, keyboard, Escape, quote changes, forms, attachments and reduced motion were actually checked. [Raw results and limits](validation/validation-report.md). Independent reviewer requested6 material fixes and scored all 6 resolved; its **ship** disposition is scoped to those corrections for creative review, not a production release. [Initial review](validation/independent-review.md) and [verdict](validation/independent-verdict.md).

## Known gaps and approval issues
- Historical entries are not a current sellable catalogue. The U7-Pro image name points toward UAP-AC-PRO; SkyHawk points at an IronWolf image. Those exact-model images are quarantined. Toshiba range/image and RAM range/image evidence conflict. Some records are families, not SKUs; the Dell image is missing. The ST50 V2 platform is withdrawn according to Lenovo Press. Request current product list, exact configurations and better-resolution originals where needed.
- No commercial font trial was acquired. Neue Montreal’s primary page returned429 and was not retried. Other commercial costs, domains, traffic terms and client ownership remain unverified. Six actual OFL families render; no fallback masquerades as a licensed trial. The all-font comparison’s375px loading sample had0.138 CLS; production preload/subset/fallback metrics remain implementation work.
- Current shop number, frontage permission and any conflicting legacy hours require owner review. Contact details/hours in the lab follow current supplied business requirements; no unverified shop number or free-delivery/assessment claim was adopted.
- Client/manufacturer image rights require confirmation before public reuse. Architecture is generated original illustrative material, never actual premises or a SKU. The PNG and optimized WebPs are retained; exact prompt/provenance in asset-intelligence/. No staff identities, partner claims or testimonials invented.
- B&H/Dell/Eaton security blocks, gallery failures, incomplete React Bits initial rendering and other timeouts are documented. Baymard public guidance was reviewed as text when available; no paid findings or statistics are imported. Some external references were studied only through resize/scroll, not complete keyboard, comparison or purchase flows.
- No real enquiries, uploads, emails or WhatsApp messages were sent. Form delivery, attachment storage, privacy claims and error/retry semantics require an authorized integration phase. No full WCAG conformance or production performance claim is made from localhost tests.

## Proposed implementation architecture — not implemented
Retain the installed React/Vite/TanStack Router/Radix foundation. Add an approved versioned static catalogue, a search/filter layer and dedicated detail records. Keep components scoped and dependency-light. Reuse the installed modal primitive during production work rather than introducing a second dialog system. [Catalogue shape and non-destructive quote migration](asset-intelligence/catalogue-proposal.md) contains the data-flow diagram. [Motion/dependency trade-off table](motion-library/README.md) compares native CSS/SVG, Radix, Motion, GSAP and WebGL without invented bundle figures or stale licence assumptions.

| Decision | Initial choice | Revisit only when |
|---|---|---|
| Catalogue editing |Static versioned records |A named owner needs frequent edits and approval history |
| Inventory |Availability unknown, confirmed by quote |A real stock system/API and business ownership exist |
| Effects |Original CSS/SVG and existing primitives |A specific approved interaction demonstrably needs more |
| Image delivery |Responsive optimized assets with provenance |Current product photography or rights demand replacement |
| Enquiry delivery |Existing behavior preserved in production; lab previews only |A provider, storage policy, operational owner and delivery tests are approved |

## Ordered next phases — separate authorization required
1. Phase C: owner verifies catalogue, images and availability treatment; implement approved record architecture and v1 requirement compatibility with saved-list safeguards.
2. Phase D: implement the chosen homepage/header/type direction, retaining source assets and equal supply/service pathways; validate first viewport, mobile crops and loading.
3. Phase E: implement approved interiors and contextual enquiry/quote paths; choose and test real form/attachment delivery and reconcile privacy text.
4. Phase F: accessibility, handset/AT, performance and delivery validation; business sign-off; only then consider authorized commit/push/deployment.

## File boundary and private evidence
[Protection report](validation/protection-report.json) compares SHA-256 hashes of production source/assets and root configuration against the starting working tree, checks all 70 legacy originals and compares outside-lab Git status. The unrelated pre-existing deletion NEW-CHAT-KICKOFF-PROMPT.md is preserved. [Exact delivered file manifest](file-manifest.json) identifies every file and private/ignored status. No production code, dependency, route, style, quote persistence or documentation was changed.

Third-party captures: C:/Users/garah/.codex/visualizations/2026/12/12/01a26bf6-d09d-7461-b69b-484cf4456bf9/scantop-*.jpg. They remain outside tracked files. Raw browser excerpts, client image copies, contact sheet and generated originals are local/ignored pending rights. Originals are preserved in C:/Users/garah/Downloads/scantop project/old-site-assets and production public/assets/.

**Approval gate:** Phase A/B complete as a creative review package. No authorization for Phase C–F is inferred from the independent review or this recommendation.

## Production continuation — 13 December 2026

The implementation mandate superseded the earlier creative-only approval gate and authorised work in production. Campaign A, catalogue restoration and the approved hybrid composition are implemented. The user's subsequent instructions explicitly deferred the connected workplace revamp and enquiry delivery/recipient setup; neither is claimed complete. Protected explorers, workplace files and all 70 legacy originals are verified unchanged.

The production review package is [reports/production-completion-2026-12-13/REVIEW.md](../reports/production-completion-2026-12-13/REVIEW.md), with interactive capture review at `/reports/production-completion-2026-12-13/review.html` on the local development server. Root PRODUCT.md and DESIGN.md now describe the authorised production continuation. The independent reviewer scored all three finish corrections resolved, disposition ship at that correction scope. Public deployment remains unapproved.
