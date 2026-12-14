# Magic UI Animated Beam — source assessment
Exact source: https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/animated-beam.tsx
Source blob SHA: 3b2e9cb5363398f63a529ae5c2d8a2c1ecf4a55f. This identifies fetched content, not a package release or commit.
Licence: [MIT notice](https://github.com/magicuidesign/magicui/blob/main/LICENSE.md), blob 30efc351ba9c469535dc012930ba6ee30c23f957, copyright Magic UI. Read 12 December 2026. No component source was saved into the project.

Verified source dependencies: React hooks/types, motion/react and a local cn helper. ResizeObserver recomputes SVG endpoints. Defaults are5-second duration and infinite repeat; no useReducedMotion branch appears in the inspected source. It creates SVG gradients and a motion.linearGradient, not a live network monitor. Adopting it would require dependency/version pinning, endpoint resize/scroll tests, reduced-motion/static behavior and honest diagram semantics.

Named purpose considered: workplace relationships and enquiry-process connection. Decision: original CSS/SVG is adequate and locally rendered, with a bounded1.8-second sequence and static fallback. Library source remains an inspected, unacquired candidate; live docs/demos do not validate an integration.
