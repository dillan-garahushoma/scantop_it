# Scantop Base44 Export — Local Run & Asset Status

**Last updated:** 2026-12-02

## 1. Image Assets (`export/site/public/assets/` — 19 / 19 complete)

| Target path | Status | Source / Notes |
| --- | --- | --- |
| `brand/scantop-logo.png` | Copied | Copied from `C:\Users\garah\Downloads\New-Logo-2025-CD.png` |
| `hero/hero-main.png` | Generated | Editorial hardware/office photograph converted from generated artifact |
| `services/cybersecurity.png` | Generated | Enterprise firewall & workstation photograph converted from generated artifact |
| `services/backup.png` | Generated | Multi-bay NAS & enterprise drives photograph converted from generated artifact |
| `services/support.png` | Mapped | Cropped 16:10 PNG from real Scantop Harare building photo (`old-site-assets/site/20200309_102655.jpg`) |
| `services/network.png` | Mapped | Cropped 16:10 PNG from real Scantop technician rack installation photo (`old-site-assets/site/20221012_155127.jpg`) |
| `services/surveillance.png` | Mapped | Composited 16:10 PNG from `old-site-assets/partners/Dahua-surveillance.png` |
| `services/managed.png` | Mapped | Composited 16:10 PNG from `old-site-assets/site/Enterprise-Server-Storage-Drives.png` |
| `services/repair.png` | Placeholder | Clean 16:10 editorial placeholder PNG (pending image-gen quota reset or real photo) |
| `services/licensing.png` | Placeholder | Clean 16:10 editorial placeholder PNG (pending image-gen quota reset or real photo) |
| `categories/*.png` (9 files) | Placeholder | Clean 16:10 labeled PNG placeholders (`computers-laptops`, `servers-storage`, `networking`, `printing-scanning`, `cctv-surveillance`, `power-protection`, `software-licensing`, `accessories-peripherals`, `components-upgrades`) |

## 2. Base44 Removal & Standalone Conversion

All `@base44/*`, `base44:*`, `@cloudflare/vite-plugin`, and `wrangler` dependencies have been removed. See `export/LOCAL-SETUP.md` for full technical documentation.
