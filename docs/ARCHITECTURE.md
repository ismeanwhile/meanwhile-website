# Architecture

Meanwhile is a Next.js 16 (App Router) static mirror of a Framer site. The 32 HTML snapshots in `content/mirror-pages/**/index.html` are served as complete documents by `app/[[...slug]]/route.ts`, alongside mirrored Framer ESM/CSS and locally maintained assets and overrides.

## Request Path & Next.js Configuration

Next.js applies `next.config.mjs` headers and redirects before `proxy.ts`, then serves filesystem assets and App Router routes:

1. **`next.config.mjs`:**
   - **Security headers:** Sets `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, and `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`. CSP keeps resource loads, connections, and form targets on the same origin, with no third-party host allowlist. Framer still needs `script-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob:` and `style-src 'self' 'unsafe-inline'`; selected other directives allow `data:` or `blob:`.
   - **MIME overrides:** `/mirror-assets/framer.com/*` and `/mirror-assets/framerusercontent.com/modules/*` use `Content-Type: application/javascript; charset=utf-8` so versioned modules such as `Plus.js@0.0.57` can be imported.
   - **Permanent redirects:** `/work/dream-wedding` to `/work/pawws` and `/work/theishu` to `/work/smart-farm-intelligence` (both `308`).
   - **Build / dev settings:** `poweredByHeader: false`, `allowedDevOrigins: ["127.0.0.1", "localhost"]`, and `turbopack.root` pinned to the repository root. The `dev` and `build` scripts use Webpack.
2. **`proxy.ts` (`matcher: "/:path*"`):** Returns `400` for malformed percent-encoding and `404` for unsupported literal percent signs after decoding. Under `/_blocked/`, only `/_blocked/api.framer.com/forms/v1/forms/:id/submit` with one of the two IDs in `FORM_IDS` (contact page and footer) is eligible for relay. Other paths or IDs return `404`, non-POST methods return `405` with `Allow: POST`, unsupported content types return `415`, and bodies over **1 MiB** return `413`. The relay checks for a `multipart/form-data` content type, not form-field validity. Accepted POSTs go to Framer server-side with only allowlisted request headers; upstream redirects are not followed.
3. **Filesystem and App Router:** Next serves `public/`, `/_next/static/`, `/robots.txt`, `/sitemap.xml`, and the static HTML documents. Unknown routes fall through to `app/not-found.tsx` under `app/layout.tsx`; global errors have their own document in `app/global-error.tsx`. Mirrored pages bypass the React layout.

### Asset Caching

| Path prefix                                                                                | `Cache-Control`                       |
| ------------------------------------------------------------------------------------------ | ------------------------------------- |
| `/mirror-assets/framerusercontent.com/sites/`, `/mirror-assets/framerusercontent.com/cms/` | `public, max-age=0, must-revalidate`  |
| Remaining `/mirror-assets/` and `/fonts/`                                                  | `public, max-age=31536000, immutable` |
| `/video/`, `/portfolio/`, `/assets/`, `/logo/`                                             | `public, max-age=86400`               |

Root-level `/Colmeak.otf` is not covered by the `/fonts/` rule. Change the URL when replacing an asset previously cached as immutable.

## Static HTML & Framer Integration

### Snapshot Loader and Document Renderer

- **Static generation (`app/[[...slug]]/route.ts`):** `generateStaticParams()` uses `listMirrorStaticParams()` to discover and sort snapshots. `dynamic = "force-static"` prebuilds the documents; `dynamicParams = false` keeps unknown slugs out of the handler. The handler returns `text/html; charset=utf-8`, with no Next client runtime on mirrored pages.
- **Snapshot loader (`lib/mirror.ts`):** Reads only from `content/mirror-pages/`, rejects unsafe path segments without decoding Next params again, extracts and decodes metadata, and strips the old title, meta, canonical/icon links, and editor/analytics scripts. It normalizes relative URLs, drops font faces with only missing local sources, and restores landmarks and accessible labels.
- **Document renderer (`lib/document.ts`):** Assembles the complete HTML with escaped metadata, canonical and social tags, icons, inlined `app/globals.css` and runtime shim, skip link, mobile menu, and Framer snapshot markup. `lib/site.ts` defaults to `https://meanwhile.biz.id` and accepts an absolute HTTP(S) `NEXT_PUBLIC_SITE_URL` without credentials, using its origin for metadata, robots.txt, and the sitemap at build time.
- **Media deferral (`lib/mirror.ts`):** Uses still posters for legacy MP4 image sources, adds lazy loading beyond each route’s eager image budget, and moves decorative video sources to `data-deferred-src` with `preload="none"`.

### Client-Side Runtime Shim (`lib/local-runtime-shim.ts`)

`lib/document.ts` inlines `lib/local-runtime-shim.ts` as `<script id="local-runtime-shim">` in the document `<head>` so it runs before the Framer ESM bundle:

- **CDN Localization & Blocking:** Patches `window.fetch`, `XMLHttpRequest.prototype.open`, `HTMLScriptElement.prototype.src`, and `Element.prototype.setAttribute` to map ColorThief, `unpkg.com/`, Phosphor icons (`framer.com/m/phosphor-icons/*.js@0.0.57` and `framerusercontent.com/modules/...`), and `.framercms` shards to `/mirror-assets/...`, while returning `204` / stub data URLs for blocked Framer editor/bootstrap/API URLs (`https://framer.com/edit`, `https://framer.com/bootstrap.`, `https://app.framerstatic.com/`, `https://api.framer.com/`).
- **Theme Initialization:** Reads the saved light/dark choice before Framer mounts. With no saved choice, the desktop homepage defaults to dark and other views follow `prefers-color-scheme`. Mounted switches reflect the active theme.
- **Full-Page Cross-Route Navigation:** Framer's router resolves case studies against its bundled CMS index. A capture-phase listener sends same-origin route changes through `location.assign(url.href)` instead, so Next serves the correct snapshot. Same-page clicks remove `/#top` and scroll to top, honoring reduced motion. The skip link focuses the visible primary heading.
- **Decorative Video Deferral & Reduced Motion:** Tracks `video.hero-reel-preview` and `video.creative-ai-labs-video` with `IntersectionObserver({ threshold: 0.1 })`. Loads and plays them only when visible and the document is active, pauses them offscreen or in a hidden tab, and unloads `src` when reduced motion is enabled. Other `<video>` players retain native playback.
- **Responsive Navigation A11y (`enhanceNavigation` & `syncVariants`):** Uses `810px` and `1200px` media-query changes and a `MutationObserver` to mark hidden header/footer variants `inert` and label theme switches `"Dark mode"`. The `.mirror-mobile-menu` from `lib/document.ts` is a `<details>` disclosure shown below `810px`; it closes on link selection or `Escape`, returning focus to `<summary>` on `Escape`.

## Integration Limits & Coupling

- **Dual Source of Truth (HTML + Compiled Framer `.mjs`):** Framer's SSR HTML hydrates against minified ESM route/component bundles in `public/mirror-assets/framerusercontent.com/sites/4Txmcbcepuaft1baxWUW9z/*.mjs` and binary CMS shards in `public/mirror-assets/framerusercontent.com/cms/.../*.framercms`. Updating HTML alone without updating the matching `.mjs` runtime props causes React hydration to revert DOM changes back to stale Framer copy or media URLs.
- **CMS Index Coupling:** `qOQe0xwFx-indexes-default-0.framercms` stores 11 portfolio records across 49 sorted indexes (539 pointers). Any change to portfolio slugs, titles, or images must keep the HTML snapshot, `.mjs` route bundle, `public/portfolio/gallery.json`, `public/portfolio/clients.mjs`, and `.framercms` index/chunk files consistent (validated by `scripts/check-portfolio-cms.mjs`). Blog pagination uses two local `k8eb6OYNe` shards with the nine articles that have mirrored routes. `scripts/check-blog-cms.mjs` checks the records against the snapshots and verifies later pages.
- **CSP Relaxation Required by Framer:** Framer's bundled runtime requires `'unsafe-inline'`, `'unsafe-eval'`, `blob:`, and `data:` in `script-src`, plus `style-src 'self' 'unsafe-inline'`. Any future migration away from Framer bundles would allow tightening CSP.
- **Form Relay Dependency:** `proxy.ts` handles the same-origin POST relay. Deploy to a Next.js runtime with Proxy support; a static-only export cannot provide the relay. Preserve the configured security headers, MIME overrides, cache policy, and redirects on the host.
- **Trusted Snapshots:** The document renderer includes repository-owned snapshot HTML as markup. Framer still hydrates its own markup, so review snapshot and bundle changes together.

## Routing Inventory (32 Mirrored Pages + App Routes)

All 32 mirrored pages are discovered from `content/mirror-pages/**/index.html` and generated as static HTML by `app/[[...slug]]/route.ts`:

| Group                              | Routes                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Core Studio Pages (10)**         | `/`, `/about`, `/ai-labs`, `/ai-video-ads`, `/contact`, `/privacy`, `/services`, `/terms`, `/ui-ux-website-design-agency`, `/video-ads-motion-content`                                                                                                                                                                                                                                                                   |
| **Blog Index & Articles (10)**     | `/blog`, `/blog/ai-video-ads-vs-traditional-video-production`, `/blog/ai-video-advertising-services`, `/blog/framer-webgl-physics-portfolio`, `/blog/how-ai-video-ads-improve-creative-testing`, `/blog/how-much-does-ui-ux-design-cost`, `/blog/ui-ux-design-services-explained`, `/blog/what-does-ui-ux-design-agency-do`, `/blog/when-to-redesign-ui-ux`, `/blog/why-ai-video-ads-are-changing-performance-marketing` |
| **Work Index & Case Studies (12)** | `/work`, `/work/aruna-travel`, `/work/kala-the-brand`, `/work/kalcer-padel`, `/work/launchy`, `/work/olwire`, `/work/pawws`, `/work/rvisualautomation`, `/work/smart-farm-intelligence`, `/work/thawaf`, `/work/up-and-release`, `/work/veo-pos`                                                                                                                                                                         |

Additional application endpoints and redirects:

- **Metadata Routes:** `/sitemap.xml` (`app/sitemap.ts`), `/robots.txt` (`app/robots.ts`, disallows `/_blocked/`)
- **Permanent Redirects (`next.config.mjs`):** `/work/dream-wedding` -> `/work/pawws`, `/work/theishu` -> `/work/smart-farm-intelligence`
- **Fallback / Error Routes:** `app/not-found.tsx` (404), `app/error.tsx`, `app/global-error.tsx`, plus `400 Bad Request` from `proxy.ts` on malformed URI escapes
