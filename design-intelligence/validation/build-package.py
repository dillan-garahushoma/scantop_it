from pathlib import Path
import json,re,hashlib,datetime,statistics
from PIL import Image,ImageDraw
D=Path(__file__).resolve().parent.parent;R=D.parent;V=D/'validation';A=D/'experiments/assets'
def write(path,text):
 p=D/path;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(text.strip()+'\n',encoding='utf-8')
def parse(path):
 t=path.read_text(encoding='utf-8-sig');m=re.search(r'### Result\s*\n(.*?)\n### ',t,re.S)
 return json.loads(m[1]) if m else None
refs=json.loads((V/'reference-browser-evidence.json').read_text(encoding='utf-8'))
notes={
'apple':('technology-retail','Category strip and product lineup on generous light fields; SF-style hierarchy.','Compact category navigation keeps model discovery close to campaign imagery.','Use model/category shortcuts and direct catalogue access.','Only lineup/category browsing inspected; no checkout or comparisons completed.'),
'nothing':('technology-retail','Monochrome campaign photography and deliberately different display/body voices; country selection overlays the mobile view.','One focal product and a recognisable type relationship can carry identity.','Keep a distinct display voice but avoid dot-matrix styling and region/promotion clutter.','Mobile location overlay was observed, not accepted; loaded media remained soft in capture.'),
'cisco':('enterprise-engineering','Compact utility navigation above a large infrastructure campaign; headline/action remain legible on mobile.','Enterprise depth needs clear support and product routes at the top.','Expose technical services alongside equipment and retain urgent-support access.','Hero video frames were dark in the captures; no claim about full video choreography.'),
'lenovo':('product-catalogues','Server family campaign combines infrastructure photography, a product hierarchy and practical navigation.','Use workload context without concealing model-specific facts.','Model identifiers and historical configuration should precede quote actions on detail.','No current Lenovo commercial terms copied; US catalogue is not Zimbabwe availability evidence.'),
'schneider':('enterprise-engineering','Engineering photography with concise headline and a clear product/solutions distinction.','Connect physical equipment to the environment it enables.','Architectural campaign and equipment-to-service workplace connections.','Corporate scale, partnerships and claims do not transfer to Scantop.'),
'logitech':('technology-retail','Product/category images, compact retail navigation and high-contrast promotional surfaces.','Small equipment images can make category navigation more useful than long selectors.','Direct category shortcuts and image-led genuine product cards.','Seasonal promotion and delivery terms are irrelevant to quotation-led Scantop.'),
'govuk-contact':('forms-and-support','Plain headings, named service destinations and restrained link hierarchy, with consistent mobile reading order.','Route a person by their need before asking for a long message.','Separate fault, product quotation and general contact paths.','Cookie banner remained visible; no public-service form was submitted.'),
'stripe-contact':('forms-and-support','A compact staged form maintains email/country context while most artwork moves outside the task on mobile.','Progressive disclosure should reduce the number of simultaneous questions.','Support asks about the fault before personal contact details.','No valid lead data submitted; no actual sales contact or endpoint inspection.'),
'teenage':('editorial-layouts','Object-led precision, compact typographic navigation and materially varied product presentation.','Hardware can carry visual identity when the image and scale are deliberate.','An original precision-vector enquiry sequence rather than generic benefit cards.','Holiday campaign content and very compact typography are not copied.'),
'muuto':('editorial-layouts','Architectural/product photography, typographic restraint and clear product taxonomy.','Material context can add desirability without extra interface chrome.','Architectural hero as an alternative to a hardware pile; deliberate image crops.','Furniture references material/composition only, not Scantop capabilities.'),
'braun':('technology-retail','Equipment-led retail navigation, purposeful images and ordinary product/service routes.','A familiar task flow can coexist with careful industrial art direction.','Practical specification/detail controls with an expressive campaign above.','Consumer checkout and promotional claims are excluded.'),
'netgear':('enterprise-engineering','Business networking hierarchy exposes equipment families and business intent.','Make the technical range legible before asking customers to know a SKU.','Networking filters and sourcing guidance coexist with exact-model search.','Business product families are a design reference, not verified Scantop inventory.'),
'casa-momo':('editorial-layouts','Immersive place imagery transitions into distinct, fact-bearing apartment browsing.','An identity-led opening should hand off to scannable specifics.','Retail campaign followed by real equipment records; contact has a sense of place.','Hospitality booking and motion are not imported; captured scroll only.'),
'pda':('editorial-layouts','Architectural imagery and sparse navigation establish a clear spatial hierarchy.','Let one large environment image carry the story before adding controls.','Workplace cutaway stays the focal point with contextual links below.','Custom scrolling and studio-scale typography are not adopted.'),
'polpharma':('enterprise-engineering','Technical subject matter is presented through a controlled corporate narrative and distinct section hierarchy.','Make a complex technical offering intelligible without dashboard decoration.','Services distinguish engagement models, then compact capability disclosures.','No biotech claims or corporate proof transfer; menu timing not tested.'),
'monument':('editorial-layouts','Oversized editorial composition, film-led presentation and unusually persistent navigation.','Contrast can create hierarchy but must be earned by content.','Borrow the confidence to vary composition; reject the theatrical scale and dark/coral conversion.','Film, navigation system, type treatment and entire composition remain proprietary reference only.')}
blocked_pattern=re.compile(r'just a moment|access denied|attention required|403:|404 |page not found|client challenge',re.I)
registry=[]
for r in refs:
 states=r.get('states',[]);text=states[0].get('text','') if states else '';title=states[0].get('title','') if states else ''
 accessible=bool(states and not blocked_pattern.search(title) and 'Error 408' not in text and (len(text)>80 or r['id'] in ['magic-beam','reactbits']))
 if r['id']=='baymard' and not text:accessible=False
 n=notes.get(r['id']);category=n[0] if n else ('component-library' if r['id'] in ['magic-beam','reactbits','21st'] else 'discovery-or-blocked')
 entry={'id':r['id'],'url':r['url'],'date':'2026-12-12','timezone':'Africa/Harare','viewports':[{'width':s['width'],'height':s['height']} for s in states],'status':'Inspected live' if accessible else 'Blocked, incomplete or wrong route','observedInteractions':['Direct navigation','Desktop/mobile resize']+(['Scroll state captured'] if r.get('scrollState') else []),'composition':n[1] if n else ('See component assessment.' if accessible else 'No transferable visual conclusion drawn from the failure page.'),'typographyObserved':states[0].get('fonts',[]) if states else [],'transferablePrinciple':n[2] if n else None,'scantopApplication':n[3] if n else None,'limitations':n[4] if n else r.get('error','Security/blank/404 state; excluded from successful original-site count.'),'reuse':'Reference only. No third-party source, media, complete composition or proprietary font copied. Captures and DOM excerpts are private and untracked.','localEvidence':[f'C:/Users/garah/.codex/visualizations/2026/12/12/01a26bf6-d09d-7461-b69b-484cf4456bf9/scantop-{r["id"]}-{s["width"]}.jpg' for s in states]}
 registry.append(entry)
 if n:
  write('visual-references/'+category+'/'+r['id']+'.md',f'''# {r['id']}
Source: [{r['id']}]({r['url']}) · 12 December 2026 · Edge · 1440×900 and 390×844.

**Observed:** {n[1]} Actual CSS families recorded in [the registry](../../source-registry.json). Interaction scope: direct navigation and responsive observation{'; scrolled state captured' if r.get('scrollState') else ''}.

**Transfer:** {n[2]} Scantop application: {n[3]}

**Limit:** {n[4]} No keyboard, accessibility or motion-compliance inference from a static capture. No source or media reused. Private capture paths are recorded in the registry.
''')
(D/'source-registry.json').write_text(json.dumps({'date':'2026-12-12','methodology':{'repository':'https://github.com/dillan-garahushoma/fibrehoodmastered/tree/main/design-intelligence','inspected':['README.md','HANDOVER.md','research-log.md','source-registry.json','design-systems/composition.md','design-systems/interaction.md','component-library/README.md','motion-library/README.md','experiments/README.md'],'transfer':'Evidence/status distinctions, per-reference limitations, source licensing, isolated source vs adapted-pattern status. No FibreHood identity or acquired code reused.','limitation':'Its exact-source renderer is documented as unrendered. Prior acquired components remain unapproved.'},'references':registry},indent=2),encoding='utf-8')
successful=[r for r in registry if r['id'] in notes and r['status']=='Inspected live']
write('visual-references/README.md',f'''# Live reference index
{len(successful)} original references inspected at desktop and mobile; failure pages are excluded. All attempts and private capture paths are in [source-registry.json](../source-registry.json).

'''+ '\n'.join(f'- [{r["id"]}]({notes[r["id"]][0]}/{r["id"]}.md): {r["url"]}' for r in successful)+'''

The gallery pass reached Awwwards. Recent timed out; Land-book and Lapa were blocked. B&H, Dell and Eaton returned security/access failures; Bang & Olufsen timed out. These are limitations, not reference endorsements. The architecture/enterprise originals Casa Momo, PDA, Polpharma and Monument were followed from the methodology repository’s Awwwards source registry and independently recaptured for this assignment.
''')
write('art-direction/creative-thesis.md','''# Equipment with presence. Engineering with purpose.
The recommended direction makes procurement feel concrete: a product image, a model, a specification and a quotation action. The brand’s technical side is expressed through physical connections and environment imagery, not software-dashboard ornament.

Campaign A is the recommended opening: recognisable supplied hardware, more distinctive grotesk type and both commercial paths in the first frame. Campaign B is a credible architectural alternative, but an illustrative room should never imply a Scantop installation. The broader recommendation is a system, not a mandate to replace the production hero immediately.

The narrative moves from campaign to direct category browsing, genuine equipment, technical expertise, the connected workplace, represented brands, a clear enquiry sequence and an equally weighted final invitation. Dense information belongs in the catalogue and detail view; editorial space belongs around physical imagery. No decorative badges, invented proof metrics, stock claims or repeated app-like selector panels.

One creative owner: the main agent. Independent finish review checks the render; it cannot authorize deployment. The user retains typography, hero, workplace, process and interior approvals.
''')
write('art-direction/colour-system.md','''# Surface and colour roles
| Role | Value | Use |
|---|---|---|
| Reading ground | #FFFDFA | Campaign and long reading surfaces |
| Object field | #FFFFFF | Product images and form controls |
| Stone | #EAE5DC | Closing commercial invitation |
| Titanium | #E9EDEF | Infrastructure and technical artwork |
| Graphite | #23272C | Primary reading and restrained utility contrast |
| Signal red | #E5322A | Diagram emphasis and original artwork |
| Action red | #C4241D | Small white-on-red action labels |
| Secondary text | #555D64 | Supporting content on light surfaces |

Use contrast values in [validation](../validation/validation-report.md). Signal red is not a small white-text action surface. Image-backed text must be checked in the actual crop; colour-pair calculations do not certify it. This remains a predominantly light identity.
''')
write('art-direction/photography.md','''# Photography and material direction
Preserve all supplied originals. Product cards use mapped historical commercial images with complete silhouettes; a missing or conflicting image gets an explicit verification state. A closer gallery crop is labelled as the same source view, not a second photograph.

Campaign A retains the supplied hardware composition. The mobile study tests the existing square hero-main artwork because it keeps the complete equipment grouping legible. Campaign B uses original illustrative architecture. Soft daylight, titanium platforms, graphite hardware and a restrained red cable communicate physical relationships. No generated staff or invented premises.

The old frontage photograph supports a distinct contact experience but is labelled historical; current frontage, shop number and permission require owner confirmation. Service/network artwork remains illustrative. Optimized WebP copies live only in the lab; client originals and production assets remain unchanged.
''')
write('art-direction/visual-grammar.md','''# Visual grammar
Read [the extracted experimental system](../DESIGN.md) for actual tokens. Display is Schibsted Grotesk, operational body is Public Sans, with Manrope and other families visible in the specimen comparison. Headlines are composed around content and crop, not forced into a single size.

Wide desktop header: 40px edge padding; campaign content uses a responsive 20–72px gutter. Low-radius product/form controls, pill campaign actions, visible 3px red focus, understated rules and little elevation. Native dialogs protect focus for mobile navigation, filters, image enlargement and quotes. Ordinary links and native disclosures do the rest.

Direct category access replaces the baseline’s large selection-dependent product stage. Cards serve exploratory browsing; a compact table serves specification-heavy review. The office is focal artwork, followed by readable capability descriptions and explicit commercial links. The mobile exploded study shows one selected object at useful scale.

The only authored sequence is a 1.8-second red process connection that plays once and settles; replay is optional. Reduced motion is static. No scroll interception, autoplay campaigns, ambient loops, WebGL or new runtime library.
''')
scores={'Manrope':[6.8,7.5,8.6,8.7,9.2,10],'Schibsted Grotesk':[8.8,8.9,8.7,8.6,8.0,10],'Instrument Sans':[7.1,8.0,8.9,9.0,9.2,10],'Public Sans':[6.4,7.2,9.4,9.5,9.5,10],'Bricolage Grotesque':[8.7,8.7,7.6,7.6,8.4,10],'IBM Plex Sans':[7.6,7.5,9.1,9.0,8.1,10]};weights=[.25,.2,.2,.15,.1,.1]
scored=[{'family':f,'scores':s,'weighted':round(sum(a*b for a,b in zip(s,weights)),2)} for f,s in scores.items()]
(D/'typography/scorecard.json').write_text(json.dumps({'weights':{'brand':25,'display':20,'productSpecs':20,'mobileForms':15,'performance':10,'licensing':10},'scale':'0–10 subjective comparative judgment grounded in actual specimens, not a user study or benchmark','candidates':scored},indent=2),encoding='utf-8')
write('typography/foundry-research.md','''# Bounded typography survey
21 plausible families were surveyed across primary foundry pages, Fontshare and upstream Google Fonts metadata. See [candidate-registry.json](candidate-registry.json) for sources, retrieved axes/subsets/weight metadata and explicit missing facts. This is not exhaustive coverage.

Söhne, Neue Montreal, ABC Diatype and Suisse Int’l are commercial candidates. Primary pages were reached for three; Neue Montreal returned HTTP 429 and was not retried. No commercial trial was acquired, no fallback is presented as a commercial specimen, and no current client webfont quote is verified. A foundry’s cart, domain/traffic conditions and the client’s ownership must be checked before any purchase; third-party price summaries were not treated as authoritative.

Switzer, General Sans, Satoshi and Cabinet Grotesk were investigated through Fontshare. Their dynamic page responses did not yield a usable specimen/title in the HTML survey. Fontshare’s free-font EULA is a separate licence family; these were not assumed OFL and no files were acquired. They remain discovery candidates, not licensed render evidence.

Thirteen open-source candidates have upstream metadata and OFL notice evidence. Variable axes are recorded from METADATA.pb; static “400” metadata does not mean a variable family has only one weight. The six rendered families use actual downloaded Latin WOFF2 files: Manrope, Schibsted Grotesk, Public Sans, Instrument Sans, Bricolage Grotesque and IBM Plex Sans. New Google CSS requests explicitly cover wght 400–700. Additional upstream width/optical axes are not necessarily included or activated in this subset. No italic specimen is claimed.

Latin subset coverage includes the tested English labels, model identifiers, digits, currency/technical punctuation shown in the specimens. English rendering does not verify complete Shona or Ndebele glyph coverage. Direct WOFF2 binary axis parsing was unavailable because Python’s Brotli extension is missing; upstream metadata, Google CSS ranges and real browser FontFace loading are the evidence used. No dependency was installed to hide that limit.
''')
rows='\n'.join('| '+f+' | '+' | '.join(str(v) for v in scores[f])+f' | {next(r["weighted"] for r in scored if r["family"]==f)} |' for f in scores)
write('typography/selection-report.md',f'''# Typography recommendation
Recommend **Schibsted Grotesk display + Public Sans body**. The display’s compact, slightly unusual rhythm adds character to “Technology. Put to work.” without a decorative tech costume. Public Sans keeps model identifiers, form labels and quantities straightforward. The two new Latin variable files total **73,584 bytes**. Keep Manrope as the low-risk incumbent option; Public Sans alone is the viable new single-family fallback if the client prioritizes one request and uniform task typography.

All six shortlisted families were actually rendered at desktop and mobile in [the specimen laboratory](../experiments/type.html), with identical content, widths and display sizes. The paired-body toggle compares each display against the same Public Sans reading layer. Scores below are design judgments, not statistically measured user preference. Weights: brand 25%, display 20%, product/spec 20%, mobile/forms 15%, payload 10%, licensing/ownership 10%.

| Family | Brand | Display | Product/spec | Mobile/form | Payload | Licence | Weighted /10 |
|---|---|---|---|---|---|---|---|
{rows}

Instrument Sans is efficient and easy to read but less distinctive; it is a credible conservative challenger. Manrope remains familiar and readable but does less to distinguish V2 from the baseline. Public Sans excels at operational reading yet gives the campaign a more institutional voice. Bricolage is memorable but its expressive shapes attract attention away from model/specification scanning. Plex gives model identifiers a convincing technical texture, although using it throughout makes the campaign feel more industrial than desirable.

Actual browser FontFace status is in [capture metrics](../validation/lab-capture-10.json). All six loaded; no commercial font name masks a fallback. Campaign sizes are 88px maximum for A, 48px mobile and 44px narrow, refined against content rather than adopting the mandate’s 112px upper hypothesis. The full six-font comparison itself produced a 0.138 CLS sample at 375px before fonts settled; settled specimen captures are valid, but this comparison page is not a production loading strategy. A production pairing needs explicit preload/subset and fallback-metric validation after approval.

No production font or licence commitment has changed.
''')
write('typography/specimens/README.md','''# Rendered specimens
Run the lab, then open [type.html](../../experiments/type.html). Select a family or compare all six, and toggle Public Sans body pairing. Actual self-hosted files and OFL notices are used. Specimens cover campaign, navigation, names, VA27EHF, ThinkSystem ST50 V2, ambiguous glyphs, numerals, specification tables, quantity, email label, error and paragraphs.

Desktop and all four smaller viewports: [1440](../../validation/captures/typography-1440.jpg), [768](../../validation/captures/typography-768.jpg), [390](../../validation/captures/typography-390.jpg), [375](../../validation/captures/typography-375.jpg), [320](../../validation/captures/typography-320.jpg). These are settled captures, not evidence of zero layout shift during load.
''')
write('component-library/README.md','''# Targeted component decisions
| Source / pattern | Named lab need | Evidence and licence | Decision / rendering status |
|---|---|---|---|
| [Magic UI Animated Beam](https://magicui.design/docs/components/animated-beam) | Process connection / workplace relationships | Live docs captured; upstream MIT repository/source assessed separately. Version cannot be pinned to a package merely from live docs. | No source acquired. Original scoped SVG/CSS path rendered instead; static reduced-motion fallback. |
| [React Bits Split Text](https://reactbits.dev/text-animations/split-text) | Campaign typography | Live route reached but initial content was incompletely rendered; dependency/licence adoption not verified from that capture. | Declined: animated words delay comprehension and add dependencies without a useful state change. No source copied. |
| [21st.dev component catalogue](https://21st.dev/community/components) | Navigation/disclosure / compact catalogue patterns | The attempted accordion URL returned404. Methodology library’s prior observations are secondary evidence, not current source approval. | No source acquired or claimed tested. Native disclosure/dialog chosen. |
| Existing Radix dialog1.3.1 | Production navigation/quote proposal | Installed version verified with npm.cmd ls. Production already uses it; no new source copied. | Read-only architecture reference. Lab uses native dialog with explicit keyboard boundary handling. |
| Original native details/input/select | Service capabilities, filters and forms | Platform APIs; no acquired component licence or dependency. | Rendered and exercised in this laboratory. |
| Original precision SVG + CSS | Process and exploded equipment | Session-authored geometry, client assets with provenance. | Rendered; mobile/static treatments and reduced motion checked. |

No registry source was installed into production or copied from the FibreHood acquired library. “Docs viewed” does not mean “source acquired”, “compiled”, “accessible” or “production approved”. If a future acquired component is chosen, record an immutable upstream revision, exact file URL, complete notice, dependencies, keyboard/reduced-motion gaps and actual local rendering before approval.
''')
write('motion-library/README.md','''# Motion and dependency trade-offs
| Approach | Complexity / payload | Maintenance / accessibility | Cost / lock-in | Decision |
|---|---|---|---|---|
| CSS + SVG | No library request; one1.8s dash-path sequence and short selection/hover transitions | Simple scope; static default content, media-query reduced motion and native controls | Platform-native; original source | Selected for the lab |
| Existing Radix | Already in production dependency graph | Strong modal primitive; preserve installed integration during any approved migration | Open source; React coupling | Preferred production reuse proposal; not modified |
| Motion | Additional React dependency and bundle work | Useful for coordinated state/layout changes; reduced-motion logic still required | Open-source core; version audit needed | Unnecessary for current effects |
| GSAP | Timeline/ScrollTrigger orchestration and extra code | Powerful timelines; cleanup and reduced-motion responsibilities remain | Verify current licence/terms, do not rely on old free/commercial assumptions | No need demonstrated |
| WebGL / 3D runtime | Largest implementation, GPU and fallback burden | Device variance, controls and accessibility need separate design | Engine/tool and hosting complexity | Rejected; layered assets/SVG explain the relationship adequately |

These are architectural trade-offs, not measured bundle-size claims for libraries that were never installed. No Motion, GSAP, Lenis or WebGL dependency is present in the lab. Their mention in the old playbook was not proof of installation.

The process path plays once when the section enters view, settles at its completed state and has an optional replay. Reduced motion removes the animation; every stage stays readable. Image hover is a small scale change. No autoplay hero, marquee, shimmer, counters, sound or scroll interception. The exploded alternative highlights selected equipment without fading everything else to illegibility.
''')
write('asset-intelligence/asset-production-brief.md','''# Asset production brief
| Asset | Purpose / composition | Ratio and safe crop | Material / format / derivatives | Provenance / approval |
|---|---|---|---|---|
| Supplied hardware campaign | Equipment focal group; open reading space left |1672×941; preserve monitor, laptop, rack and cable; source boundary blended in lab | Existing WebP; mobile tests supplied1024-square hero-main | Client source preserved; production approval unchanged |
| Architectural infrastructure study | Make equipment and environment tangible; open wall left, workstation center, rack right |3:2; primary objects within central80%; mobile separates copy from image | Original1536×1024 PNG retained,1536/768 WebP derivatives | Built-in Imagegen; illustrative, not actual premises; pending direction approval |
| Office cutaway | Seven physical capability locations |1672×941 uncropped; normalized original coordinates retained | Supplied1672/960 WebP copies | Conceptual client artwork; no live telemetry implication |
| Exploded systems | Alternative to the room; three equipment layers with connective paths |1200×680 SVG diagram; mobile shows one selected object at useful scale | Original SVG geometry + genuine/representative client image copies | Diagram original; constituent asset rights remain pending |
| Enquiry process | Message → requirements → quotation → approval |1240×240 desktop;360×740 mobile labels beside objects | Original precision SVG; CSS path animation; static reduced motion | Original code-native artwork; no third-party illustration pack |
| Fault-reporting artwork | Device signal being examined |500×330; no essential form information in image | Original SVG; decorative support to the form | Original; usable with imagery removed |
| Premises photograph | Contact page sense of place |Historical4:3; keep building/frontage readable | WebP derivative, original remains in legacy folder | Historical export; current frontage, shop number and publication permission require owner confirmation |

All experimental file names are stable/descriptive. Generated files are distinct from manufacturer/model images. Do not generate fictional SKU imagery. Alt text distinguishes historical product photographs, representative category images and conceptual architecture. Decorative hero imagery is empty-alt because equivalent page content states the proposition; its illustrative caption remains visible. See [provenance.json](provenance.json), [mapping](product-asset-mapping.json) and [generation prompt](image-prompts/architecture.txt).

Derivative optimization changes format/size only. Originals are preserved. Asset approval status is independent of creative direction approval.
''')
prompt='''Use case: stylized-concept. Asset type: illustrative architectural campaign for Scantop IT Solutions isolated design laboratory, never a real installation claim. Create one premium architectural photograph-like CGI image, wide landscape3:2. A quiet contemporary office infrastructure gallery: pale titanium and warm ivory architectural walls, sunlight across brushed aluminum raised plinths, an unbranded black network equipment rack with subtly visible patch panels on the right rear, one slender monitor workstation in foreground center, a fine signal red ethernet cable following an intentional continuous path between them across the floor. Human scale and believable physical connections, no sci-fi, no glowing data particles, no screens with dashboards, no text, no logos, no people. Camera almost frontal, slightly elevated architectural perspective, a large empty wall at left40% for headline. Medium contrast, rich graphite hardware, clean material texture, soft directional daylight, exquisite controlled industrial detail. Equipment is generic conceptual infrastructure, no specific SKU and no manufacturer branding. Keep complete main objects within central80%, avoid objects touching edges. Commercially credible engineering meets desirable hardware. No giant abstract sculptures or decorative grids.'''
# Preserve exact spaces in the original prompt's numeric phrases.
prompt=prompt.replace('landscape3:2','landscape 3:2').replace('left40%','left 40%').replace('central80%','central 80%')
write('asset-intelligence/image-prompts/architecture.txt',prompt)
provenance=[]
legacy=json.loads((D/'asset-intelligence/legacy-asset-manifest.json').read_text(encoding='utf-8'))
for p in sorted(A.iterdir()):
 if not p.is_file():continue
 original=next((m for m in legacy if Path(m['path']).stem==p.stem),None)
 if p.name.startswith('architecture-'):origin='Built-in image_gen__imagegen; original copied to experiments/generated-originals/architecture-original.png';status='Original illustrative experiment; pending client approval';role='Generated architecture, never SKU/premises evidence'
 elif p.suffix=='.woff2':origin='Google Fonts/upstream OFL notice or existing Manrope; see typography/download-evidence.json';status='OFL notices retained';role='Licensed Latin specimen'
 elif original:origin=original.get('source') or 'Client-supplied legacy folder/'+original['path'];status='Historical manufacturer/client asset; publication rights pending';role=original['subject']
 else:origin='Isolated unchanged copy from public/assets; see experiments/prepare.py';status='Existing client asset; no new approval implied';role='Supplied brand/representative artwork'
 item={'file':'experiments/assets/'+p.name,'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'bytes':p.stat().st_size,'origin':origin,'role':role,'approvalStatus':status}
 if p.suffix.lower() in ['.png','.webp','.jpg']:
  with Image.open(p) as im:item.update(width=im.width,height=im.height)
 if p.name.startswith('architecture-'):item['promptFile']='image-prompts/architecture.txt';item['tool']='image_gen__imagegen'
 provenance.append(item)
(D/'asset-intelligence/provenance.json').write_text(json.dumps(provenance,indent=2),encoding='utf-8')
write('licensing/README.md','''# Rights and source handling
The6 rendered fonts are actual OFL files. Their notices are retained here; baseline Manrope’s existing notice was copied unchanged. Google metadata and CSS subset evidence are in typography/. Commercial foundry and Fontshare candidates were not acquired and must not be embedded by fetching files from another site.

Client-supplied legacy/manufacturer images are historical evidence, not automatic permission for a new public campaign. The product mapping identifies uncertain images; those images are quarantined in the visible catalogue. Brand names reflect the supplied business requirements and imply no authorised reseller relationship. No restricted commercial font, paid component or proprietary site code was copied.

Third-party browser screenshots live outside this checkout in the session visualization folder. Raw browser excerpts are ignored by design-intelligence/.gitignore and are local review evidence, not a public deliverable. Client image copies and generated originals are also ignored pending approval. Their manifests, hashes, licence notices and provenance remain reviewable. No files were committed or published.

The architectural study was produced with the built-in Imagegen tool using the exact prompt in asset-intelligence/image-prompts/architecture.txt. The PNG original is preserved in the lab; optimized derivatives are used by the experiment. It is explicitly illustrative. The process and fault artwork are original code-native SVGs.
''')
concepts={
'home':('Campaign A recommended; B retained as architectural alternative.','Campaign, category shortcuts,4 historical featured records, equal-weight technical expertise, workplace, represented brands, original enquiry process, final two-path invitation.','home-a','home-b'),
'products':('Direct browsing with evidence-aware product cards.','Search brand/model/specification, category and category-specific spec filters, result count, supported alphabetical sort, card/table switch, empty/reset state, native mobile filter drawer, immediate quote feedback.','catalogue',None),
'product-detail':('Model evidence and specification before the quote action.','ASUS monitor and Lenovo server use mapped originals. One source view is explicitly labelled; closer crop is not a second gallery photo. Quantity, evidence disclosure, related services and exact IDs.','detail&id=sc-asus-va27ehf','detail&id=sc-lenovo-st50-v2'),
'services':('Architectural engineering opening plus compact capability disclosures.','On-demand and ongoing support presented separately; all8 service areas remain reachable with contextual enquiry intent. Native details replace8 repetitive long chapters.','services',None),
'support':('A fault-centered opening, not a sales form.','Original diagnostic SVG and urgent contact. Step1 captures device, symptoms, timing and optional impact; step2 captures original contact/organisation/preferred fields and optional attachment metadata. Validation preserves data on Back; completion is explicitly unsent.','support',None),
'contact':('An editorial visit/contact experience with a real historical place.','Legacy frontage, supplied contact methods, supplied hours and external directions. No unverified shop number. A narrower form follows the location content, unlike support and procurement.','contact',None),
'enquiry':('A quotation conversation with context visible.','Exact product IDs, quantities and notes alongside the form; service/managed and unlisted equipment contexts retained. Name≥2, description≥10, one valid contact method. Local-only preview confirmation, no POST.','enquiry','enquiry&intent=managed&service=managed')}
for name,(thesis,body,a,b) in concepts.items():
 write('page-concepts/'+name+'.md',f'''# {name.replace('-',' ').title()}
**Direction:** {thesis}

{body}

[Open the prototype](../experiments/prototype.html?view={a}){f' · [Alternative/context](../experiments/prototype.html?view={b})' if b else ''}. Start the local server first. All data and form feedback are experimental; no production route is changed.

Review at1440×900,768×1024,390×844,375×812 and320×812. Captures and measured results are indexed in [validation](../validation/README.md).
''')
write('page-concepts/workplace.md','''# Connected workplace alternatives
Recommend the architectural cutaway: it keeps the existing illustration focal and ties capability selection to a real location. The exploded alternative is useful for a technical/service context, especially with its legible single-object mobile view; it is less effective as the main homepage emotional anchor.

Seven original capability mappings remain: workstations→computers/software+support/licensing; connectivity→networking+network; storage→servers/storage+backup; power→power protection+support; printing→printing+support/network; surveillance→CCTV+surveillance; ongoing support→managed/support. Where the historical registry has no verified individual SKU, links begin a contextual equipment enquiry rather than pretending another category contains that product.

No live telemetry or actual installation is implied. Buttons, clear selected state, a complete text index, contextual descriptions and links provide keyboard/touch/static alternatives. Native browser controls remain available with reduced motion. Cutaway markers retain the original normalized coordinates.
''')
write('asset-intelligence/catalogue-proposal.md','''# Catalogue architecture proposal — approval required
Recommend a static, versioned JSON/TypeScript registry for the initial release. It matches a quotation-led business and avoids treating historical records as live inventory. Every record needs stable ID, slug, category/subcategory, brand, model, title, short description, specifications, image references, source evidence, verification and availability status. Existing22 draft records demonstrate the shape; they are not approved current catalogue.

Validate configurations per item before publishing. Do not overwrite the legacyST50 V2’s two960GB SSD configuration with a different manufacturer variant. Keep the U7-Pro/UAP-AC-PRO, SkyHawk/IRON, Toshiba range/image and RAM range/image conflicts explicit. The legacy ST50 platform is withdrawn per Lenovo Press; ask Scantop what should replace or remain historical.

Proposed migration from scantop-quote-v1: add a version2 envelope and discriminated items `{kind:'product', productId, quantity}` or `{kind:'requirement', legacyKey, name, categorySlug, quantity}`. Preserve notes. Read v1 without destructive rewriting; never silently turn a generic “Business Servers” item intoST50 V2. Display unresolved requirements with their original label and permit enquiry alongside exact models. Validate quantity1–999 and preserve unknown/deleted IDs as labelled requirements rather than dropping a customer list. Copy to a new key only after an approved migration, keep the original recoverable and test reload/backward compatibility before rollout. The lab uses a distinct key and performs no migration.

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

Introduce a CMS only when an identified owner needs frequent editing, approval/version history or richer content workflows. Inventory integration requires a real stock system, supported API and business ownership; neither is evidenced here. This is PhaseC design guidance, not implementation authorization.
''')
write('research-log.md',f'''# Research log —12 December2026
## Source and boundary
Read the170-line creative mandate in full, workspace AGENTS.md, business requirements, agency playbook, DESIGN.md, package manifest, routes, forms, site data, quote persistence and reports/redevelopment-phases-01-03/. Inspected historical desktop/mobile/interaction evidence, then independently recaptured the running baseline at five sizes. Starting tree had an unrelated deletion of NEW-CHAT-KICKOFF-PROMPT.md; it is preserved.

## Reconciliation
The playbook’s TypeScript/Tailwind4/Lenis/Motion/GSAP stack was stale. Actual installed app: React19.3.1, Vite6.4.6, Tailwind3.4.19, TanStack Router1.170.46, Radix dialog1.3.1; JSX source. No new production dependencies installed. Business requirements retain equal supply/service priority. Historical shop numbers13/23 and hours08:00–17:00 vs08:00–16:30 conflict; the lab omits shop number and uses the current requirements’ weekday hours. The old catalogue is historical, not current stock.

## Workflow and blockers
Impeccable context launcher produced no usable context; followed its documented direct-context fallback and read new-work, world, mode, craft-floor, critique rubric, reviewer/documenter references. User’s explicit autonomous A/B mandate superseded intermediate direction/comp approval rounds; final approval remains mandatory. Sites’ local-only path applies: no registration, source synchronization or deployment. Playwright CLI0.1.25 with Microsoft Edge158 was used. modern-web-guidance fetch produced no output beyond30s and was stopped; no silent retries. Initial sandbox Edge launch failed; the browser and isolated localhost server needed approved outside-sandbox launch. Existing production server5173 was reused; lab4178 remained separate.

## Evidence recovery
Inventory70 legacy files/68 images, SHA-256, dimensions, transparency, exact and coarse perceptual duplicate checks. No exact duplicates; one near-duplicate candidate needs human review. Visual contact sheet inspected.22 historical catalogue entries mapped; two uncertain image mappings quarantined. ASUS core monitor specs cross-checked against manufacturer specifications. Lenovo processor/platform cross-check does not approve a current sellable configuration. The live legacy catalogue timed out in both research and browser tools; the dated client export is the catalogue evidence.

## External intelligence
{len(successful)} original live references independently captured at1440 and390, including technology retail, enterprise engineering, editorial and contact UX. See the per-reference registry and actual limitations. Many requested sources were blocked; they are excluded from success counts. Galleries: Awwwards reached, Recent timed out, Land-book and Lapa blocked. Casa Momo/PDA/Polpharma/Monument originals were independently revisited from the methodology registry. Targeted component investigation favored original/native code; no source acquired merely to fill a component quota. Baymard’s attempted page was incomplete in the browser; no inaccessible paid findings or numerical claims used.

## Typography and prototypes
21-family bounded survey,6 actual OFL specimens, identical content at five sizes and single/paired comparison. Neue Montreal returned429; no retry, price or trial claimed. Commercial and Fontshare candidates remain unrendered. Built a dependency-free lab with2 complete campaign sequences,22-entry catalogue, monitor/server detail, exact-ID quotes,2 workplace treatments, original process art,8 services, support/contact/enquiry previews and type specimen controls. Original architecture generated with built-in Imagegen; original and optimized derivatives retained with exact prompt/provenance.

## Critique and iteration
Rejected initial clipped mobile hardware crop; switched to the existing square artwork for a complete equipment group. Corrected capture readiness after detecting65 baseline shots before React mounted; all75 were replaced. Replaced a lazy-image decode wait with eager/decode readiness. Independent finish reviewer returned6 material fixes: workplace relationships/intents, campaign image seam, B action placement, exploded mobile legibility, process extrusion geometry and attached mobile labels. Applied one correction batch and returned recaptures for scoring. A required keyboard check exposed native dialog boundary focus escaping to body; an explicit Tab wrap was added. Animation probe showed the visible mobile path finishes correctly; the original assertion incorrectly sampled the display:none desktop path.

## Status discipline
Actual rendered/tested evidence is in validation/. Performance is local unthrottled observation, not fabricated Lighthouse scoring. Full WCAG compliance, real handset/assistive-technology testing, live form delivery, current catalogue approval and public asset rights remain outside this prototype result. PhaseC–F are not authorized.
''')
print(json.dumps({'originalLiveReferences':len(successful),'attempted':len(refs),'fontSurvey':21,'draftRecords':22,'package':'research documents and provenance written'}))
