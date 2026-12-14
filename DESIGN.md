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

<!-- impeccable:design-map -->
Name: Scantop IT Solutions
Colors: primary: action #c4241d; neutral: porcelain #fffdfa; primary: action-hover #a91c17; primary: signal #e5322a; neutral: mineral #edf0f0; neutral: support-surface #e9edef (+10 more in the sidecar)
Fonts: Schibsted Grotesk (display, headline, section, title); Public Sans (body, label)
Type sizes: display clamp(56px, 6.4vw, 92px), headline clamp(40px, 4.7vw, 68px), section clamp(32px, 3.6vw, 52px), title 21px, body 16px, label 15px
Spacing: action-gap 12px, field-pair-gap 24px, form-gap 26px, campaign-gutter clamp(20px, 6vw, 96px)
Radius: field 4px, utility 10px, campaign 50px, circle 50%
North Star: "Hardware, with presence"
Rules:
- The Action Contrast Rule. Use the dark action role behind small white action text; keep decorative signal accents separate from that role.
- The Campaign Scale Rule. Reserve the maximum display size for the approved homepage campaign; retain the smaller hierarchy of task pages and explorers.
Don't:
- Don't generalize the campaign's display scale to task pages or add theatrical black section slabs.
- Don't replace familiar service or catalogue tasks with decorative interaction.
- Don't invent stock, price, response-time or delivery-success states.
- Don't treat the deferred workplace concept or delivery infrastructure as shipped design patterns.
Do:
- Do preserve client imagery and the existing homepage explorer behaviour.
- Do use the active Schibsted Grotesk/Public Sans roles and measured interior hierarchy.
- Do keep native procurement controls, visible focus and keyboard/modal semantics.
- Do distinguish representative imagery, historical catalogue evidence and unsent local reviews.
Components (14): Navigation, Actions, Catalogue, Quote review, Service disclosures, Forms, Imagery, Campaign primary action, Campaign outline action, Utility secondary action, Labelled request field, Primary navigation link, Category index item, Service disclosure
Map: src/index.css
Map: src/styles/phase-two.css
Map: src/styles/redevelopment-v2.css
Map: reports/production-completion-2026-12-13/captures/
Map: public/assets/
Full: .impeccable/design-full.md (read a section when you need its detail)
