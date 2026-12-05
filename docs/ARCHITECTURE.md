# Architecture

Meanwhile is a Next.js 16 (App Router) static mirror of a Framer site. Pre-rendered HTML route snapshots (`content/mirror-pages/**/index.html`) are served by a single catch-all App Router page (`app/[[...slug]]/page.tsx`) alongside versioned Framer ESM/CSS chunks (`public/mirror-assets/`) and locally maintained overrides (`public/`, `app/globals.css`, `lib/`).

## System Overview

```text
HTTP Request
  │
  ▼
next.config.mjs headers() & redirects()
  ├─ /:path* ─▶ Security headers + CSP + HSTS
  ├─ /mirror-assets/{framer.com,framerusercontent.com/modules}/* ─▶ Content-Type: application/javascript
  ├─ /work/dream-wedding ──────▶ 308 /work/pawws
  └─ /work/theishu ────────────▶ 308 /work/smart-farm-intelligence
       │
       ▼
proxy.ts (matcher: "/:path*")
  ├─ malformed percent-escape ─▶ 400 Bad Request
  └─ valid pathname
       │
       ▼
next.config.mjs beforeFiles rewrites()
  ├─ /_blocked/api.framer.com/* ─▶ rewrite ─▶ https://api.framer.com/*
  └─ filesystem & App Router
       ├─ public/, _next/static/
       ├─ /sitemap.xml ─▶ app/sitemap.ts (uses lib/site.ts)
       ├─ /robots.txt  ─▶ app/robots.ts (uses lib/site.ts)
       ├─ /[[...slug]] ─▶ app/[[...slug]]/page.tsx (dynamicParams = false, SSG via generateStaticParams)
       │                    ├─ lib/mirror.ts (load HTML, clean <head>, normalize URLs, restore semantics, defer media)
       │                    └─ app/layout.tsx (injects lib/local-runtime-shim.ts in <head> before Framer boots)
       └─ unmatched / error ─▶ app/not-found.tsx | app/error.tsx | app/global-error.tsx
```

## Request Path & Next.js Configuration

In Next.js 16, incoming requests pass through `next.config.mjs` `headers()` and `redirects()` first, then `proxy.ts`, then `beforeFiles` `rewrites()`, and finally static filesystem assets and App Router routes:

1. **`next.config.mjs`:**
   - **Security Headers (`/:path*`):** Sets `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`, and a `Content-Security-Policy` locked to `'self'`, `'unsafe-inline'`, `'unsafe-eval'` (required by Framer runtime/hydration), `data:`, `blob:`, `https://framer.com`, `https://framerusercontent.com`, and `https://cdnjs.cloudflare.com` (scripts only).
   - **MIME Override for Versioned ESM Modules:** Files under `/mirror-assets/framer.com/*` and `/mirror-assets/framerusercontent.com/modules/*` include version suffixes such as `Plus.js@0.0.57`, which Next otherwise serves as `application/octet-stream`. `next.config.mjs` overrides `Content-Type` to `application/javascript; charset=utf-8`.
   - **Caching:** Framer media and fonts use one-year immutable caching. Locally edited site modules and CMS records revalidate on each visit, so repeated visits do not keep stale copy indefinitely. Versions already cached as immutable may still need a URL version bump.
   - **Permanent Redirects:** `/work/dream-wedding` → `/work/pawws` and `/work/theishu` → `/work/smart-farm-intelligence`.
   - **Form Relay:** Only `/_blocked/api.framer.com/forms/v1/forms/:id/submit` rewrites to the corresponding endpoint on Framer. Contact and footer forms are the two known callers.
   - **Build / Dev Settings:** `poweredByHeader: false`, `allowedDevOrigins: ["127.0.0.1", "localhost"]`, `turbopack.root` pinned to the repository root (while `package.json` `dev` and `build` pass `--webpack`).
2. **`proxy.ts` (`matcher: "/:path*"`):** Validates percent-encoding before dynamic route matching. Malformed escapes such as `/%` return `400 Bad Request`. Encoded literal percent signs such as `/%25` return `404 Not Found` because the mirror has no such paths and Next may decode them again.
3. **`lib/site.ts`:** Validates `NEXT_PUBLIC_SITE_URL` (`URL.parse`, HTTP/HTTPS only, no credentials, defaulting to `http://127.0.0.1:3000`) and exports `siteUrl` for `app/layout.tsx`, `app/robots.ts`, and `app/sitemap.ts`.

## Next 16 SSG & Framer Integration

### Server-Side Snapshot Loader (`lib/mirror.ts` & `app/[[...slug]]/page.tsx`)

- **Static Route Discovery:** `listMirrorStaticParams()` recursively walks `content/mirror-pages/` for every `index.html` and returns deterministic sorted `{ slug }` params. `dynamicParams = false` disables on-demand rendering of unknown slugs (falling through to `app/not-found.tsx`).
- **Path-Traversal Guard & Normalization:** Next supplies decoded route params. `normalizeSlug()` rejects `.`, `..`, and segments containing `/`, `\`, or `\0` without decoding again. `readHtml()` checks that the resolved path stays inside `content/mirror-pages/`.
- **Head Cleanup (`cleanHeadForRuntime`):** Because Next emits `<title>`, `<meta>`, canonical URLs, Open Graph/Twitter tags, and icons (`app/favicon.ico`, `app/icon.png`, `app/icon.svg`, `app/apple-icon.png`) via `generateMetadata()` and `app/layout.tsx`, `cleanHeadForRuntime()` strips `<base>`, `<meta>`, `canonical`/icon `<link>` tags, `<title>`, `https://framer.com/edit/init.mjs`, and `contentsquare` scripts before concatenating `<head> + <body>` into `<div data-next-mirror-route={page.route} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: page.html }} />`.
- **Entity Decoding & URL Resolution:** `decodeEntities()` decodes HTML entities in metadata once so React does not double-escape strings like `&amp;`. `normalizeRuntimeHtml()` rewrites relative `./` and `../` `href`/`src`/`poster` attributes against the page route and normalizes `/#top` -> `/`.
- **Semantic Restoration (`restoreSemantics`):** Adds a skip-link target and a main landmark where the snapshot lacks one. Removes unused footer social slots to match the Framer bundle, and labels the theme control and the existing Services and AI Labs footer links. Primary titles and FAQ heading levels are set in both snapshots and compiled components, so they survive hydration.
- **Offscreen Media Deferral (`deferOffscreenMedia`):** Replaces four legacy studio preview `.mp4` `<img>` URLs with `*-poster.webp` stills, adds `loading="lazy"` to images after the initial eager budget (`0` eager images on `/` and `/ai-labs`, `1` on other routes) unless `loading` or `fetchpriority` is already present, and rewrites `.hero-reel-preview` / `.creative-ai-labs-video` `<video>` tags to `preload="none"` + `data-deferred-src`.

### Client-Side Runtime Shim (`lib/local-runtime-shim.ts`)

Injected inline as `<script id="local-runtime-shim">` inside `app/layout.tsx` `<head>` so it runs before any Framer ESM bundle:

- **CDN Localization & Blocking:** Patches `window.fetch`, `XMLHttpRequest.prototype.open`, `HTMLScriptElement.prototype.src`, and `Element.prototype.setAttribute` to map ColorThief, `unpkg.com/`, Phosphor icons (`framer.com/m/phosphor-icons/*.js@0.0.57` and `framerusercontent.com/modules/...`), and `.framercms` shards to `/mirror-assets/...`, while returning `204` / stub data URLs for blocked Framer editor/bootstrap/API URLs (`https://framer.com/edit`, `https://framer.com/bootstrap.`, `https://app.framerstatic.com/`, `https://api.framer.com/`).
- **Full-Page Cross-Route Navigation:** Framer's router resolves case studies against its bundled CMS index. A capture-phase listener sends same-origin route changes through `location.assign(url.href)` instead, so Next serves the correct snapshot. Same-page clicks remove `/#top` and scroll to top, honoring reduced motion. The skip link focuses the visible primary heading.
- **Decorative Video Deferral & Reduced Motion:** Tracks `video.hero-reel-preview` and `video.creative-ai-labs-video` with `IntersectionObserver({ threshold: 0.1 })`, strips initial `src` into `data-deferred-src`, loads/plays only while visible and page is active, and pauses/unloads `src` when `prefers-reduced-motion: reduce` or `document.hidden` is true. Other `<video>` players (including detached textures) retain native playback.
- **Responsive Navigation A11y (`enhanceNavigation` & `syncVariants`):** Listens to `matchMedia("(min-width: 810px)")`, `matchMedia("(min-width: 1200px)")`, and `MutationObserver` updates to set `variant.inert = getComputedStyle(variant).display === "none"` on `.ssr-variant:has(header), .ssr-variant:has(footer)`, label theme switches `"Dark mode"`, and synchronize `.mirror-mobile-menu` (`<details>` rendered by `app/[[...slug]]/page.tsx` for `< 810px` viewports, closed on link selection or `Escape` with focus returned to `<summary>`).

## Integration Limits & Coupling

- **Dual Source of Truth (HTML + Compiled Framer `.mjs`):** Framer's SSR HTML hydrates against minified ESM route/component bundles in `public/mirror-assets/framerusercontent.com/sites/4Txmcbcepuaft1baxWUW9z/*.mjs` and binary CMS shards in `public/mirror-assets/framerusercontent.com/cms/.../*.framercms`. Updating HTML alone without updating the matching `.mjs` runtime props causes React hydration to revert DOM changes back to stale Framer copy or media URLs.
- **CMS Index Coupling:** `qOQe0xwFx-indexes-default-0.framercms` stores 11 portfolio records across 49 sorted indexes (539 pointers). Any change to portfolio slugs, titles, or images must keep the HTML snapshot, `.mjs` route bundle, `public/portfolio/gallery.json`, `public/portfolio/clients.mjs`, and `.framercms` index/chunk files consistent (validated by `scripts/check-portfolio-cms.mjs`).
- **CSP Relaxation Required by Framer:** Framer's bundled runtime requires `'unsafe-inline'`, `'unsafe-eval'`, `blob:`, and `data:` in `script-src`, plus `style-src 'self' 'unsafe-inline'`. Any future migration away from Framer bundles would allow tightening CSP.
- **Form Relay Dependency:** Contact forms in the mirrored bundle post to `/_blocked/api.framer.com/...`, which depends on Next server-side rewrites (`next.config.mjs`) to reach `https://api.framer.com/...`. A pure static HTML export (`output: "export"`) without rewrite/proxy support would break contact form submission, security headers, MIME overrides, and redirects.
- **Hydration & Raw HTML Injection:** `app/[[...slug]]/page.tsx` renders snapshots via `dangerouslySetInnerHTML` with `suppressHydrationWarning`, so Framer DOM internals are opaque to React TypeScript checks.

## Routing Inventory (32 Mirrored Pages + App Routes)

All 32 mirrored pages discovered from `content/mirror-pages/**/index.html` and statically generated by `app/[[...slug]]/page.tsx`:

| Group                              | Routes                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Core Studio Pages (10)**         | `/`, `/about`, `/ai-labs`, `/ai-video-ads`, `/contact`, `/privacy`, `/services`, `/terms`, `/ui-ux-website-design-agency`, `/video-ads-motion-content`                                                                                                                                                                                                                                                                   |
| **Blog Index & Articles (10)**     | `/blog`, `/blog/ai-video-ads-vs-traditional-video-production`, `/blog/ai-video-advertising-services`, `/blog/framer-webgl-physics-portfolio`, `/blog/how-ai-video-ads-improve-creative-testing`, `/blog/how-much-does-ui-ux-design-cost`, `/blog/ui-ux-design-services-explained`, `/blog/what-does-ui-ux-design-agency-do`, `/blog/when-to-redesign-ui-ux`, `/blog/why-ai-video-ads-are-changing-performance-marketing` |
| **Work Index & Case Studies (12)** | `/work`, `/work/aruna-travel`, `/work/kala-the-brand`, `/work/kalcer-padel`, `/work/launchy`, `/work/olwire`, `/work/pawws`, `/work/rvisualautomation`, `/work/smart-farm-intelligence`, `/work/thawaf`, `/work/up-and-release`, `/work/veo-pos`                                                                                                                                                                         |

Additional application endpoints and redirects:

- **Metadata Routes:** `/sitemap.xml` (`app/sitemap.ts`), `/robots.txt` (`app/robots.ts`, disallows `/_blocked/`)
- **Permanent Redirects (`next.config.mjs`):** `/work/dream-wedding` -> `/work/pawws`, `/work/theishu` -> `/work/smart-farm-intelligence`
- **Fallback / Error Routes:** `app/not-found.tsx` (404), `app/error.tsx`, `app/global-error.tsx`, plus `400 Bad Request` from `proxy.ts` on malformed URI escapes
