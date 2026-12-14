from pathlib import Path
import json,re,hashlib,subprocess
R=Path(__file__).resolve().parents[2];D=R/'design-intelligence';V=D/'validation'
def write(path,t):p=D/path;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(t.strip()+'\n',encoding='utf-8')
def parse(path):
 t=path.read_text(encoding='utf-8-sig');m=re.search(r'### Result\s*\n(.*?)\n### ',t,re.S);return json.loads(m[1]) if m else None
write('validation/independent-review.md','''# Independent initial finish review
disposition: fix

Scope: code-first isolated lab;18 named desktop/mobile captures. No approved comp, quality-bar card or detector output available; direct-context fallback and pinned brief used. Production approval was outside the reviewer’s authority.

Persistence passed at the laboratory boundary. Typography, light ground, catalogue and distinct form compositions matched. Material contradictions: A’s hard image seam, B’s desk crossing the action, process extrusion geometry and detached mobile explanations. Workplace labels survived but destinations were incomplete. Exploded unselected layers/mobile labels lost legibility. Process and mapping completeness were each scored2/4.

Ordered fixes: restore7 product/service mappings and valid intent; integrate A image; recompose B actions; retain exploded legibility with mobile treatment; fix narrow SVG depth faces; attach mobile labels to each object. Preserve authentic equipment, historical evidence, equal commercial paths, light surfaces and unsent previews.

All six were applied in one correction batch. See [scored verdict](independent-verdict.md). This summary records the reviewer’s actual findings, not an approval authored by the builder.
''')
write('validation/independent-verdict.md','''# Independent scored correction verdict
## verdict
1. Resolved: all seven workplace capabilities expose valid equipment/service destinations; sourcing enquiries retain category context and managed support its specific intent.
2. Resolved: campaign A blends into the surrounding field without the vertical seam.
3. Resolved: campaign B’s actions sit clear of the desk edge.
4. Resolved: exploded desktop layers remain readable; mobile selected equipment is legible with its caption.
5. Resolved: process objects use narrow side/bottom faces rather than diagonal grey half-panels.
6. Resolved: mobile explanations sit beside corresponding objects along the continuous red path.

## remaining
Clear for the six scored corrections. All18 required captures valid; no material regression from the batch observed. The reviewer did not independently review every other width or interaction. This verdict covers the scored corrections’ readiness for creative review, not production approval.

disposition: ship
''')
write('art-direction/rejected-concepts.md','''# Rejected concepts and iterations
| Study | Decision | Reason / evidence |
|---|---|---|
| Initial desktop hardware crop and source rectangle |Revised |First capture home-a-first.png cut the top silhouette and left an image boundary; final integrates the source edge and preserves equipment |
| Overscaled mobile panoramic hardware |Rejected |The initial shared image max-width rule caused a clipped group and an empty left zone; existing square hero artwork gives a complete readable group |
| Architectural B actions on desk edge |Revised |Independent reviewer identified interference; final actions sit vertically on the open wall |
| Exploded map as a reduced whole diagram on mobile |Rejected |Labels and objects became too small; final mobile presents the selected object plus full capability description |
| Faded unselected exploded layers |Rejected |Connections were weakened by illegibility; full opacity preserves context |
| Process half-panel extrusion |Corrected |One polygon closed diagonally over the face; separate narrow side/bottom faces now carry depth |
| Mobile process pictures then detached text |Rejected |Working-memory burden; each explanation now sits beside its object |
| Bricolage as the main specification voice |Not recommended |Expressive display shapes compete with exact-model scanning; retained as a real specimen, not discarded without evidence |
| Continuous beam / split-text library effects |Declined |A one-shot explanatory path and immediately readable campaign need no new motion runtime |
| Monument’s high-drama visual world |Not transferred |Reference only; its initial capture was incomplete, and theatrical film/type would conflict with Scantop’s measured brief |

Campaign B and exploded desktop remain viable alternatives, not rejected directions. The final choice belongs to Dillan.
''')
write('visual-references/product-catalogues/baymard.md','''# Baymard public search guidance
Source: [public autocomplete guidance](https://baymard.com/research-articles/autocomplete-design), accessed12 December2026 as extracted text after the original browser page was incomplete.

The accessible sections explain that a manageable suggestion list reduces choice overload and that category scope should be visually distinct from the query suggestion itself. For Scantop, direct search and explicit active filters are sufficient for this22-record prototype. If autocomplete is later justified, keep suggestions compact, distinguish model matches from category scopes and validate keyboard/mobile behavior. This is a proposed application, not a claim that the lab implements autocomplete. No paid findings, benchmark percentages or copied illustrations are used.
''')
write('component-library/21st-image-accordion.md','''#21st.dev Interactive Image Accordion
Exact listing: https://21st.dev/@minhxthanh/components/interactive-image-accordion
Author shown: Le Thanh. Listing publication shown13 August2025. Accessed12 December2026. Live preview at1440×900 and390×844:
https://cdn.21st.dev/minhxthanh/interactive-image-accordion/default/bundle.1788797504559-62bd40d7-a17f-42ed-8d25-fbea892998fc.html

The real listing was discovered from the root catalogue after the guessed /accordion route returned404. It describes React/Tailwind and exposes a usage import, while full component source requires an account. No licence was visible in the inspected page. Preview shows a split product statement and5 image panels. Images loaded at both sizes, but the inspected preview exposes zero native buttons or role=button controls for those panels. This is an accessibility concern, not proof of every possible keyboard behavior. No source, imagery or claims were copied.

Scantop decision: decline for the primary equipment/service story. Another selection-controlled image stage would repeat the baseline and adds no justified commercial value. Original native disclosures, direct category links and genuine records are simpler. This preview is externally rendered evidence only; it is neither locally acquired nor production approved. Exact private capture names: scantop-21st-preview-1440.jpg and -390.jpg in the session visualization folder.
''')
write('component-library/magicui-animated-beam.md','''# Magic UI Animated Beam — source assessment
Exact source: https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/animated-beam.tsx
Source blob SHA:3b2e9cb5363398f63a529ae5c2d8a2c1ecf4a55f. This identifies fetched content, not a package release or commit.
Licence: [MIT notice](https://github.com/magicuidesign/magicui/blob/main/LICENSE.md), blob30efc351ba9c469535dc012930ba6ee30c23f957, copyright Magic UI. Read12 December2026. No component source was saved into the project.

Verified source dependencies: React hooks/types, motion/react and a local cn helper. ResizeObserver recomputes SVG endpoints. Defaults are5-second duration and infinite repeat; no useReducedMotion branch appears in the inspected source. It creates SVG gradients and a motion.linearGradient, not a live network monitor. Adopting it would require dependency/version pinning, endpoint resize/scroll tests, reduced-motion/static behavior and honest diagram semantics.

Named purpose considered: workplace relationships and enquiry-process connection. Decision: original CSS/SVG is adequate and locally rendered, with a bounded1.8-second sequence and static fallback. Library source remains an inspected, unacquired candidate; live docs/demos do not validate an integration.
''')
p=D/'component-library/README.md';s=p.read_text(encoding='utf-8');s=s.replace('The attempted accordion URL returned404. Methodology library’s prior observations are secondary evidence, not current source approval.','The guessed accordion route returned404; root catalogue discovery reached the [actual image accordion](21st-image-accordion.md) and its immutable preview. Source is account-gated, licence not visible; preview exposes no native panel buttons.');s=s.replace('Native disclosure/dialog chosen.','Native disclosure/dialog chosen; actual live preview documented.');s+='\nDetailed current source assessment: [Animated Beam](magicui-animated-beam.md); [21st image accordion](21st-image-accordion.md).\n';p.write_text(s,encoding='utf-8')
# Explicitly distinguish the incomplete Monument capture from its secondary methodology observations.
write('visual-references/editorial-layouts/monument.md','''# Monument — incomplete current evidence
Source https://monument.tv/ and its Awwwards attribution in the FibreHood methodology registry. The page title was reached in this session, but usable initial body content was incomplete; it is excluded from the15 successful original-site count. Prior-methodology observations of film-led scale and persistent navigation are secondary evidence only.

No independent current motion, keyboard or responsive quality conclusion is claimed. Its high-drama world is not transferred to Scantop. No source/media reused.
''')
p=D/'research-log.md';s=p.read_text(encoding='utf-8');s+='\n## Late evidence completion\nThe actual21st catalogue and image-accordion preview were reached after the initial guessed404. Magic UI’s current Animated Beam source and MIT notice were inspected at recorded blob hashes; neither component was acquired. Baymard’s public autocomplete article was available as extracted text and informed future search-scope guidance, without claiming an implemented autocomplete. Monument’s incomplete initial body is excluded from the15 successful original-site count.\n';p.write_text(s,encoding='utf-8')
# Registry preserves prior failures, adds current resolved component/text evidence without inflating original-site count.
reg=json.loads((D/'source-registry.json').read_text(encoding='utf-8'))
reg['supplementaryEvidence']=[{'id':'21st-image-accordion','url':'https://21st.dev/@minhxthanh/components/interactive-image-accordion','preview':'https://cdn.21st.dev/minhxthanh/interactive-image-accordion/default/bundle.1788797504559-62bd40d7-a17f-42ed-8d25-fbea892998fc.html','date':'2026-12-12','viewports':['1440x900','390x844'],'status':'Live listing and preview inspected; source not acquired; licence unverified','application':'Declined; prefer direct browsing and native controls','limitations':'No keyboard-compliance claim; zero native preview panel buttons in inspected DOM','licensing':'No source/media copied'},{'id':'baymard-public-autocomplete','url':'https://baymard.com/research-articles/autocomplete-design','date':'2026-12-12','viewport':'Text extraction, not a visual reference capture','status':'Accessible public sections read','application':'Compact suggestions and explicit category scope if autocomplete is later added; lab uses submitted search','limitations':'No paid findings or benchmark statistics used; not counted among original live visual references'},{'id':'magic-source','url':'https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/animated-beam.tsx','blobSha':'3b2e9cb5363398f63a529ae5c2d8a2c1ecf4a55f','licenseUrl':'https://github.com/magicuidesign/magicui/blob/main/LICENSE.md','licenseBlobSha':'30efc351ba9c469535dc012930ba6ee30c23f957','date':'2026-12-12','status':'Source/licence inspected; source not acquired','application':'Original CSS/SVG chosen instead','limits':'Blob hash is not a release version; no local source integration claimed'}]
for row in reg['references']:
 if row['id']=='monument':row['composition']='Current body incomplete; prior methodology observations are secondary evidence only.';row['transferablePrinciple']=None;row['scantopApplication']='No visual identity transfer; excluded from successful original-site count.'
(D/'source-registry.json').write_text(json.dumps(reg,indent=2),encoding='utf-8')
# Exact legacy file paths, not extensionless stems.
products=json.loads((D/'asset-intelligence/draft-product-registry.json').read_text(encoding='utf-8'));mapping=json.loads((D/'asset-intelligence/product-asset-mapping.json').read_text(encoding='utf-8'))
for p in products:
 if p['legacyImage']:
  stem=Path(p['legacyImage']).name;matches=[f for f in (R.parent/'old-site-assets/products').iterdir() if f.stem==stem]
  if len(matches)==1:p['legacyImage']='products/'+matches[0].name
for m in mapping:m['original']=next(p['legacyImage'] for p in products if p['id']==m['productId'])
(D/'asset-intelligence/draft-product-registry.json').write_text(json.dumps(products,indent=2),encoding='utf-8');(D/'experiments/data.json').write_text(json.dumps(products,indent=2),encoding='utf-8');(D/'asset-intelligence/product-asset-mapping.json').write_text(json.dumps(mapping,indent=2),encoding='utf-8')
# Narrative readability: insert spaces at numeric word boundaries in prose, never inside code/URLs/hashes.
for p in D.rglob('*.md'):
 if p.name in ['DESIGN.md','PRODUCT.md']:continue
 s=p.read_text(encoding='utf-8');s=re.sub(r'\b(Phase)([A-F])\b',r'\1 \2',s);s=s.replace('Prepared12 December2026','Prepared 12 December 2026').replace('—12 December2026','— 12 December 2026').replace('12 December2026','12 December 2026').replace('Scantop22','Scantop 22');p.write_text(s,encoding='utf-8')
write('experiments/README.md','''# Isolated creative laboratory
From repository root: `python design-intelligence/experiments/server.py`; open http://127.0.0.1:4178/index.html.

Plain HTML/CSS/ES modules and prepared local assets. No frontend dependency install, cloud worker, Base44 or backend coupling. `npm.cmd --prefix design-intelligence/experiments run check` checks JavaScript syntax. Python server is standard library. prepare.py and make-data.py document the isolated copy/optimization and historical data preparation; fetch-fonts.py and typography/survey-fonts.py retain provenance evidence, not runtime network requirements. refine.py records a one-time critique correction and is not an idempotent setup command.

View URLs are linked by index.html. Data.json contains22 historical entries; source evidence and rights remain under ../asset-intelligence and ../licensing. Quote persistence uses only scantop-lab-quote-v2. Forms never POST. Browser scripts under ../validation are actual run-code function files for playwright-cli.cmd using Microsoft Edge.

workplace-static.html contains all seven relationships, needs no JavaScript or motion and includes direct contact routes. prototype.html exposes it through noscript. This fallback was captured at all five required widths.

Source images and generated originals are private/ignored pending rights review; local prepared assets remain available in this delivered workspace. Production source/assets and legacy originals are untouched. No public Site was registered or published.
''')
print('Independent verdict, current component/Baymard evidence, exact source mappings and experiment instructions finalized.')
