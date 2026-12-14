# Catalogue architecture proposal — approval required
Recommend a static, versioned JSON/TypeScript registry for the initial release. It matches a quotation-led business and avoids treating historical records as live inventory. Every record needs stable ID, slug, category/subcategory, brand, model, title, short description, specifications, image references, source evidence, verification and availability status. Existing22 draft records demonstrate the shape; they are not approved current catalogue.

Validate configurations per item before publishing. Do not overwrite the legacy ST50 V2’s two 960 GB SSD configuration with a different manufacturer variant. Keep the U7-Pro/UAP-AC-PRO, SkyHawk/IRON, Toshiba range/image and RAM range/image conflicts explicit. The legacy ST50 platform is withdrawn per Lenovo Press; ask Scantop what should replace or remain historical.

Proposed migration from scantop-quote-v1: add a version2 envelope and discriminated items `{kind:'product', productId, quantity}` or `{kind:'requirement', legacyKey, name, categorySlug, quantity}`. Preserve notes. Read v1 without destructive rewriting; never silently turn a generic “Business Servers” item intoST50 V2. Display unresolved requirements with their original label and permit enquiry alongside exact models. Validate quantity 1–999 and preserve unknown/deleted IDs as labelled requirements rather than dropping a customer list. Copy to a new key only after an approved migration, keep the original recoverable and test reload/backward compatibility before rollout. The lab uses a distinct key and performs no migration.

```mermaid
flowchart LR
  Evidence[Legacy + manufacturer evidence] --> Draft[Versioned draft catalogue]
  Owner[Owner verification] --> Approved[Approved catalogue version]
  Draft --> Owner
  Approved --> Search[Search / category / specification]
  Search --> Detail[Product detail + evidence]
  Detail --> Quote[Exact product ID + quantity]
  V1[Saved generic v1 requirements] --> Adapter[Non-destructive compatibility adapter]
  Adapter --> Quote
  Quote --> Enquiry[Contextual enquiry summary]
  Service[Service / project intent] --> Enquiry
  Enquiry --> Review[Requirements review]
  Review --> Written[Written quotation + approval]
```

Introduce a CMS only when an identified owner needs frequent editing, approval/version history or richer content workflows. Inventory integration requires a real stock system, supported API and business ownership; neither is evidenced here. This is Phase C design guidance, not implementation authorization.
