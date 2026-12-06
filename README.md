# Meanwhile

Next.js 16 App Router migration of the Meanwhile studio website, with `https://meanwhile.biz.id` as the canonical origin. `app/[[...slug]]/route.ts` and `lib/document.ts` turn 32 snapshots into static HTML at build time. The 404 page uses a separate React layout.

## Stack

- **Runtime:** Node.js 24 recommended (CI uses Node 24; `package.json` requires Node `>=22.22.1`)
- **Framework:** Next.js 16 (`16.5.0` locked, App Router, Webpack dev/build scripts)
- **UI & Styling:** React 19 (`19.2.6` locked), plain CSS, and mirrored Framer CSS/ESM bundles. No Tailwind dependency.
- **Language & Tooling:** TypeScript, ESLint, Prettier, Husky + `lint-staged`, and Playwright

## Repository Structure

```text
.
├── app/                      # Static HTML route handler, metadata routes, separate 404/error layout
├── content/mirror-pages/     # 32 pre-rendered HTML route snapshots (edited & checked locally)
├── docs/                     # Public architecture, development, and QA guides
├── e2e/                      # Playwright site and smoke suites
├── lib/                      # Snapshot loader, HTML document renderer, runtime shim, and site URL guard
├── public/
│   ├── assets/               # Application-owned visual/video assets (including creative ai labs/)
│   ├── fonts/                # Self-hosted Poppins WOFF2 weights (400–800); Colmeak.otf is at public root
│   ├── logo/                 # Studio SVG logos (light/dark, icon/wordmark)
│   ├── mirror-assets/        # Mirrored Framer ESM bundles, CSS, fonts, CMS shards, vendor scripts
│   ├── portfolio/            # Portfolio covers, galleries (gallery.json), client SVGs (logos/), clients.mjs
│   ├── video/                # Local hero reel MP4 + WebP poster
│   └── site-contact.mjs      # Canonical studio contact email, location label, and social links
├── scripts/                  # Local checks, asset crawler, and missing external asset fetcher
├── proxy.ts                  # Path validation and POST-only relay for contact and footer forms
├── next.config.mjs           # Security headers, MIME overrides, cache policy, and redirects
└── .claude/launch.json       # Local preview server profiles (3000, 4400, 4405, 4406)
```

## Documentation Index

- [Design System & Art Direction](DESIGN.md) — Visual direction, palette tokens, typography, theme behavior, and portfolio imagery rules
- [Architecture](docs/ARCHITECTURE.md) — Static HTML rendering, Framer runtime, request handling, and complete route inventory
- [Development Guide](docs/DEVELOPMENT.md) — Node 24 setup, commands, asset/CMS workflow, and [deployment checklist](docs/DEVELOPMENT.md#deployment-checklist)
- [QA & Regression Guide](docs/QA.md) — Playwright projects, stubbed form tests, and manual regression checks

## Getting Started

Use Node.js 24. Install locked dependencies and start the Webpack dev server:

```bash
npm ci
npm run dev
```

Default dev URL: `http://127.0.0.1:3000`. This server URL is separate from `NEXT_PUBLIC_SITE_URL`, which controls canonical metadata, robots.txt, and sitemap URLs and defaults to `https://meanwhile.biz.id`. Set it before building only if overriding that origin.

Configured preview profiles in `.claude/launch.json`:

- `beranda-preview` (dev): port `4405` (`http://127.0.0.1:4405`, `node node_modules/next/dist/bin/next dev --webpack -H 127.0.0.1 -p 4405`)
- `verify` (production start): port `4400` (`npx next start -p 4400`)
- `release-check` (production start): port `4406` (`http://127.0.0.1:4406`, `node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 4406`)
- `prod` (loopback production start): port `3000` (`http://127.0.0.1:3000`)

## Commands & Quality Gates

| Command                        | Purpose                                                                     |
| ------------------------------ | --------------------------------------------------------------------------- |
| `npm run dev`                  | Start Next dev server (`--webpack`) on port `3000`                          |
| `npm run build`                | Build production Next output (`--webpack`)                                  |
| `npm run start`                | Serve built production output on port `3000`                                |
| `npm run format:check`         | Verify Prettier formatting (respects `.prettierignore`)                     |
| `npm run format`               | Format files with Prettier                                                  |
| `npm run lint`                 | Run ESLint (`eslint-config-next/core-web-vitals`)                           |
| `npm run typecheck`            | Run `tsc --noEmit`                                                          |
| `npm run test:checks`          | Check CMS, client marks, AI Labs media, mirror rendering, and audit parsing |
| `npm run audit -- --self-test` | Check asset-crawler URL parsing without a server (also in `test:checks`)    |
| `npm run audit`                | Crawl a running `BASE_URL` for route and rendered asset HTTP status         |
| `npm run test:e2e`             | Run Playwright against the production build on loopback by default          |
| `npm run mirror:external`      | Download missing pinned external dependencies into `public/mirror-assets`   |

CI (`.github/workflows/ci.yml`) runs on `main` pushes and pull requests targeting `main`. It uses Node 24 for `npm ci`, format, lint, typecheck, static checks, and a build with `NEXT_PUBLIC_SITE_URL=https://meanwhile.biz.id`. It then installs Chromium, Firefox, and WebKit with OS dependencies and runs Playwright on `http://127.0.0.1:4400`. The form submission test is stubbed; CI needs no deployment secrets or live form submissions.

A Husky pre-commit hook runs `lint-staged` (Prettier on staged `*.{ts,tsx,js,mjs,json,md,css,yaml,yml}` files outside `.prettierignore`). Keep private brand source materials, credentials, and local captures out of commits and PRs.
