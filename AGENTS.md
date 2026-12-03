# Scantop IT Solutions — Workspace Rules

## 1. Visual Restraint Over Exaggeration
- Avoiding generic "AI slop" means precision, clarity, and commercial credibility—never theatrical exaggeration.
- Keep typography scales, whitespace, and color contrast measured and proportionate. Do not push headlines to extreme oversized scales or alternate heavy black slabs unless the client explicitly asks for high-drama contrast.
- Never replace clean, scannable product/service layouts with complex interactive widgets solely to look "different."

## 2. Incremental Refinement Before Wholesale Redesign
- When working from an existing baseline UI, fix specific identified flaws (such as removing redundant eyebrow labels, tightening spacing, or refining typography) rather than throwing away the layout wholesale without explicit sign-off on the exact visual scale.
- Always preserve client-supplied imagery in `public/assets/` (`scantop-logo.png`, `hero-main.png`, `categories/*.png`, `services/*.png`) and verify all images load in the live browser.

## 3. Fast-Fail & Immediate Delay Reporting
- Never let a slow install, stalled network fetch, or quota/rate-limit error (`429 RESOURCE_EXHAUSTED`) sit silently in the background.
- Set short command notification timeouts (`<= 30s–45s`) and `--fetch-timeout=15000 --prefer-offline` on package installs. If any command stalls past 30s, any subagent hits `429`, or a server restart interrupts tasks, report the exact blocker immediately instead of chaining silent retries.

## 4. Standalone Stack & Windows Toolchain
- Keep the site 100% free of Base44 (`@base44/*`, `base44:*`) and Cloudflare worker coupling.
- On this Windows workstation, always run `npm.cmd`, `npx.cmd`, and `playwright-cli.cmd --browser=msedge`.
