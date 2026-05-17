# Meanwhile

Next.js mirror of the Meanwhile design studio site.

## Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- TypeScript

## Project structure

```
.
├── app/                    # App Router routes, layout, error boundaries
├── content/mirror-pages/   # Mirrored HTML source (per route)
├── docs/                   # Internal brand docs
├── lib/                    # Mirror loader + runtime shim
├── logo/                   # Brand logo SVG assets
├── public/mirror-assets/   # Static assets pulled from the source site
├── scripts/                # One-off mirror + audit utilities
├── eslint.config.mjs
├── next.config.mjs
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

## Getting started

```bash
npm install
npm run dev
```

App runs at http://127.0.0.1:3000

Production site: https://meanwhile.studio

## Scripts

| Command                   | Description                           |
| ------------------------- | ------------------------------------- |
| `npm run dev`             | Start dev server (webpack)            |
| `npm run build`           | Production build                      |
| `npm run start`           | Run production build                  |
| `npm run lint`            | Lint with ESLint                      |
| `npm run typecheck`       | TypeScript type-check                 |
| `npm run format`          | Format with Prettier                  |
| `npm run format:check`    | Check formatting without writing      |
| `npm run audit`           | Audit mirrored Next routes + assets   |
| `npm run mirror:external` | Re-fetch external mirror dependencies |

## Routes

All mirrored pages are served through `app/[[...slug]]/page.tsx`:

`/`, `/about`, `/work`, `/services`, `/ai-labs`, `/contact`, `/ai-video-ads`,
`/ui-ux-website-design-agency`, `/video-ads-motion-content`, `/blog`,
`/privacy`, `/terms`, plus dynamic `/work/...` and `/blog/...` routes.

## Quality gates

CI runs format check, lint, typecheck, and build on every push and PR.
A Husky pre-commit hook runs `lint-staged` (Prettier on staged files).

## Environment

Copy `.env.example` to `.env.local` and fill in values as needed.
