# Development Guide

## Environment & Tooling

- **Node.js:** Node.js **24** is recommended (`.github/workflows/ci.yml` uses `node-version: 24`; `package.json` requires `engines.node >=22.22.1` due to `lint-staged@17.0.4`).
- **Package Manager:** `npm` (lockfile: `package-lock.json`).
- **Environment Variables:** Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SITE_URL` to an absolute HTTP(S) URL without credentials (`lib/site.ts` enforces this and defaults to `http://127.0.0.1:3000`; CI builds with `https://meanwhile.studio`).

```bash
npm install
```

## Available Scripts & Preview Profiles

### `package.json` Scripts

| Command                   | Description                                                                                                  |
| ------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `npm run dev`             | Start Next dev server (`next dev --webpack -p 3000`)                                                         |
| `npm run build`           | Production SSG build (`next build --webpack`)                                                                |
| `npm run start`           | Serve production build on port `3000`                                                                        |
| `npm run format:check`    | Run `prettier --check .` (respects `.prettierignore`)                                                        |
| `npm run format`          | Run `prettier --write .`                                                                                     |
| `npm run lint`            | Run `eslint .` (`eslint-config-next/core-web-vitals`, ignores `mirror-assets/`, `mirror-pages/`, `scripts/`) |
| `npm run typecheck`       | Run `tsc --noEmit`                                                                                           |
| `npm run test:checks`     | Check CMS, client marks, AI Labs media, mirror rendering, and audit URL parsing                              |
| `npm run audit`           | Crawl running `BASE_URL` (default `http://127.0.0.1:3000`) for route/asset status; supports `--self-test`    |
| `npm run mirror:external` | Run `node scripts/mirror-external.mjs` to fetch missing pinned external mirror dependencies                  |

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
- Self-hosted fonts (`public/fonts/poppins/*.woff2`, `public/Colmeak.otf`), local brand logos (`public/logo/*.svg`), local hero reel (`public/video/BG-hero.{mp4,webp}`), and cropped AI Labs hover assets (`public/assets/*-crop.png`, `public/assets/creative ai labs/*-carousel.{mp4,webp}`).
- Patched Framer runtime behaviors (for example, `api.framer.com` rewritten to `/_blocked/api.framer.com`, customized `creativeAiLabsCards`, and synchronized `.framercms` portfolio records).

`npm run mirror:external` (`scripts/mirror-external.mjs`) is safe only for hydrating **missing** pinned third-party files (ColorThief, 8 Phosphor icon stubs + 3 modules, and the 2 `.framercms` files) into `public/mirror-assets/`; it skips any file that already exists with non-zero size.

### Updating Portfolio, AI Labs, or Studio Metadata

1. **Portfolio imagery & galleries:** Update `public/portfolio/<slug>-*.jpg`, `public/portfolio/gallery.json`, and the corresponding `<img src>` / captions in both `content/mirror-pages/work/<slug>/index.html` and the matching Framer `.mjs` / `.framercms` runtime records. Follow the visual rules in [DESIGN.md](../DESIGN.md).
2. **Client marks:** Update SVGs in `public/portfolio/logos/<slug>.svg` (vector primitives only—no embedded raster `<image>`, `<text>`, `<script>`, or external/data `href`) and register slugs/featured lists in `public/portfolio/clients.mjs`, plus matching markup in `/` (`index.html`) and `/about` (`about/index.html`).
3. **AI Labs hover crops:** Keep `public/assets/<name>-crop.png` dimensions and paths synchronized across `content/mirror-pages/ai-labs/index.html` and the compiled AI Labs route `.mjs` chunk.
4. **Contact / social links:** Keep `public/site-contact.mjs`, office labels in snapshots and Framer modules, and the `address`, `sameAs`, and `email` fields in Organization and ProfessionalService markup aligned where present.
5. **Verify immediately** with `npm run test:checks`.

## Formatting, Linting & Pre-Commit Hooks

- **Prettier (`.prettierrc.json`):** `semi: true`, `singleQuote: false`, `trailingComma: "all"`, `printWidth: 100`, `tabWidth: 2`, `endOfLine: "lf"`.
- **Pre-commit (`.husky/pre-commit` + `lint-staged.config.mjs`):** Runs `npx lint-staged` -> `prettier --write` on staged `*.{ts,tsx,js,mjs,json,md,css,yaml,yml}` files (files matching `.prettierignore`, including `content/mirror-pages`, `public/mirror-assets`, and `docs/MEANWHILE_Brand_Operating_System.md`, are excluded).
- **Pre-push / CI Quality Gates (`.github/workflows/ci.yml`):**
  1. `npm run format:check`
  2. `npm run lint`
  3. `npm run typecheck`
  4. `npm run test:checks`
  5. `npm run build`

## Git State, Pre-PR Privacy & Approval Checks

- **Current Git Status:** This directory currently has **no `.git` directory and no `origin` remote**. Do not assume Git history, branches, or remote tracking exist until initialized by the user.
- **Private Materials Protection (`.gitignore`):** Before initializing Git or staging any files, verify that `.gitignore` keeps all private source materials and local artifacts untracked:
  - `/docs/MEANWHILE_Brand_Operating_System.md`
  - The two named brand profile and portfolio source PDFs in `/docs/`
  - `.env`, `.env.*` (except `.env.example`)
  - Scratch capture/crop directories (`.shots/`, `.shots12/`, `.src12/`, `.pdfimg/`, `.pdf6/`, `.crops/`), debug reports (`mirror-asset-audit.json`, `mirror-localize-report.json`, `*-network.txt`, `*-console-errors.txt`, `githubtoken.md`, local screenshots), and `/.claude/*` (except `!.claude/launch.json`).
- **Pre-PR Privacy Review:** Confirm no legal registrations, private personal contacts, internal pricing/strategy, or API tokens from brand source PDFs/docs were copied into code, documentation, commit messages, or PR descriptions.
- **Explicit Approval Gate:** Never run `git commit`, `git push`, or create a pull request without explicit approval from the repository owner/user, and ensure all local quality gates pass on the exact final tree first.
