# Scantop Site — Standalone Local Setup & Migration Log

**Date:** 2026-12-02  
**Target directory:** `export/site/`

## Objective

Run the copied Base44 codebase locally with **zero dependency on Base44** (no `@base44/sdk`, no `@base44/vite-plugin`, no `base44:document`, no Cloudflare worker coupling) and verify all routes, assets, and enquiry flows render cleanly.

---

## 1. Base44 & Platform Dependencies Removed

- **Removed files:**
  - `src/start.js`, `src/server.js` (Base44 / Cloudflare SSR entrypoints)
  - `src/lib/ai.server.js`, `src/lib/app-params.js`, `src/lib/auth-middleware.js`, `src/lib/AuthContext.jsx`, `src/lib/authMfa.js`, `src/lib/authMfaFlow.js`, `src/lib/authReturnTo.js`, `src/lib/error-capture.js`, `src/lib/error-capture.server.js`, `src/lib/server-fns.js`
  - `src/components/ui/image-helpers.js`, `src/components/ui/responsive-image.jsx`, `src/components/ui/use-responsive-image.jsx` (legacy `media.base44.com` / `static.wixstatic.com` URL rewriters)
  - `base44/` and `src/api/` directories
- **Cleaned `package.json`:** Removed `@base44/sdk`, `@base44/vite-plugin`, `@cloudflare/vite-plugin`, `wrangler`, `@tanstack/react-start`, `@tanstack/react-router-ssr-query`, `@tanstack/ai*`, `@stripe/*`, and unused heavy third-party packages. Replaced `@tanstack/react-start` build with `@tanstack/router-plugin` + `@tanstack/react-router` + Vite.
- **Standalone Vite SPA Entry:**
  - Added `export/site/index.html` (loading `Manrope`, `Inter`, and `IBM Plex Mono`)
  - Added `export/site/src/main.jsx`
  - Updated `export/site/vite.config.js` to use `tanstackRouter` (`routesDirectory: "./src/routes"`, `generatedRouteTree: "./src/routeTree.gen.ts"`) + `@vitejs/plugin-react` + `@/` alias
  - Updated `export/site/src/router.jsx` and `export/site/src/routes/__root.jsx` (removed `AuthProvider` and `Base44Scripts`)
  - Simplified `src/components/ui/image.jsx` to serve local `/assets/...` PNGs directly via standard `<img>`
  - Simplified `src/components/ui/sonner.jsx` to remove `next-themes` dependency

---

## 2. Missing Files Implemented

- `src/lib/site-data.js` — Reconstructed `CONTACT`, `IMAGES`, `PRODUCT_CATEGORIES` (9 categories), `SERVICES` (8 service lines), `RELATIONSHIP`, `AUDIENCES`, `PROCESS`, `BRANDS`, `ENQUIRY_INTENTS`, `getCategory`, `getService`, and `searchProductTypes` strictly from `SCANTOP-PRODUCT-REQUIREMENTS.md` without inventing unconfirmed claims.
- `src/components/DefaultCatchBoundary.jsx` and `src/components/NotFound.jsx` — Clean error and 404 views imported by `__root.jsx` and `router.jsx`.
- Updated `src/components/forms/SupportForm.jsx` & `src/lib/enquiry-transport.js` — Replaced Base44 private file upload and server function calls with standalone `sendEnquiry` transport (`mailto:` fallback by default, or configurable `ENQUIRY_ENDPOINT`).

---

## 3. Image Assets & Logo

- Copied `C:\Users\garah\Downloads\New-Logo-2025-CD.png` → `export/site/public/assets/brand/scantop-logo.png`.
- Generated and converted `hero/hero-main.png`, `services/cybersecurity.png`, and `services/backup.png` from AI-generated editorial scenes (image-generator model hit quota `429` before the remaining 6 services).
- Mapped real photos from `old-site-assets/` into `services/support.png`, `services/network.png`, `services/surveillance.png`, and `services/managed.png`.
- Created clean architectural 16:10 PNG placeholders for `services/repair.png`, `services/licensing.png`, and all 9 `public/assets/categories/*.png` product categories as requested.

---

## 4. Running Locally

```powershell
cd "c:\Users\garah\Downloads\scantop project\scantop_it\export\site"
npm.cmd install --legacy-peer-deps
npm.cmd run dev
```
