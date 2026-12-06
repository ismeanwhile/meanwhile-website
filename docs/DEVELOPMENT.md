# Development Guide

## Environment & Tooling

- **Node.js:** Node.js **24** is recommended (`.github/workflows/ci.yml` uses `node-version: 24`; `package.json` requires `engines.node >=22.22.1` due to `lint-staged@17.0.4`).
- **Package Manager:** `npm` (lockfile: `package-lock.json`).
- **Environment Variables:** `NEXT_PUBLIC_SITE_URL` controls canonical URLs, robots.txt, and the sitemap at build time. It defaults to `https://meanwhile.biz.id`. Override it only when needed, using an absolute HTTP(S) URL without credentials (`lib/site.ts` uses its origin). The local server address is separate.

```bash
npm ci
```

## Available Scripts & Preview Profiles

### `package.json` Scripts

| Command                        | Description                                                                                         |
| ------------------------------ | --------------------------------------------------------------------------------------------------- |
| `npm run dev`                  | Start Next dev server (`next dev --webpack -p 3000`)                                                |
| `npm run build`                | Build production output, including static HTML documents (`next build --webpack`)                   |
| `npm run start`                | Serve production build on port `3000`                                                               |
| `npm run format:check`         | Run `prettier --check .` (respects `.prettierignore`)                                               |
| `npm run format`               | Run `prettier --write .`                                                                            |
| `npm run lint`                 | Run `eslint .` (`eslint-config-next/core-web-vitals`, ignores `mirror-assets/` and `mirror-pages/`) |
| `npm run typecheck`            | Run `tsc --noEmit`                                                                                  |
| `npm run test:checks`          | Check CMS, client marks, AI Labs media, mirror rendering, and audit URL parsing                     |
| `npm run audit -- --self-test` | Check asset-crawler URL parsing without a server (also in `test:checks`)                            |
| `npm run audit`                | Crawl running `BASE_URL` (default `http://127.0.0.1:3000`) for route/asset status                   |
| `npm run test:e2e`             | Run Playwright against a production build (see [QA guide](QA.md#3-playwright-e2e))                  |
| `npm run mirror:external`      | Run `node scripts/mirror-external.mjs` to fetch missing pinned external mirror dependencies         |

### Preview Profiles (`.claude/launch.json`)

| Profile Name      | Mode                                     | Port   | Command / Target                                                                                                            |
| ----------------- | ---------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------- |
| `beranda-preview` | Development (intended dev preview)       | `4405` | `node node_modules/next/dist/bin/next dev --webpack -H 127.0.0.1 -p 4405` (`http://127.0.0.1:4405`)                         |
| `verify`          | Production (intended verification start) | `4400` | `npx next start -p 4400` (requires prior `npm run build`)                                                                   |
| `release-check`   | Production (intended loopback verify)    | `4406` | `node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 4406` (`http://127.0.0.1:4406`, requires prior `npm run build`) |
| `prod`            | Production loopback preview              | `3000` | `node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3000` (requires prior `npm run build`)                          |

## Local Assets & Updating Content Safely

### Never Run a Blind Re-Mirror

Do **not** blindly overwrite `content/mirror-pages/` or `public/mirror-assets/` from the upstream Framer site. This repository contains extensive local customizations layered onto both the HTML snapshots and compiled Framer ESM/CMS files:

- Localized studio copy, Indonesian positioning, and contact/social data (`public/site-contact.mjs`, JSON-LD schemas, footer/social markup across all 32 pages).
- Curated portfolio imagery (`public/portfolio/*.jpg`), `public/portfolio/gallery.json`, `public/portfolio/smart-farm-intelligence-featured.jpg`, and 11 monochrome vector client SVGs (`public/portfolio/logos/*.svg`, registered in `public/portfolio/clients.mjs`).
- Self-hosted fonts (`public/fonts/poppins/*.woff2`, `public/Colmeak.otf`), local brand logos (`public/logo/*.svg`), local hero reel (`public/video/BG-hero.{mp4,webp}`), and AI Labs assets (`public/assets/*-crop.webp` lossless hover crops, `public/assets/creative ai labs/*-carousel.{mp4,webp}`).
- Patched Framer runtime behaviors (for example, forms call the same-origin `/_blocked/api.framer.com/` relay, and `creativeAiLabsCards` and portfolio CMS records are customized).

`npm run mirror:external` (`scripts/mirror-external.mjs`) fetches only **missing or empty** pinned third-party files (ColorThief, 8 Phosphor icon stubs, 3 modules, and 2 `.framercms` files) into `public/mirror-assets/`. It skips existing non-empty files.

### Updating Portfolio, AI Labs, or Studio Metadata

1. **Portfolio imagery & galleries:** Update `public/portfolio/<slug>-*.jpg`, `public/portfolio/gallery.json`, and the corresponding `<img src>` / captions in both `content/mirror-pages/work/<slug>/index.html` and the matching Framer `.mjs` / `.framercms` runtime records. Follow the visual rules in [DESIGN.md](../DESIGN.md).
2. **Client marks:** Update SVGs in `public/portfolio/logos/<slug>.svg` (vector primitives only—no embedded raster `<image>`, `<text>`, `<script>`, or external/data `href`) and register slugs/featured lists in `public/portfolio/clients.mjs`, plus matching markup in `/` (`index.html`) and `/about` (`about/index.html`).
3. **AI Labs hover crops:** Keep `public/assets/<name>-crop.webp` lossless, with dimensions and paths synchronized across `content/mirror-pages/ai-labs/index.html` and the compiled AI Labs route `.mjs` chunk.
4. **Contact / social links:** Keep `public/site-contact.mjs`, office labels in snapshots and Framer modules, and the `address`, `sameAs`, and `email` fields in Organization and ProfessionalService markup aligned where present.
5. **Verify immediately** with `npm run test:checks`.

## Formatting, Linting & Pre-Commit Hooks

- **Prettier (`.prettierrc.json`):** `semi: true`, `singleQuote: false`, `trailingComma: "all"`, `printWidth: 100`, `tabWidth: 2`, `endOfLine: "lf"`.
- **Pre-commit (`.husky/pre-commit` + `lint-staged.config.mjs`):** Runs `npx lint-staged --max-arg-length 6000` to format staged `*.{ts,tsx,js,mjs,json,md,css,yaml,yml}` files outside `.prettierignore`, in batches small enough for Windows.
- **CI (`.github/workflows/ci.yml`):** On Node 24, installs locked dependencies, checks formatting, lint and types, runs `npm run test:checks`, then builds with `NEXT_PUBLIC_SITE_URL=https://meanwhile.biz.id`. It installs Chromium, Firefox, and WebKit with `npx playwright install --with-deps chromium firefox webkit` and runs `npm run test:e2e` on loopback.

## Deployment Checklist

1. Use a Next.js host with Node.js 24 and support for App Router route handlers, `proxy.ts`, headers, and redirects. A static-only export cannot run the form relay. On a Node host, install with `npm ci`, build with `npm run build` and `NEXT_PUBLIC_SITE_URL=https://meanwhile.biz.id` set, then serve with `npm run start`.
2. Confirm hosting and DNS access, permission to operate the Framer forms, and rights to redistribute mirrored code, fonts, images, and video. Plan DNS and HTTPS verification for `meanwhile.biz.id` before cutover. Keep private brand materials, credentials, and local artifacts out of the release and its build input.
3. Verify canonical URLs, redirects, headers, and metadata on a production build using the [QA guide](QA.md). Use a stub for test submissions. Do not send them through the live relay.

## Pre-PR Privacy & Approval Checks

- Confirm private source materials, local environment files, credentials, and scratch artifacts are excluded from what you share. Ignore rules do not remove files already tracked.
- Review the proposed changes for private contacts, legal details, internal strategy, or credentials. Get owner approval before committing, pushing, or opening a PR, and run the quality gates on the final tree.
