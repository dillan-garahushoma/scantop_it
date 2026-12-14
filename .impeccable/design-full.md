---
name: Scantop IT Solutions
description: Hardware, with presence; practical technical expertise.
colors:
  action: "#c4241d"
  action-hover: "#a91c17"
  signal: "#e5322a"
  porcelain: "#fffdfa"
  mineral: "#edf0f0"
  support-surface: "#e9edef"
  closing-surface: "#e8e5df"
  equipment-surface: "#f1f0ed"
  expertise-surface: "#f6f3ed"
  product-surface: "#f1f3f3"
  stone: "#eae5dc"
  graphite: "#23272c"
  copy-secondary: "#5c6168"
  catalogue-copy: "#555d64"
  catalogue-line: "#d4d5d3"
  field-border: "#8d959a"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(56px, 6.4vw, 92px)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(40px, 4.7vw, 68px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  section:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(32px, 3.6vw, 52px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  field: "4px"
  utility: "10px"
  campaign: "50px"
  circle: "50%"
spacing:
  action-gap: "12px"
  field-pair-gap: "24px"
  form-gap: "26px"
  campaign-gutter: "clamp(20px, 6vw, 96px)"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.campaign}"
    padding: "12px 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
    textColor: "#ffffff"
  button-outline:
    textColor: "{colors.graphite}"
    typography: "{typography.label}"
    rounded: "{rounded.campaign}"
    padding: "12px 24px"
    height: "48px"
  button-outline-hover:
    backgroundColor: "{colors.graphite}"
    textColor: "#ffffff"
  input:
    backgroundColor: "{colors.porcelain}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.field}"
    padding: "10px 14px"
    height: "48px"
---

# Design System: Scantop IT Solutions

## Overview

**Creative North Star: "Hardware, with presence"**

The approved Campaign A system pairs tangible equipment imagery with clear technical guidance. Porcelain and mineral surfaces, graphite typography and controlled red actions keep the presentation commercially credible. The homepage campaign has deliberate scale; catalogue and enquiry tasks use quieter, familiar controls.

This records the built production system on 13 December 2026. Sources are `src/index.css`, `src/styles/phase-two.css`, the later `src/styles/redevelopment-v2.css`, Tailwind configuration and production components, checked against the 1440px and 390px viewport and section captures in `reports/production-completion-2026-12-13/captures/`. Later CSS overrides determine the shipped roles. PRODUCT.md owns business and release truth.

**Key Characteristics:**

- Light material surfaces with equipment carrying visual depth.
- Schibsted Grotesk headings and Public Sans reading text.
- Rounded campaign actions beside rectangular task controls.
- Preserved equipment and service homepage explorers.

## Colors

Dark signal red marks primary actions; warm and cool neutrals distinguish content without heavy framing. The frontmatter records the reused production values.

### Primary

- **Action red:** primary campaign and form actions, native selected filters and active indicators. Use its darker hover treatment on campaign pills.
- **Signal red:** inherited explorer underlines, selection accents and the existing text-selection treatment. Small white action labels use action red.

### Neutral

- **Porcelain / graphite:** the shared page ground and principal text.
- **Mineral / support surface:** the process narrative, local form notices and support/contact bands.
- **Closing surface:** the final enquiry composition.
- **Equipment / expertise surfaces and stone:** the retained homepage explorers and their selection states.
- **Product surface:** contained catalogue photography and explicit unverified-image placeholders.
- **Secondary copy / catalogue copy / catalogue line / field border:** reading hierarchy, quiet dividers and visible native controls.

**The Action Contrast Rule.** Use the dark action role behind small white action text; keep decorative signal accents separate from that role.

## Typography

Self-hosted Schibsted Grotesk carries heading and display roles; self-hosted Public Sans carries body, controls and forms. Both use sans-serif fallbacks and `font-display: swap`. Manrope remains an available legacy asset, not the active shared type role.

- **Campaign display:** the frontmatter display role is the homepage exception, with a two-line headline. It becomes 76px below 1024px and 48px at 600px and below.
- **Interior headline:** Services, Support and Contact use the headline role, becoming 44px at 767px and below. Catalogue uses `clamp(40px, 4.8vw, 64px)`; its 390px heading is 42px. Product detail uses `clamp(40px, 4.2vw, 58px)`, becoming 43px at 540px and below. Enquiry uses `clamp(38px, 4vw, 58px)`.
- **Section:** process and closing use the section role; interior section headings use `clamp(26px, 2.6vw, 36px)` at weight 600 and line-height 1.15. Preserved explorer headings retain their existing responsive hierarchy.
- **Title:** product cards use the title role, with 20px at 540px and below; process titles use 22px on desktop and 21px on small mobile.
- **Body:** the base role is supplemented by 17–18px introductions and 13–15px specifications, captions, field hints and labels. Paragraph measure is constrained per purpose, typically 36–64ch.
- **Numbers:** quantities, selects and tables use tabular numerals. Labels use sentence case.

**The Campaign Scale Rule.** Reserve the maximum display size for the approved homepage campaign; retain the smaller hierarchy of task pages and explorers.

## Layout

The standard content shell is centered with a maximum outer width of 1240px and horizontal padding of 20px, 32px from 640px and 48px from 1024px. The header spans the viewport with `clamp(20px, 2.8vw, 44px)` gutters; its height is 88px on desktop and 72px below 768px. Campaign, process and closing use the fluid campaign gutter from the frontmatter.

Desktop catalogue uses a 210px native filter sidebar, 40px gap and three product columns. It moves to two columns below 1101px, a filter dialog below 768px, and one product column below 380px. Card/table view, sort and URL-driven search/filter state remain practical procurement controls. The table scrolls inside its region. Detail pages pair a contained image and specifications, then stack below 768px.

Services, Contact and Support have distinct introductory compositions. Forms and direct-contact sidebars stack below 768px; paired form fields become single-column. Campaign mobile separates its heading and adjacent actions from the hardware image. Process artwork changes from a horizontal four-stage diagram to a vertical sequence on small mobile. Closing actions stretch into a vertical pair at 600px and below.

The existing category thumbnail explorer and problem-led services explorer retain their composition, native scrolling, keyboard selection and mobile disclosures. The connected workplace remains the existing production experience; its proposed redesign is deferred and supplies no new system rules.

## Elevation & Depth

Content is predominantly flat: tonal surfaces, one-pixel dividers and the imagery establish separation. The approved process objects contain drawn depth as illustration, not as a general card shadow. The mobile catalogue filter drawer uses its scoped soft shadow (`-10px 0 28px #23272c22`); the retained quote drawer uses Tailwind's `shadow-2xl` (`0 25px 50px -12px rgb(0 0 0 / 0.25)`). Both sit over translucent graphite overlays. Keep modal depth separate from ordinary content.

Motion is short and state-driven: campaign pills transition color in 160ms; retained explorer selection settles in 380ms; the explicit desktop process replay draws the connection over 1.7s. There is no autoplay or scroll interception. Reduced-motion rules remove animations and smooth scrolling.

## Shapes

Campaign and header enquiry actions use pill ends; circular icon controls are at least 44px. Catalogue images and section bands are rectangular and flat. Native form inputs use the field radius; selects and quantity controls use 3–4px corners. Existing utility buttons retain their 10px radius. Do not turn these distinct roles into a universal pill or rounded card treatment.

## Components

- **Navigation:** original client logo, Products/Services click disclosures, search, quote access and enquiry action. Desktop disclosures dismiss on outside click, Escape and focus leave. Mobile navigation uses Radix Dialog for modal semantics and focus handling.
- **Actions:** campaign primary and outline variants use the frontmatter roles, a one-pixel border and minimum height rather than a fixed clipped height. Mobile campaign pills reduce padding and type size. Utility catalogue and summary actions retain the existing smaller rounded rectangle; text links use underline or directional SVG feedback. Visible keyboard focus uses a two-pixel graphite outline with two-pixel offset; native fields retain their scoped focus treatment.
- **Catalogue:** native radios, checkboxes, selects and a rectangular search input; three/two/one-column image-led cards or a specification table. Product photographs use `object-fit: contain`; missing or mismatched imagery stays visibly unverified. Cards have a bottom divider instead of a floating panel. Details expose specifications, image/crop controls, source evidence, quantity and exact-product quote actions.
- **Quote review:** exact products and quantities, editable notes and explicit legacy requirement labels. The persistent quote list opens in a Radix dialog; mobile exposes a review bar when it has items. Counts use tabular numerals and adjustment controls keep usable touch targets.
- **Service disclosures:** native `details`/`summary` rows with a quiet divider, Schibsted title and inline SVG disclosure indicator. Expanded content includes a labelled illustrative image, scope, preparation guidance and enquiry/equipment links. Anchor navigation opens the corresponding disclosure.
- **Forms:** persistent labels, required/optional text, hints and inline errors; invalid submission focuses a linked error summary. Review focuses an explicitly **unsent** summary with Edit, Copy and Save actions. The mineral delivery notice remains visible. Local review has no send receipt, upload or booking state; direct contact alternatives remain available.
- **Imagery:** preserve original logo, `hero-main.png`, category/service assets and other client originals in `public/assets/`. Approved campaign and editorial derivatives supplement them. Label representative equipment and illustrative service/architecture scenes; do not present these as verified staff or premises photographs.

## Do's and Don'ts

### Do:

- **Do** preserve client imagery and the existing homepage explorer behaviour.
- **Do** use the active Schibsted Grotesk/Public Sans roles and measured interior hierarchy.
- **Do** keep native procurement controls, visible focus and keyboard/modal semantics.
- **Do** distinguish representative imagery, historical catalogue evidence and unsent local reviews.

### Don't:

- **Don't** generalize the campaign's display scale to task pages or add theatrical black section slabs.
- **Don't** replace familiar service or catalogue tasks with decorative interaction.
- **Don't** invent stock, price, response-time or delivery-success states.
- **Don't** treat the deferred workplace concept or delivery infrastructure as shipped design patterns.
