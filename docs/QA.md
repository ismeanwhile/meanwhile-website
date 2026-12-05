# QA & Regression Guide

This checklist covers static source verification, production build checks, and manual or emulated browser regression testing across desktop, tablet, and mobile viewports.

## 1. Automated Static Checks (No Server Required)

Run these commands locally before starting a server:

```bash
npm run format:check
npm run lint
npm run typecheck
npm run test:checks
```

`npm run test:checks` validates:

- **Portfolio CMS (`scripts/check-portfolio-cms.mjs`):** 11 records, 49 sorted indexes, 539 valid pointers, `smart-farm-intelligence` slug/assets, and `/work/theishu` absence from CMS records.
- **Client Logos, AI Labs Carousel, & Contact Data (`scripts/check-portfolio-clients.mjs`):** 5 unique featured marks on `/`, 11 vector-only SVGs on `/about`, 6 `creativeAiLabsCards` videos/posters, desktop/mobile hero reel `.mp4`/`.webp`, and canonical `public/site-contact.mjs` email/location/social links across all 32 snapshots.
- **AI Labs Hover (`scripts/check-ai-labs-hover.mjs`):** 4 hover crops match the HTML snapshots and compiled route.
- **Mirror rendering (`scripts/check-mirror-render.mjs`):** every route has metadata, a primary heading, and a skip-link target. Case-study descriptions use plain text, gallery references resolve locally, and decorative video loads on demand.
- **Asset audit self-test:** exercises URL parsing without network access.

## 2. Production Build & Preview Targets

Intended preview and verification server configurations in `.claude/launch.json`:

- **Dev preview (`beranda-preview`):** `http://127.0.0.1:4405` (`node node_modules/next/dist/bin/next dev --webpack -H 127.0.0.1 -p 4405`).
- **Production verification (`verify` / `release-check`):** Run `npm run build` first, then `npx next start -p 4400` (`verify`, `http://127.0.0.1:4400`) or `node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 4406` (`release-check`, `http://127.0.0.1:4406`).
- **Crawl audit against a running server:** Set `BASE_URL` to that server’s origin. On PowerShell:

```powershell
$env:BASE_URL = "http://127.0.0.1:4400"; npm run audit
```

Run final QA on a fresh production build. The crawler checks URLs in rendered attributes; use browser network logs for fonts, CSS images, and client imports.

## 3. Browser Regression Checklist (Physical & Emulated)

Test in Chromium/Chrome, Safari/WebKit, and mobile viewports (e.g., Playwright or Chrome DevTools device emulation) using these target widths:

- **Desktop:** `1280x800` or `1440x900` (`>= 1200px`)
- **Tablet:** `810x1024` / `768x1024` (verify `.ssr-variant` header/footer switching at `810px`)
- **Mobile:** `375x812` (`<= 809.98px`)

### Visual, Layout & Portfolio Parity

- **Hero & fonts:** On `/`, wait for the entrance, then confirm the line below `FOR TIMELESS` cycles through `AI DESIGN.` (`UI/UX.` on tablet/mobile), `STRATEGY.`, `MOTION.`, and `BRANDING.`. Check fonts load locally. Below `1200px`, the reel and its poster should touch the navbar and the divider above the wordmark without stretching or covering the wordmark.
- **Featured Works & Case Studies:** Verify `/work/smart-farm-intelligence` cover on `/` uses `public/portfolio/smart-farm-intelligence-featured.jpg`, while `/work/smart-farm-intelligence` displays the light-mode operator workflow (`smart-farm-intelligence-g1.jpg`) and all 11 `/work/<slug>` pages render three figures at their natural aspect ratios. Descriptions must wrap without page overflow; captions must be readable in both themes.
- **Client Marks & 3D Orbit:** On `/` at `>= 810px` (motion enabled), scroll through Client Logos to confirm the 5-item scroll-driven 3D orbit (`animation-timeline: view()`) rotates smoothly without clipping; on mobile (`375x812`), verify the 2-column grid centers the 5th odd card. On `/about`, verify all 11 `.portfolio-client-card` marks appear cleanly in both grid and ticker.
- **AI Labs Hover & Carousel:** On `/ai-labs`, move the pointer over UI/UX, Motion, Visual, and Sound as they pass through the ticker. Each should reveal its own local `/assets/*-crop.png`, including repeated labels. Decorative previews should not add Tab stops. On `/`, inspect the 6-card `creative-ai-labs-video` carousel inside `[data-framer-name="AI LABS"]`.

### Theme & Color-Scheme Parity

- Toggle the navbar theme button (`button[aria-label="Dark mode"]`) and test OS `prefers-color-scheme: light` vs `dark` emulation (clearing `localStorage.theme` between runs).
- Confirm `toggle-theme` updates on `<html>` and `<body>` and persists across full page reloads.
- Check navbar contrast in both themes:
  - **Dark mode:** `--navbar-clock` `#7dff12`, white desktop wordmark (`/logo/logo+text+putih.svg`), white mobile icon (`/logo/logo icon +putih.svg`).
  - **Light mode:** `--navbar-clock` `#2f6300`, darkened desktop wordmark (`brightness(0.05)`), dark mobile icon (`/logo/logo icon +hitam.svg`), and dark client marks on `/about` (`brightness(0.053)`).

### Navigation, Keyboard & Accessibility

- **Skip link & landmarks:** Press `Tab` from page load, then `Enter`. Focus should move to the single visible primary heading. Confirm inactive responsive headers and footers are not reachable by keyboard.
- **Scroll regions:** Tab to the AI Labs image gallery and the comparison table in `/blog/ai-video-advertising-services` on mobile. Arrow keys should scroll each region without moving focus, and the focus outline should stay visible inside the frame.
- **Contact form:** Check required fields and type `Hà Nội, Αθήνα, Київ`. Font requests must resolve locally. Intercept the POST and return `500`, then retry with `200`: entered values should survive the first response, and the status message should announce failure and success. Do not submit to the live relay without approval.
- **Mobile drawer (`375x812`):** Confirm `.mirror-mobile-menu` (`<details>` + `44px x 44px` `<summary aria-label="Navigation menu">`) opens and closes via click/Enter/`Space`, highlights the active route (`aria-current="page"`), dismisses on `Escape` returning focus to `<summary>`, and closes on link navigation while Framer's hidden `a.framer-fXyr9:not([href])` trigger remains `visibility: hidden`. Confirm `>= 44px` touch target on the theme switch button (`button[aria-label="Dark mode"]`).
- **Cross-route links & `/#top`:** Navigate from `/` to `/work/smart-farm-intelligence`, `/about`, `/ai-labs`, `/contact`, and `/blog/...`; confirm full-page browser navigation succeeds without Framer client-router 404 flashes and logo clicks on `/` scroll to top without leaving `/#top` in the URL.

### Media Deferral & Reduced Motion

- With `prefers-reduced-motion: no-preference`, confirm offscreen `.creative-ai-labs-video` elements start with `preload="none"` and only populate `src` / play when scrolling into view (`threshold: 0.1`), and pause when leaving view or when `document.hidden` becomes `true`.
- Enable `prefers-reduced-motion: reduce` (emulated or OS setting):
  - `/` keeps the first hero phrase visible without cycling. The phrase also stays readable with JavaScript disabled.
  - `.hero-reel-preview` and `.creative-ai-labs-video` pause and unload `src` (posters stay visible).
  - `/` AI Labs `.carousel` (`[data-framer-name="AI LABS"] .carousel`) flattens to a static grid.
  - `/` `.portfolio-clients` displays a static grid instead of the 3D orbit.
  - `/about` `.portfolio-client-ticker` stops animating, allows horizontal scroll, and hides duplicate `aria-hidden="true"` items.

### Routing, Security Headers & Network Checks

- Open DevTools Console and Network tabs on `/`, `/work/smart-farm-intelligence`, `/ai-labs`, and `/contact`:
  - Zero runtime console errors, zero `4xx`/`5xx` local asset failures, and zero outbound requests to `framer.com/edit`, `app.framerstatic.com`, or `contentsquare`.
  - Versioned modules under `/mirror-assets/framer.com/.../*.js@0.0.57` and `/mirror-assets/framerusercontent.com/modules/...` return `200` with `Content-Type: application/javascript; charset=utf-8`.
  - Verify security headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Content-Security-Policy`) are present on document responses.
- Verify edge routes:
  - `/work/dream-wedding` -> permanent redirect to `/work/pawws`.
  - `/work/theishu` -> permanent redirect to `/work/smart-farm-intelligence`.
  - `/nonexistent-route` -> `404` (`app/not-found.tsx`).
  - `/%` (malformed percent escape) returns `400 Bad Request`; `/%25` (unsupported literal percent sign) returns `404 Not Found`.
  - `/sitemap.xml` (32 URLs) and `/robots.txt` return `200`.
