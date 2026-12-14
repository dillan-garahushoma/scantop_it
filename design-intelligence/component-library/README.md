# Targeted component decisions
| Source / pattern | Named lab need | Evidence and licence | Decision / rendering status |
|---|---|---|---|
| [Magic UI Animated Beam](https://magicui.design/docs/components/animated-beam) | Process connection / workplace relationships | Live docs captured; upstream MIT repository/source assessed separately. Version cannot be pinned to a package merely from live docs. | No source acquired. Original scoped SVG/CSS path rendered instead; static reduced-motion fallback. |
| [React Bits Split Text](https://reactbits.dev/text-animations/split-text) | Campaign typography | Live route reached but initial content was incompletely rendered; dependency/licence adoption not verified from that capture. | Declined: animated words delay comprehension and add dependencies without a useful state change. No source copied. |
| [21st.dev component catalogue](https://21st.dev/community/components) | Navigation/disclosure / compact catalogue patterns | The guessed accordion route returned404; root catalogue discovery reached the [actual image accordion](21st-image-accordion.md) and its immutable preview. Source is account-gated, licence not visible; preview exposes no native panel buttons. | No source acquired or claimed tested. Native disclosure/dialog chosen; actual live preview documented. |
| Existing Radix dialog1.3.1 | Production navigation/quote proposal | Installed version verified with npm.cmd ls. Production already uses it; no new source copied. | Read-only architecture reference. Lab uses native dialog with explicit keyboard boundary handling. |
| Original native details/input/select | Service capabilities, filters and forms | Platform APIs; no acquired component licence or dependency. | Rendered and exercised in this laboratory. |
| Original precision SVG + CSS | Process and exploded equipment | Session-authored geometry, client assets with provenance. | Rendered; mobile/static treatments and reduced motion checked. |

No registry source was installed into production or copied from the FibreHood acquired library. “Docs viewed” does not mean “source acquired”, “compiled”, “accessible” or “production approved”. If a future acquired component is chosen, record an immutable upstream revision, exact file URL, complete notice, dependencies, keyboard/reduced-motion gaps and actual local rendering before approval.

Detailed current source assessment: [Animated Beam](magicui-animated-beam.md); [21st image accordion](21st-image-accordion.md).
