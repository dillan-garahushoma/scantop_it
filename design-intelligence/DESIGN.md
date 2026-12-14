---
name: Scantop creative laboratory — experimental recommendation
description: Premium technology retail with practical enterprise engineering; pending client selection.
colors:
  action-red: "#c4241d"
  signal-red: "#e5322a"
  action-hover: "#a91c17"
  ivory: "#fffdfa"
  white: "#ffffff"
  stone: "#eae5dc"
  titanium: "#e9edef"
  graphite: "#23272c"
  secondary-ink: "#555d64"
  divider: "#d4d5d3"
typography:
  display:
    fontFamily: "Schibsted, Manrope, sans-serif"
    fontSize: "clamp(56px, 6.1vw, 88px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Schibsted, Manrope, sans-serif"
    fontSize: "clamp(32px, 3.6vw, 52px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Schibsted, Manrope, sans-serif"
    fontSize: "25px"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Public, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Public, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 500
rounded:
  control: "3px"
  button: "5px"
  campaign: "50px"
spacing:
  inline-gap: "12px"
  field-gap: "24px"
  section-desktop: "96px"
  section-tablet: "64px"
  section-mobile: "56px"
components:
  button-primary:
    backgroundColor: "{colors.action-red}"
    textColor: "{colors.white}"
    rounded: "{rounded.button}"
    padding: "12px 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
    textColor: "{colors.white}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.graphite}"
    rounded: "{rounded.button}"
    padding: "12px 24px"
    height: "48px"
  button-campaign:
    rounded: "{rounded.campaign}"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.control}"
    padding: "12px 14px"
    height: "49px"
  filter-chip:
    rounded: "{rounded.control}"
    padding: "7px 12px"
    height: "44px"
---

# Design System: Scantop creative laboratory

## Overview

**Creative North Star: "Premium technology retail and enterprise engineering"**

This records the system actually implemented in the isolated Phase A/B laboratory. It is an experimental recommendation for client selection, not an approved replacement for the production design system. The production [DESIGN.md](../DESIGN.md) remains authoritative for the current website.

The work uses desirable physical equipment, restrained grotesk typography and clear commercial actions. Product browsing carries useful information density; service and campaign passages use more room for imagery and explanation. Light surfaces keep specifications and forms readable in ordinary daylight and on small screens.

**Key Characteristics:**

- Real equipment imagery with legible product names and specifications.
- A light material palette, graphite text and deliberate red actions.
- Two visible commercial pathways: equipment supply and technical expertise.
- Native controls, explicit selection states and visible keyboard focus.

## Colors

Warm ivory and stone make the campaign welcoming; white separates product information; cool titanium gives engineering passages a distinct material setting.

### Primary

- **Action red:** Filled primary actions, active capability details, validation errors and focus outlines. The darker action token supports small white labels.
- **Signal red:** The declared brand accent, retained separately from the darker action token.
- **Action hover:** A deeper action surface for pointer feedback.

### Neutral

- **Ivory:** The main reading ground and form/drawer canvas.
- **White:** Product imagery grounds and editable field surfaces.
- **Stone:** Closing conversation sections and quiet tonal separation.
- **Titanium:** Engineering, support and confirmation surfaces.
- **Graphite:** Main text, graphic linework and the laboratory review bar.
- **Secondary ink:** Supporting copy and metadata.
- **Divider:** Product-row boundaries, specification rules and section separation.

**The Purposeful Red Rule.** Red identifies an action, a selected relationship or a problem to correct; it is not scattered as decorative status.

## Typography

**Display Font:** Schibsted Grotesk, self-hosted as `Schibsted`, with Manrope and sans-serif fallbacks.

**Body Font:** Public Sans, self-hosted as `Public`, with Arial and sans-serif fallbacks.

**Character:** The display family gives campaign language a firmer and less interchangeable rhythm. Public Sans carries navigation, forms and detailed procurement information. This pairing is a laboratory recommendation; the six-family specimen page preserves alternatives and the Manrope baseline.

### Hierarchy

- **Display:** The campaign A role uses the frontmatter display token. At tablet size its observed override is 76px; at mobile it is 48px, reducing to 44px below 350px. Other campaign and interior headings have surface-specific scales rather than inheriting the largest display size.
- **Headline:** Section headings use the frontmatter headline token. Mobile section overrides generally sit around 35–37px.
- **Title:** The base title role is supplemented by denser 19–21px product-card names and 23–24px disclosure headings.
- **Body:** Main prose uses the body role, with a maximum measure of 68 characters. Campaign supporting copy grows to 18px on desktop and returns to 16px on mobile.
- **Label:** Forms use the label role. Navigation is 15px on desktop; common secondary metadata is 14px. Smaller laboratory metadata and captions are not the model for task-critical form labels.
- **Numerals:** Specification tables use tabular numerals. Product quantities use native number inputs with explicit minimum and maximum values.

**The Role Before Scale Rule.** Procurement and form text stays readable; campaign scale is not copied into operational controls.

## Layout

The implemented page gutter is a fluid clamp from 20px to 72px. The wider desktop header uses 40px padding; tablet header padding is 28px and mobile is 20px. The logo retains its supplied artwork and moves with those paddings.

Reusable sections use the desktop, tablet and mobile spacing values in the frontmatter. Related controls commonly share a 12px gap; form fields use a 24px rhythm, reduced to 22px on mobile. Major explanatory groups receive more room than their internal labels and controls.

Catalogue results use a 210px desktop filter column beside the main results area. At tablet width the column becomes 170px; below 600px it is replaced by a native modal filter drawer. Cards use three columns on desktop, two at intermediate widths and a single column below 350px. Featured equipment uses four desktop columns and two mobile columns.

Desktop navigation is hidden below 850px. Interior split compositions stack on mobile, with content remaining in the ordinary document reading order. The layout also has an intermediate 1150px adjustment and a narrow 350px adjustment. These are observed breakpoints, not a proposed framework configuration.

**The Direct Reading Rule.** The model, specification, quantity and next action remain near each other; visual composition does not require visitors to remember context from another region.

## Elevation & Depth

The system is flat at rest, with tone, image scale and thin dividers doing most of the separation. Shadows identify temporary overlays and physical locators. Product cards do not gain floating-card shadows.

### Shadow Vocabulary

- **Mega-menu elevation:** `0 18px 28px #23272c1a`; separates the open navigation disclosure from page content.
- **Drawer elevation:** `-10px 0 40px #23272c26`; gives the side modal a clear foreground edge.
- **Locator elevation:** `0 4px 10px #23272c1a`; lifts a workplace location marker above the image.
- **Toast elevation:** `0 6px 18px #23272c33`; distinguishes temporary quotation feedback.

**The Content Ground Rule.** Product information stays on a stable surface; elevation communicates a temporary layer or image location.

## Shapes

Operational fields and filter chips have small, precise corners. Ordinary buttons are slightly softer. Campaign actions use full pills, while navigation and product-information regions remain rectilinear. Pill shape is not applied to every control.

Native image and modal frames remain simple. Borders are thin and neutral except for active/error states. Authored SVG linework uses a consistent stroke vocabulary; the exact process and workplace compositions are separate experiments, not reusable system primitives.

## Components

### Buttons

Primary actions are dark red with white labels. Secondary actions use a transparent surface and graphite outline. Both use a 48px minimum height, centered labels and the frontmatter padding. Smaller product actions remain at least 44px high. Hover transitions take 160ms; keyboard focus uses a three-pixel red outline with a four-pixel offset. Disabled controls use reduced opacity and a non-action cursor.

### Chips

Active catalogue filters use full neutral borders, small corners and text labels. They include a named removal action. Capability and card/table selectors use a red lower rule and programmatic selected state instead of a decorative filled badge.

### Cards / Containers

Product cards are image-and-information structures without an enclosing rounded shell. The image sits on a light neutral field; the copy returns to the reading ground. A lower divider and consistent vertical grouping allow comparison. Names, key specifications and add-to-quote feedback carry the hierarchy.

### Inputs / Fields

Fields have white surfaces, graphite text, a neutral border and compact corners. Labels sit above the field; hints and errors have stable identifiers for `aria-describedby`. Error fields use a stronger red border and `aria-invalid`. The error summary links to the named fields. Input text remains at 16px on mobile.

### Navigation

Desktop navigation uses ordinary links and a button disclosure for product categories. Expanded state is programmatic. The mobile navigation, filters, quotation list and enlarged image use native dialogs with explicit Tab/Shift+Tab focus wrapping and Escape dismissal. The focus guard is removed when its dialog closes. A visible skip link appears on keyboard focus. Search is part of the header on desktop and the mobile menu on small screens.

### Quotation feedback

An add action updates button wording and a temporary toast with a review action. The drawer shows model identity, quantity and removal together. Notes accompany the list into the enquiry preview. This laboratory behavior uses an independent storage key and does not establish a production persistence migration.

### Motion

The main authored moment is a single signal-path transition in the enquiry sequence. It lasts 1.8 seconds with an exponential-style ease-out, settles into a readable final state and can be replayed. Product-image hover scaling and selection transitions are brief. Reduced-motion preference removes animation and transition behavior and keeps the final diagram visible.

## Do's and Don'ts

### Do:

- **Do** preserve the supplied logo and genuine commercial imagery.
- **Do** give equipment and technical services equally clear discovery and enquiry paths.
- **Do** keep model identifiers, specification tables and quantity controls readable at small widths.
- **Do** show historical status, missing evidence and illustrative imagery honestly.
- **Do** retain visible focus, semantic selection and a static reduced-motion presentation.

### Don't:

- **Don't** turn the light identity into a dark-theme conversion.
- **Don't** replace product discovery with decorative widgets or repetitive generic benefit cards.
- **Don't** use invented stock, prices, warranties, partnerships or response-time claims.
- **Don't** make every control a pill or add decorative eyebrow badges.
- **Don't** treat this experimental document as approval to change production.
