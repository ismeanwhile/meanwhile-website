# Design System & Art Direction

This document defines the visual direction, tokens, typography, theme behavior, and portfolio presentation rules derived from the site's visible assets, `app/globals.css`, `public/portfolio/gallery.json`, `public/portfolio/clients.mjs`, and the mirrored Framer runtime. Mirrored pages inline the plain CSS overrides through `lib/document.ts`; Tailwind is not a dependency.

## Art Direction

- **High-contrast studio polarity:** Dark-first canvas (`#0d0d0d` / `#121212` / `#050505`) paired with clean white/off-white light surfaces (`#ffffff` / `#f7f7f7` / `#f5f4f3`) and neutral mid-tones (`#999`, `#666`, `#bdbdbd`).
- **Acid-lime technical accent:** Electric lime (`#7dff12` / `#a8ff36`) serves as the primary live-status and technical highlight on dark surfaces (for example, the navbar live clock in dark mode), shifting to `#2f6300` in light mode for legibility.
- **Restrained structural framing:** Hairline `1px` borders (`--work-rule`, `rgb(247 247 247 / 12%)`), `10px` card corner radii (`border-radius: 10px`), crisp monochrome client marks, and minimal gradient scrims (`linear-gradient(90deg, rgb(0 0 0 / 32%), transparent 85%)`) over hero video previews.
- **Show real product states over decorative mockups:** Case studies favor authentic UI screens, hardware/operator workflows, and distinct multi-context views rather than repeated crops of a single hero.

## Color Tokens

Observed Framer design tokens (`content/mirror-pages/index.html`) and CSS variables (`app/globals.css`):

| Role                  | Light / Alt Value                    | Dark / Primary Value                               | Usage                                                                                       |
| --------------------- | ------------------------------------ | -------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Primary Canvas        | `#ffffff`, `#f7f7f7`, `#f5f4f3`      | `#0d0d0d`, `#121212`, `#050505`, `#111`            | Page backgrounds, hero top frame (`#121212`), theme-color (`#0d0d0d`), fallback error views |
| Foreground / Text     | `#000`, `#050505`                    | `#fff`, `#f7f7f7`                                  | Primary headings and body copy                                                              |
| Muted Text & Captions | `#666`                               | `#999`, `#9ba1a5`, `#aaa9ad`, `#bdbdbd`            | Gallery captions (`#bdbdbd`), secondary labels, subtle metadata                             |
| Borders & Hairlines   | `#e8e8e8`, `#eaeaea`, `#09090966`    | `rgb(247 247 247 / 12%)`, `#ffffff0d`, `#bababa12` | Work section dividers (`--work-rule`), client cards, media frames                           |
| Studio Lime Accent    | `#2f6300` (`--navbar-clock`)         | `#7dff12`, `#a8ff36`                               | Navbar clock (`tabular-nums`), active studio indicators                                     |
| Functional Accents    | `#09f`, `#2060df`, `#f40`, `#ff462e` | `#09f`, `#2060df`, `#f40`, `#ff462e`               | Link/interactive highlights and case-study accents                                          |

## Typography

Self-hosted font assets live in `public/` and `public/fonts/poppins/` so pages never depend on external Google Fonts requests (blocked by `font-src 'self' data:` in `next.config.mjs`):

| Family          | Source                                               | Weights / Format                            | Application                                                                                                                                 |
| --------------- | ---------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `Poppins`       | `/fonts/poppins/poppins-{400,500,600,700,800}.woff2` | `400`, `500`, `600`, `700`, `800` (`woff2`) | Global navbar (`nav[data-framer-name="Nav Menu"]`), desktop hero copy (`section#top[data-framer-name="Hero"]`), UI body text                |
| `Inter Display` | Bundled via Framer CSS (`--framer-font-family`)      | Mirrored variable/font assets               | Hero wordmark (`section:is(#top, #top-1)[data-framer-name="Hero"] [data-framer-name="Title"] h1.framer-text`) and mirrored display headings |
| `Colmeak`       | `/Colmeak.otf`                                       | Display (`opentype`)                        | Loaded via `@font-face` in `app/globals.css` for display fallback/extension                                                                 |

## Theme System & Header Identity

`lib/local-runtime-shim.ts` controls theme choice. The mirrored Framer runtime renders the switch and reflects the active theme.

1. **Initialization & Persistence:** The inline shim applies the saved `light` or `dark` choice from `localStorage.theme` before Framer mounts. Without a saved choice, the desktop homepage starts dark and other views follow `prefers-color-scheme`.
2. **Attributes & Styles:** The shim sets `toggle-theme` on `<html>`; the HTML document copies the initial choice to `<body>`. `app/globals.css` uses the root attribute for color tokens and `color-scheme`. Mounted switches listen for `themeChange` and reflect the choice through `aria-pressed`.
3. **Navbar Overrides (`app/globals.css`):**
   - Desktop with a mouse (`>= 1200px`) retains the `/logo/logo+text+putih.svg` wordmark scaled `1.6x` from `left center`.
   - Viewports under `1200px` and touch-first devices (including wide tablets) use `/logo/logo icon +putih.svg` in a `37px × 37px` box without scaling, leaving room for the navigation links and theme switch. Both assets use `brightness(0.05)` in light mode and `brightness(1)` in dark mode.
   - Clock labels use `font-variant-numeric: tabular-nums` and `--navbar-clock` (`#2f6300` light, `#7dff12` dark).

## Layout, Breakpoints & Motion

- **Viewport tiers:**
  - **Desktop:** `>= 1200px`
  - **Tablet:** `810px` to `1199.98px`
  - **Mobile:** `<= 809.98px`
- **Homepage opening:** The wordmark appears, holds briefly, then eases into its final position as the hero copy enters. The backdrop is already in place: the poster is visible from first paint and the video plays when ready, independently of the wordmark.
- **Hero reel:** Below `1200px`, the video fills the intro from the navbar to the divider above the wordmark. Use `object-fit: cover` to keep its proportions.
- **Responsive `.ssr-variant` isolation:** Framer renders separate header/footer breakpoint wrappers. `lib/local-runtime-shim.ts` (`syncVariants`) sets `inert = getComputedStyle(variant).display === "none"` across breakpoint transitions.
- **Accessibility & Touch:**
  - `.mirror-skip-link` focuses the visible primary heading. Framer snapshots keep responsive copies of the same title; only the active copy is exposed. Ticker-based page titles wrap without scroll animation; section tickers keep their existing motion.
  - Below `810px` (`@media (width < 810px)`), Framer's hidden trigger (`nav[data-framer-name="Nav Menu"] a.framer-fXyr9:not([href])`) is suppressed and replaced by `.mirror-mobile-menu` (`<details>` disclosure with `44px x 44px` `<summary>` and `min-height: 44px` links, themed via `--menu-surface` `#f7f7f7`/`#121212`, `--menu-ink` `#0d0d0d`/`#f7f7f7`, `--menu-line` `#d4d4d4`/`#494949`).
  - High-contrast `focus-visible` outline (`2px solid currentColor`, `3px` offset) across interactive controls.
  - Coarse pointer / mobile (`@media (pointer: coarse), (width < 810px)`) extends hit boxes of `nav[data-framer-name="Nav Menu"] button[aria-pressed]` to at least `44px x 44px` via `::after`.
- **Reduced Motion (`prefers-reduced-motion: reduce`):**
  - AI Labs `.carousel` flattens from 3D transforms into a responsive CSS Grid (`minmax(min(100%, 165px), 1fr)`).
  - Homepage `.portfolio-clients` skips the scroll-driven 3D orbit (`animation-timeline: view()`) and displays a static grid.
  - About `.portfolio-client-ticker` disables horizontal transform animation, enables native `overflow-x: auto`, and hides any Framer-cloned `li[aria-hidden="true"]` items.
  - `hero-reel-preview` and `.creative-ai-labs-video` pause and unload their video `src`.

## Portfolio Imagery

Show how each project works, not three crops of its landing page. Use a complete first view, then a specific product or design detail, then a different context such as mobile, another step in the flow, or a second moment in the original footage.

Use the source project's color and materials in each composition. Keep interfaces front-on when they need to be read. Use perspective only to distinguish a device or scene, never to hide edges. Never fabricate a screen or put a new device frame around a source that is already framed.

The case studies use the existing dark canvas and one stack of three figures with brief captions. Keep the new gallery static and use the image's own aspect ratio at every width. Source and caption choices live with the gallery assets in [`public/portfolio/gallery.json`](public/portfolio/gallery.json).

Each entry in `public/portfolio/gallery.json` maps a project slug to three ordered figures (`slot: 1..3`) with `mode` (`hero_browser`, `angled_feature`, `desktop_phone_pair`, `mobile_trio`, `mobile_duo_angled`, `desktop_app_window`, `console_duo`, `angled_app_window`), `file`, `alt`, and `caption`, rendered inside `.portfolio-gallery` with `width: 100%; height: auto`.

Smart Farm Intelligence uses a separate Featured Works cover from `public/portfolio/smart-farm-intelligence-featured.jpg` (`1140x1000`). Crop the counting and weighing station, not the brochure headings or metric cards. Keep the light-mode UI in the case study (`public/portfolio/smart-farm-intelligence-g1.jpg`) to show the operator workflow.

## Client Marks & Orbit

Homepage Clients shows five featured project marks (`smart-farm-intelligence`, `veo-pos`, `kala-the-brand`, `up-and-release`, `pawws`). The full 11-logo set (`up-and-release`, `veo-pos`, `aruna-travel`, `pawws`, `kala-the-brand`, `launchy`, `smart-farm-intelligence`, `kalcer-padel`, `thawaf`, `olwire`, `rvisualautomation`) lives in `public/portfolio/logos/` as transparent SVGs (`<svg viewBox="...">` with vector primitives only—no embedded `<image>`, `<text>`, `<script>`, or external/data `href`s) registered in `public/portfolio/clients.mjs`.

Keep the marks monochrome against the dark canvas, with a scroll-driven 3D orbit (`@supports (animation-timeline: view())`, `48deg` step across 5 items) on wide screens (`>= 810px` with motion enabled) and a 2-column readable grid (`10px` gap, odd last card centered) on mobile or with reduced motion. Smart Farm pairs its app icon with the portfolio project name. On `/about`, all 11 marks render inside `.portfolio-client-card` containers (inverted to dark ink via `filter: brightness(0.053)` under `body[toggle-theme="light"]` and `@media (prefers-color-scheme: light)` when `body:not([toggle-theme="dark"])`).
