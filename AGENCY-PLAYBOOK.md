# Scantop IT Solutions — Agency Playbook & Taste Contract

This playbook governs how all four agency teams (`strategy-team`, `design-team`, `engineering-team`, `quality-team`) design, research, build, and verify the Scantop IT Solutions website.

It works alongside `SCANTOP-PRODUCT-REQUIREMENTS.md` (which remains the authoritative source of business truth).

---

## 1. Anti-Slop Taste Contract (Non-Negotiable)

The client can recognize generic AI-generated templates (Base44, v0, generic SaaS landing pages) immediately. Every visual, structural, and copy decision must reject these tells:

1. **No pointless eyebrow pills or badges**
   - Never drop muted dot-badges like `• IT sales & technical solutions · Harare` above an H1. Establish hierarchy through typographic scale, spacing, and contrast—not decorative pills.
2. **Commanding, deliberate typography**
   - Display headlines must carry visual authority: bold/heavy weight where appropriate, tight display tracking, intentional line breaks, and an unmistakable contrast in scale against body copy.
   - Never rely on default builder/system sans stacks (`Inter` / `Geist` / `Roboto` defaults) as an unstyled fallback. Choose and self-host deliberate display and technical fonts.
3. **Integrated, full-scale visual composition (no timid boxed hero cards)**
   - Do not trap hero imagery inside a small `rounded-2xl` grey card floating in white space on the right, and never place apologetic disclaimer captions directly under the centerpiece visual.
   - Use confident, full-scale imagery that bleeds, spans edge-to-edge, overlaps into the center grid, or grounds the viewport with real lighting, texture, and depth.
4. **Strict CTA discipline (no CTA soup)**
   - Never stack three competing button styles (solid button + outlined button + inline arrow link) in the same hero corner alongside navbar pills. Give each viewport one dominant visual anchor and clear, calm navigation.
5. **No SaaS-app headers or 3-column utility strips**
   - Avoid app-dashboard headers (counter badges, loud warning-red pill CTAs next to cramped dropdowns) and avoid generic 3-column hairline metadata bars pinned below the hero (`Showroom | Opening hours | Sales line`).
6. **Curated motion only — no flashy AI gimmicks**
   - Even with **Lenis**, **GSAP**, **Motion**, **React Bits**, and **21st.dev** available, **ban** neon aurora blobs, floating glass cards, particle storms, hyperspeed grids, and random 3D shapes.
   - Motion must convey physical weight, precision, and editorial pacing—and strictly respect `prefers-reduced-motion`.
7. **Zero generic copy**
   - Ban empty phrases like "revolutionising technology", "empowering the future", or "cutting-edge solutions". Speak with grounded commercial clarity for Zimbabwean SMEs, corporates, and individuals.

---

## 2. Equipped Stack & Libraries

- **Framework:** Vite + React + TypeScript + Tailwind CSS v4
- **Smooth Scrolling:** `lenis` (integrated globally via `requestAnimationFrame`, synced with ScrollTrigger where used, disabled when `prefers-reduced-motion: reduce`)
- **Choreography & Motion:** `motion` and `gsap`
- **Component Registries:**
  - `@react-bits` (`https://reactbits.dev/r/{name}.json` in `components.json`) — cherry-picked via `npx.cmd shadcn@latest add @react-bits/<Component>-TS-TW`
  - `21st.dev` — inspectable live via `playwright-cli.cmd` and installable via `npx.cmd shadcn@latest add <registry-url>` or `npx.cmd @21st-dev/cli`
- **Icons:** `@phosphor-icons/react` + custom SVGs (avoid generic default Lucide icon styling unless a registry component strictly requires it)
- **Self-hosted Fonts:** `@fontsource` / `@fontsource-variable` packages for reliable offline/low-bandwidth rendering

---

## 3. Free Design Research & Component Scouting Workflow (Playwright)

Because paid UI libraries (like Mobbin) are not used on this engagement, teams actively scout real craft and component patterns for free using `playwright-cli.cmd`:

1. **Browse live component registries & studio references:**
   ```powershell
   playwright-cli.cmd open --browser=msedge https://21st.dev
   playwright-cli.cmd snapshot
   playwright-cli.cmd screenshot --filename=ref-21st.png
   playwright-cli.cmd close
   ```
   Also inspect `https://reactbits.dev` and high-craft hardware, industrial, and editorial agency sites to study typography scale, grid proportion, hover physics, and layout rhythm.
2. **Always evaluate references against the Taste Contract** before adopting them—never import a component just because it has flashy animation.
3. **Verify our own builds live** at mobile (`375x812`), tablet (`768x1024`), and desktop (`1440x900`) viewports using `playwright-cli.cmd` and the `chrome-devtools` MCP.

---

## 4. Windows Toolchain Rules

On this Windows workstation, PowerShell execution policy blocks `.ps1` shims (`npm`, `npx`). All agents executing terminal commands MUST use:
- `npm.cmd` (not `npm`)
- `npx.cmd` (not `npx`)
- `playwright-cli.cmd` (not `playwright-cli`)
- When passing URLs with `&` in PowerShell, wrap with `--%` or quote carefully.

Before writing HTML/CSS/client JS, always run `npx.cmd -y modern-web-guidance@latest search "<query>"` first.
