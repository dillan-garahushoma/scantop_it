# Validation — actual evidence
**Environment:** Microsoft Edge 158, Windows, localhost static server, unthrottled network/CPU, warm browser cache across samples, reduced motion for settled captures. Loading observations from development capture passes, final affected geometry rechecked. Not Lighthouse or field data.

| Check | Result |
|---|---|
| Baseline route/width combinations |75; all headings mounted, no overflow/missing images/runtime exceptions recorded |
| Selected lab surface/width combinations |75 across 1440×900,768×1024,390×844,375×812,320×812 |
| Final affected render recaptures |25: both campaigns, both workplace treatments and process at all five sizes |
| Static no-script workplace alternative |5 sizes; seven relationships, no scripts, no overflow or missing images |
| Interaction checks |55/55 passed; no recorded runtime exceptions |
| Console / HTTP |14 lab URLs rechecked; no console errors, page exceptions or HTTP failures |
| Fonts |Schibsted/Public loaded in main studies; all 6 actual specimen families loaded |
| Attachments |Over 10MB rejected, unsupported type rejected, allowed small file accepted; memory-only, no upload |
| Keyboard |Menus, Escape/focus restoration, filter dialog and native-modal boundaries checked;12 consecutive quote Tab moves stayed inside |
| Forms |Invalid/filled/preview-complete states; phone-only enquiry accepted; invalid email rejected; no POST requests |
| Motion |Visible process path completes at 1800ms; reduced motion static; no repeating campaign or scroll interception |
| Source syntax |node --check lab.js and isolated npm.cmd run check passed |

These tests target WCAG 2.2 AA mechanics but do not establish full compliance. No real handset, screen reader, switch-control or comprehensive zoom/contrast audit was completed. Mobile clicks are touch-equivalent browser interactions. SVG image hrefs were enumerated, local HTTP failures monitored and rendered captures visually checked. Critical form content remains readable without decorative artwork.

## Measured loading observations
- fcp: min 76.000, median 156.000, max 1144.000 ms
- lcp: min 132.000, median 344.000, max 2328.000 ms
- cls: min 0.000, median 0.002, max 0.138 unitless
- domReady: min 41.100, median 135.600, max 1181.300 ms
- resourceBytes: min 111754.000, median 295923.000, max 771015.000 bytes

Use raw samples in lab-capture-0/5/10.json. Browser caches mean encoded bytes can be0 for cached resources; these are not complete cold-transfer budgets. The six-font specimen comparison had a 0.138 CLS sample at 375px before settling. Main campaign/body pairing loaded correctly, but production fallback metrics/preload strategy need a separate approved implementation pass. No fabricated performance score or field-speed claim is supplied.

## Colour-pair calculations
- Graphite / ivory: 14.79:1.
- Secondary / ivory: 6.6:1.
- White / action red: 5.81:1.
- White / signal red: 4.36:1.
- Graphite / titanium: 12.75:1.

These are flat CSS-pair calculations, not image-background certification. Use the darker red for normal white action text; the signal red’s weaker white contrast explains its decorative/diagram role.

## Readiness corrections
The first baseline pass captured 65 pages before React mounted; those files were overwritten after waiting for visible main headings and decoded eager images. An early lab pass waited indefinitely on lazy-image decode; it was replaced. An outside-click test originally targeted a heading covered by the mega menu; corrected to an unobstructed outside coordinate. The first animation assertion sampled a hidden desktop SVG on mobile; probe confirmed the visible path settled, then the assertion was corrected. The native dialog Shift+Tab escape was real and fixed with an explicit boundary guard. Final results above use corrected checks.

See independent review and verdict, baseline audit, exact mapping evidence and production protection report. Passing these checks is not permission to implement or publish production.
