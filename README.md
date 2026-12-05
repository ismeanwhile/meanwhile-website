# Meanwhile

Next.js 16 App Router migration and static mirror of the Meanwhile studio website (`https://meanwhile.studio`).

## Stack

- **Runtime:** Node.js 24 recommended (`package.json` enforces `engines.node >=22.22.1`; CI runs `node-version: 24`)
- **Framework:** Next.js 16 (`16.2.6` locked, App Router, Webpack dev/build scripts)
- **UI & Styling:** React 19 (`19.2.6`), Tailwind CSS v4 (`4.3.0` via `@tailwindcss/postcss`), plus mirrored Framer CSS and ESM bundles
- **Language & Tooling:** TypeScript (`5.9.3`, strict mode), ESLint (`9.39.4`), Prettier (`3.8.3`), Husky + `lint-staged`

## Repository Structure

```text
.
├── app/                      # App Router entry, metadata, icons, catch-all SSG route, error boundaries
├── content/mirror-pages/     # 32 pre-rendered HTML route snapshots (edited & checked locally)
├── docs/                     # Architecture, development, and QA docs (plus gitignored source docs)
├── lib/                      # HTML mirror loader (mirror.ts), runtime shim (local-runtime-shim.ts), site URL guard (site.ts)
├── public/
│   ├── assets/               # Application-owned visual/video assets (including creative ai labs/)
│   ├── fonts/                # Self-hosted Poppins WOFF2 weights (400–800) + /Colmeak.otf
│   ├── logo/                 # Studio SVG logos (light/dark, icon/wordmark)
│   ├── mirror-assets/        # Mirrored Framer ESM bundles, CSS, fonts, CMS shards, vendor scripts
│   ├── portfolio/            # Portfolio covers, galleries (gallery.json), client SVGs (logos/), clients.mjs
│   ├── video/                # Local hero reel MP4 + WebP poster
│   └── site-contact.mjs      # Canonical studio contact email, location label, and social links
├── scripts/                  # Local verification scripts (check-*.mjs), crawl audit, missing external fetcher
├── proxy.ts                  # Reject malformed or unsupported percent-encoded paths
├── next.config.mjs           # Security headers, CSP, MIME overrides, redirects, and form relay
└── .claude/launch.json       # Local preview server profiles (3000, 4400, 4405, 4406)
```

## Documentation Index

- [Design System & Art Direction](DESIGN.md) — Visual direction, palette tokens, typography, theme behavior, and portfolio imagery rules
- [Architecture](docs/ARCHITECTURE.md) — Next 16 SSG/Framer integration, request path, runtime shim, limits, and complete route inventory
- [Development Guide](docs/DEVELOPMENT.md) — Node 24 setup, commands, asset/CMS update workflow, and pre-PR privacy/Git checks
- [QA & Regression Guide](docs/QA.md) — Manual and emulated browser verification across breakpoints, reduced motion, themes, and media

## Getting Started

1. Use Node.js 24 (`node -v` -> `v24.x`, satisfying `engines.node >=22.22.1`).
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` if overriding the default `http://127.0.0.1:3000`.
3. Install dependencies and start the Webpack dev server:

```bash
npm install
npm run dev
```

Default dev URL: `http://127.0.0.1:3000`. Configured preview profiles in `.claude/launch.json`:

- `beranda-preview` (dev): port `4405` (`http://127.0.0.1:4405`, `node node_modules/next/dist/bin/next dev --webpack -H 127.0.0.1 -p 4405`)
- `verify` (production start): port `4400` (`npx next start -p 4400`)
- `release-check` (production start): port `4406` (`http://127.0.0.1:4406`, `node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 4406`)
- `prod` (loopback production start): port `3000` (`http://127.0.0.1:3000`)

## Commands & Quality Gates

| Command                   | Purpose                                                                         |
| ------------------------- | ------------------------------------------------------------------------------- |
| `npm run dev`             | Start Next dev server (`--webpack`) on port `3000`                              |
| `npm run build`           | Build production Next output (`--webpack`)                                      |
| `npm run start`           | Serve built production output on port `3000`                                    |
| `npm run format:check`    | Verify Prettier formatting across tracked project files                         |
| `npm run format`          | Format files with Prettier                                                      |
| `npm run lint`            | Run ESLint (`eslint-config-next/core-web-vitals`)                               |
| `npm run typecheck`       | Run `tsc --noEmit`                                                              |
| `npm run test:checks`     | Check CMS, client marks, AI Labs media, mirror rendering, and audit URL parsing |
| `npm run audit`           | Crawl a running `BASE_URL` for route/asset HTTP status (supports `--self-test`) |
| `npm run mirror:external` | Download missing pinned external dependencies into `public/mirror-assets`       |

CI (`.github/workflows/ci.yml`) runs on `main` pushes and pull requests using Node 24: `npm ci`, `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run test:checks`, and `npm run build` (with `NEXT_PUBLIC_SITE_URL=https://meanwhile.studio`). A Husky pre-commit hook runs `lint-staged` (Prettier on staged `*.{ts,tsx,js,mjs,json,md,css,yaml,yml}` files outside `.prettierignore`).

## Repository State & Pre-PR Warning

This workspace currently has **no `.git` repository and no `origin` remote**. Private brand source materials under `docs/` (the gitignored `MEANWHILE_Brand_Operating_System.md` and both source PDFs), `.env*`, scratch capture folders, and local tool state are listed in `.gitignore` and must never be committed or exposed in PRs.
