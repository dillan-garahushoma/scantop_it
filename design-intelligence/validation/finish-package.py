from pathlib import Path
import json,re,hashlib,subprocess,statistics
R=Path(__file__).resolve().parents[2];D=R/'design-intelligence';V=D/'validation'
def write(path,t):p=D/path;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(t.strip()+'\n',encoding='utf-8')
def parse(p):
 t=p.read_text(encoding='utf-8-sig');m=re.search(r'### Result\s*\n(.*?)\n### ',t,re.S)
 if not m:raise RuntimeError('No completed result in '+str(p))
 return json.loads(m[1])
for name in ['interactions-results','quality-results','static-fallback-results','baseline-interaction','state-probe','verdict-recapture']:
 r=parse(V/(name+'.txt'));(V/(name+'.json')).write_text(json.dumps(r,indent=2),encoding='utf-8')
interactions=json.loads((V/'interactions-results.json').read_text());quality=json.loads((V/'quality-results.json').read_text());baseline=json.loads((V/'baseline-results.json').read_text());recap=json.loads((V/'verdict-recapture.json').read_text());fallback=json.loads((V/'static-fallback-results.json').read_text())
metrics=[]
for batch in [0,5,10]:metrics.extend(json.loads((V/f'lab-capture-{batch}.json').read_text())['results'])
metricSummary={}
for name in ['fcp','lcp','cls','domReady','resourceBytes']:
 vals=[m[name] for m in metrics if isinstance(m.get(name),(int,float))];metricSummary[name]={'min':min(vals),'median':statistics.median(vals),'max':max(vals)}
summary={'baselineCases':len(baseline['results']),'labCases':len(metrics),'finalAffectedRecaptures':len(recap['results']),'staticFallbackCases':len(fallback),'interactionPasses':interactions['passed'],'interactionTotal':interactions['total'],'labOverflow':sum(m['overflow'] for m in metrics),'labMissingImages':sum(len(m['images']) for m in metrics),'consoleErrors':quality['consoleErrors'],'runtimeErrors':quality['runtimeErrors'],'httpFailures':quality['httpFailures'],'attachments':quality['attachment'],'metrics':metricSummary,'conditions':'Microsoft Edge158, Windows, localhost static server, unthrottled network/CPU, warm browser cache across samples, reduced motion for settled captures. Loading observations from development capture passes, final affected geometry rechecked. Not Lighthouse or field data.'}
(V/'validation-summary.json').write_text(json.dumps(summary,indent=2),encoding='utf-8')
def luminance(h):
 c=[int(h[i:i+2],16)/255 for i in [1,3,5]];return sum(w*(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4) for w,v in zip([.2126,.7152,.0722],c))
pairs=[('Graphite / ivory','#23272C','#FFFDFA'),('Secondary / ivory','#555D64','#FFFDFA'),('White / action red','#FFFFFF','#C4241D'),('White / signal red','#FFFFFF','#E5322A'),('Graphite / titanium','#23272C','#E9EDEF')]
ratios=[{'pair':n,'foreground':a,'background':b,'ratio':round((max(luminance(a),luminance(b))+.05)/(min(luminance(a),luminance(b))+.05),2)} for n,a,b in pairs]
(V/'contrast.json').write_text(json.dumps(ratios,indent=2),encoding='utf-8')
write('validation/validation-report.md',f'''# Validation — actual evidence
**Environment:** {summary['conditions']}

| Check | Result |
|---|---|
| Baseline route/width combinations |75; all headings mounted, no overflow/missing images/runtime exceptions recorded |
| Selected lab surface/width combinations |75 across1440×900,768×1024,390×844,375×812,320×812 |
| Final affected render recaptures |25: both campaigns, both workplace treatments and process at all five sizes |
| Static no-script workplace alternative |5 sizes; seven relationships, no scripts, no overflow or missing images |
| Interaction checks |{interactions['passed']}/{interactions['total']} passed; no recorded runtime exceptions |
| Console / HTTP |14 lab URLs rechecked; no console errors, page exceptions or HTTP failures |
| Fonts |Schibsted/Public loaded in main studies; all6 actual specimen families loaded |
| Attachments |Over10MB rejected, unsupported type rejected, allowed small file accepted; memory-only, no upload |
| Keyboard |Menus, Escape/focus restoration, filter dialog and native-modal boundaries checked;12 consecutive quote Tab moves stayed inside |
| Forms |Invalid/filled/preview-complete states; phone-only enquiry accepted; invalid email rejected; no POST requests |
| Motion |Visible process path completes at1800ms; reduced motion static; no repeating campaign or scroll interception |
| Source syntax |node --check lab.js and isolated npm.cmd run check passed |

These tests target WCAG2.2AA mechanics but do not establish full compliance. No real handset, screen reader, switch-control or comprehensive zoom/contrast audit was completed. Mobile clicks are touch-equivalent browser interactions. SVG image hrefs were enumerated, local HTTP failures monitored and rendered captures visually checked. Critical form content remains readable without decorative artwork.

## Measured loading observations
'''+ '\n'.join(f'- {n}: min{v["min"]:.3f}, median{v["median"]:.3f}, max{v["max"]:.3f} '+('bytes' if n=='resourceBytes' else 'unitless' if n=='cls' else 'ms') for n,v in metricSummary.items())+'''

Use raw samples in lab-capture-0/5/10.json. Browser caches mean encoded bytes can be0 for cached resources; these are not complete cold-transfer budgets. The six-font specimen comparison had a0.138CLS sample at375px before settling. Main campaign/body pairing loaded correctly, but production fallback metrics/preload strategy need a separate approved implementation pass. No fabricated performance score or field-speed claim is supplied.

## Colour-pair calculations
'''+ '\n'.join(f'- {r["pair"]}: {r["ratio"]}:1.' for r in ratios)+'''

These are flat CSS-pair calculations, not image-background certification. Use the darker red for normal white action text; the signal red’s weaker white contrast explains its decorative/diagram role.

## Readiness corrections
The first baseline pass captured65 pages before React mounted; those files were overwritten after waiting for visible main headings and decoded eager images. An early lab pass waited indefinitely on lazy-image decode; it was replaced. An outside-click test originally targeted a heading covered by the mega menu; corrected to an unobstructed outside coordinate. The first animation assertion sampled a hidden desktop SVG on mobile; probe confirmed the visible path settled, then the assertion was corrected. The native dialog Shift+Tab escape was real and fixed with an explicit boundary guard. Final results above use corrected checks.

See independent review and verdict, baseline audit, exact mapping evidence and production protection report. Passing these checks is not permission to implement or publish production.
''')
write('validation/baseline-audit.md','''# Baseline visual and commercial audit
Read the prior phase report and desktop/mobile/interaction captures, inspected source and independently captured the running site. Corrected75-route/width matrix: homepage, product index,9 categories, services, support, contact and enquiry across five sizes. Quote drawer additionally captured at1440 and375 with isolated-profile storage restored. Route, heading, font and image evidence: baseline-results.json.

| Route / area | Evidence | Severity / kind | Proposed response |
|---|---|---|---|
| /products + category routes | Source and live pages contain generic product types rather than the old catalogue’s individual models | High verified commercial limitation, not a regression bug | Versioned evidence-backed model catalogue; prototype uses22 historical records |
| Product/category imagery | Category compositions represent ranges; no individual model gallery/spec records | High discoverability limitation | Real mapped images, model identifiers, specs and honest missing-image states |
| Home product stage | One selected category owns the large stage; other product detail needs selection | Medium creative hypothesis | Direct category shortcuts and featured real records; retain familiar category navigation |
| Home service explorer | Customer-problem selection controls detail; strong imagery is present | Medium creative hypothesis | Give services a different editorial treatment and visible direct capability links |
| /services |8 long anchored chapters repeat the same broad structure | Medium verified structural fact; perceived fatigue is hypothesis | Compact disclosures with all capabilities and specific enquiry intents |
| Home typography/header |Manrope foundation is readable; logo aligns inside a centered container | Medium creative opportunity | Compare actual type families and40px left-edge header padding; no production change |
| Support/contact/enquiry | Shared neutral structure and long forms; existing support asks contact before fault detail | Medium verified structure; friction is hypothesis | Distinct page composition and fault-first progressive disclosure, preserving fields |
| Enquiry completion | EnquiryForm says received/recorded while enquiry-transport has empty endpoint and email-app fallback | High source-verified feedback mismatch; no real submission performed | Future delivery-dependent confirmation; lab explicitly previews unsent state |
| Support attachment | Existing code stores filename/size metadata, not an actual upload | High verified delivery limitation | Label metadata honestly and design future transport only after authorization |
| Contact map | Prior report records blank embed; live full-page capture includes map area | Medium third-party rendering limitation | Useful external directions and premises context; do not depend on embedded map |
| Contact facts | Legacy export conflicts on shop13/23 and weekday closing17:00/16:30 | High data issue | Current business requirements take precedence; omit unverified shop number, flag owner review |
| Quote drawer | Existing generic type key/category/quantity/notes model, Radix dialog; read-only source and live captures | High architecture consideration, no verified persistence defect | Exact product IDs plus a non-destructive legacy requirement adapter proposal |
| All required widths | Corrected75 captures show no horizontal overflow or failed decoded images | Pass within tested matrix | Retain this baseline standard; avoid claiming a defect simply to justify redevelopment |
| Workplace | Existing original7 coordinates/relationship data, responsive WebP and selection controls | Existing strength | Keep the focal illustration, compare an exploded alternative and preserve mappings |
| Motion/contrast | Baseline already uses short, reduced-motion-aware transitions and dark action red | Existing strength | Preserve restraint; new process motion must explain the sequence and settle |

Representative before/after comparison: [desktop](baseline-versus-lab-1440.jpg), [mobile](baseline-versus-lab-390.jpg). A baseline limitation is not permission to change production; these observations only motivate the laboratory.
''')
write('validation/README.md','''# Evidence index
- [Validation report](validation-report.md) · [machine summary](validation-summary.json)
- [Baseline audit](baseline-audit.md) · [baseline matrix](baseline-results.json)
- [Interaction results](interactions-results.json) · [console/HTTP/attachment checks](quality-results.json)
- [Final affected recaptures + mappings](verdict-recapture.json) · [static fallback](static-fallback-results.json)
- [Independent initial review](independent-review.md) · [scored correction verdict](independent-verdict.md)
- [Production and original protection](protection-report.json) · [exact file manifest](../file-manifest.json)
- [Desktop comparison](baseline-versus-lab-1440.jpg) · [mobile comparison](baseline-versus-lab-390.jpg)
- [1440 review sheet](review-sheet-1440.jpg) · [768](review-sheet-768.jpg) · [390](review-sheet-390.jpg) · [375](review-sheet-375.jpg) · [320](review-sheet-320.jpg)

Full-page original-work captures are in captures/. Names: home-a,home-b,catalogue,monitor,server,workplace,exploded,process,services,support,contact,enquiry,managed,typography,review + required width; -viewport suffix is the settled opening viewport. state-* files show meaningful interactions. baseline/ contains independently recaptured production routes and drawer states. Third-party screenshots are outside this checkout; do not publish raw reference excerpts or private captures.
''')
write('README.md','''# Scantop V2 — creative review package
PhaseA design intelligence and PhaseB creative laboratory. **Ready for direction review; production implementation remains unapproved.**

Start from the repository root:
```powershell
python design-intelligence/experiments/server.py
```
Open [the interactive review](http://127.0.0.1:4178/index.html). No package installation or production build is needed. If the retained preview is already running, use the URL directly; a second server on4178 will report the occupied port.

- [Handover and approval choices](HANDOVER.md)
- [Research log](research-log.md) · [source registry](source-registry.json) · [live-reference notes](visual-references/README.md)
- [Creative thesis](art-direction/creative-thesis.md) · [colour](art-direction/colour-system.md) · [photography](art-direction/photography.md) · [visual grammar](art-direction/visual-grammar.md)
- [Typography recommendation](typography/selection-report.md) · [21-family survey](typography/candidate-registry.json) · [specimens](typography/specimens/README.md)
- [Legacy inventory](asset-intelligence/legacy-asset-manifest.json) · [draft catalogue](asset-intelligence/draft-product-registry.json) · [mapping](asset-intelligence/product-asset-mapping.json) · [catalogue/migration proposal](asset-intelligence/catalogue-proposal.md)
- [Asset brief](asset-intelligence/asset-production-brief.md) · [provenance](asset-intelligence/provenance.json) · [licensing](licensing/README.md)
- [Component decisions](component-library/README.md) · [motion trade-offs](motion-library/README.md) · [experimental system](DESIGN.md)
- [Validation and screenshots](validation/README.md) · [exact files](file-manifest.json)

Prototypes: [A](http://127.0.0.1:4178/prototype.html?view=home-a), [B](http://127.0.0.1:4178/prototype.html?view=home-b), [catalogue](http://127.0.0.1:4178/prototype.html?view=catalogue), [type](http://127.0.0.1:4178/type.html), [static workplace](http://127.0.0.1:4178/workplace-static.html). Every experiment is linked from the review index; page concepts are in page-concepts/.

All newly delivered work is under design-intelligence/. Originals and production files are preserved. No commit, push, deployment or real enquiry was performed. Private/client image copies and raw third-party research evidence are deliberately ignored pending publication rights; see their manifests and the local paths in the handover.
''')
write('HANDOVER.md','''# Scantop V2 — PhaseA/B handover
Prepared12 December2026 · Africa/Harare. Stop at the creative approval gate. This package demonstrates a proposed experience; it does not approve production rollout.

## Open and use the laboratory
From C:\\Users\\garah\\Downloads\\scantop project\\scantop_it:
```powershell
python design-intelligence/experiments/server.py
```
Open [Creative review](http://127.0.0.1:4178/index.html). The server is a separate standard-library Python process on4178; production remains on its existing5173 server. The prepared workspace runs without frontend package installation. Asset preparation scripts use the already available Pillow; they are not required merely to view the delivered lab.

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

Validation:75 baseline and75 selected lab route/viewport cases, five required sizes,25 final affected recaptures, five static fallback captures;55/55 interaction checks. Console/HTTP, font loading, keyboard, Escape, quote changes, forms, attachments and reduced motion were actually checked. [Raw results and limits](validation/validation-report.md). Independent reviewer requested6 material fixes and scored all6 resolved; its **ship** disposition is scoped to those corrections for creative review, not a production release. [Initial review](validation/independent-review.md) and [verdict](validation/independent-verdict.md).

## Known gaps and approval issues
- Historical entries are not a current sellable catalogue. The U7-Pro image name points toward UAP-AC-PRO; SkyHawk points at an IronWolf image. Those exact-model images are quarantined. Toshiba range/image and RAM range/image evidence conflict. Some records are families, not SKUs; the Dell image is missing. The ST50 V2 platform is withdrawn according to Lenovo Press. Request current product list, exact configurations and better-resolution originals where needed.
- No commercial font trial was acquired. Neue Montreal’s primary page returned429 and was not retried. Other commercial costs, domains, traffic terms and client ownership remain unverified. Six actual OFL families render; no fallback masquerades as a licensed trial. The all-font comparison’s375px loading sample had0.138CLS; production preload/subset/fallback metrics remain implementation work.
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
1. PhaseC: owner verifies catalogue, images and availability treatment; implement approved record architecture and v1 requirement compatibility with saved-list safeguards.
2. PhaseD: implement the chosen homepage/header/type direction, retaining source assets and equal supply/service pathways; validate first viewport, mobile crops and loading.
3. PhaseE: implement approved interiors and contextual enquiry/quote paths; choose and test real form/attachment delivery and reconcile privacy text.
4. PhaseF: accessibility, handset/AT, performance and delivery validation; business sign-off; only then consider authorized commit/push/deployment.

## File boundary and private evidence
[Protection report](validation/protection-report.json) compares SHA-256 hashes of production source/assets and root configuration against the starting working tree, checks all70 legacy originals and compares outside-lab Git status. The unrelated pre-existing deletion NEW-CHAT-KICKOFF-PROMPT.md is preserved. [Exact delivered file manifest](file-manifest.json) identifies every file and private/ignored status. No production code, dependency, route, style, quote persistence or documentation was changed.

Third-party captures: C:/Users/garah/.codex/visualizations/2026/12/12/01a26bf6-d09d-7461-b69b-484cf4456bf9/scantop-*.jpg. They remain outside tracked files. Raw browser excerpts, client image copies, contact sheet and generated originals are local/ignored pending rights. Originals are preserved in C:/Users/garah/Downloads/scantop project/old-site-assets and production public/assets/.

**Approval gate:** PhaseA/B complete as a creative review package. No authorization for PhaseC–F is inferred from the independent review or this recommendation.
''')
# Meaningful subjects for opaque legacy filenames, backed by the inspected contact sheet/export.
manifest=json.loads((D/'asset-intelligence/legacy-asset-manifest.json').read_text(encoding='utf-8'))
subjects={'71G4oiAPpxL':'ASUS VA27EHF legacy monitor photograph','LD0006028466_0006028636':'Samsung27-inch legacy monitor photograph; exact model unknown','LN16617380':'Lenovo ThinkSystem ST250 V2 historical server image','IRON':'Seagate IronWolf-labelled drive image; conflicts with SkyHawk listing','EXS':'Seagate Exos enterprise drive photograph','CDY':'Cudy R700 wired VPN router photograph','AFRI':'Compatible toner cartridge packaging and cartridge','abb':'Absolute brand wordmark','2':'Sophos ransomware-statistic promotional artwork; claim not adopted','c20_black_non-touch':'Legacy all-in-one desktop image; no exact current SKU verified','20200309_102655':'Historical Belvedere shopping-centre/frontage photograph','20221012_155127':'Historical technician-at-wall-rack photograph; identity/permission unverified','IMG_20250224_123307':'Historical installation/technician photograph; identity/permission unverified','Network':'Historical network rack and cabling photograph','rk':'Historical technician on ladder photograph; identity/permission unverified','SCAN-WEB':'Historical Scantop wordmark artwork','manifest':'Client-supplied legacy image provenance manifest','OLD_SCANTOP-WEBSITE-CONTENT':'Dated legacy website content export and historical product/configuration evidence'}
for m in manifest:
 stem=Path(m['path']).stem
 if stem in subjects:m['subject']=subjects[stem]
 elif stem.startswith('cyber-security'):m['subject']='Legacy technical/security service illustration or icon; see contact sheet'
(D/'asset-intelligence/legacy-asset-manifest.json').write_text(json.dumps(manifest,indent=2),encoding='utf-8')
# Protect the actual starting working tree, not merely HEAD.
changed=[];checked=0
for row in json.loads((V/'production-start-hashes.json').read_text(encoding='utf-8-sig')):
 p=R/row['path'];checked+=1
 if not p.exists() or hashlib.sha256(p.read_bytes()).hexdigest().upper()!=row['sha256']:changed.append(row['path'])
for row in json.loads((V/'root-start-hashes.json').read_text(encoding='utf-8-sig')):
 p=Path(row['Path']);checked+=1
 if not p.exists() or hashlib.sha256(p.read_bytes()).hexdigest().upper()!=row['Hash']:changed.append(str(p))
legacyChanged=[]
for row in manifest:
 p=R.parent/'old-site-assets'/row['path']
 if not p.exists() or hashlib.sha256(p.read_bytes()).hexdigest()!=row['sha256']:legacyChanged.append(row['path'])
status=subprocess.run(['git','status','--porcelain=v1'],cwd=R,capture_output=True,text=True,check=True).stdout.splitlines();outside=[s for s in status if not s[3:].replace('\\','/').startswith('design-intelligence/')];start=(V/'starting-git-status.txt').read_text(encoding='utf-8-sig').splitlines();outsideSame=outside==start
report={'date':'2026-12-12','productionAndRootFilesHashed':checked,'changedProductionFiles':changed,'legacyFilesHashed':len(manifest),'changedLegacyOriginals':legacyChanged,'startingOutsideLabGitStatus':start,'finalOutsideLabGitStatus':outside,'outsideLabStatusPreserved':outsideSame,'productionUnchangedFromStartingWorkingTree':not changed and not legacyChanged and outsideSame,'temporaryCliErrorArtifact':'A206-byte error log accidentally created by inline Windows CLI quoting was inspected and removed; no residual root artifact. File-based browser scripts used thereafter.','commitPushDeploy':'Not performed'}
(V/'protection-report.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
if not report['productionUnchangedFromStartingWorkingTree']:raise RuntimeError('Protection check failed: '+str(report))
print(json.dumps({'summary':summary,'protection':report},indent=2))
