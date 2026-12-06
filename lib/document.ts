import type { MirrorPage } from "@/lib/mirror";

// The complete HTML document for a mirrored route. Pages are fully static, so the document is
// assembled as a string at build time instead of going through React: that keeps every snapshot
// out of the client-side payload and loads no framework JavaScript for content that has none.

const SITE_TITLE = "Meanwhile | Design and Development Studio";
const SITE_DESCRIPTION =
  "Meanwhile is an Indonesian design and development studio for brand identities, websites, digital products, and AI automation.";
const MOBILE_LINKS: [href: string, label: string][] = [
  ["/", "Home"],
  ["/work", "Work"],
  ["/about", "About"],
  ["/services", "Services"],
  ["/ai-labs", "AI Labs"],
  ["/blog", "Blog"],
  ["/contact", "Contact"],
];
const ICONS = [
  '<link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="16x16"/>',
  '<link rel="icon" href="/icon.png" type="image/png" sizes="32x32"/>',
  '<link rel="icon" href="/icon.svg" type="image/svg+xml" sizes="any"/>',
  '<link rel="apple-touch-icon" href="/apple-icon.png" type="image/png" sizes="180x180"/>',
];

const ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ENTITIES[character]!);
}

const meta = (name: string, content: string) =>
  `<meta name="${name}" content="${escapeHtml(content)}"/>`;
const property = (name: string, content: string) =>
  `<meta property="${name}" content="${escapeHtml(content)}"/>`;

export function renderDocument(
  page: MirrorPage,
  assets: { css: string; shim: string; siteUrl: string },
): string {
  const url = `${assets.siteUrl}${page.route === "/" ? "" : page.route}`;
  const title = page.title || SITE_TITLE;
  const description = page.description ?? SITE_DESCRIPTION;
  const image = new URL(page.ogImage ?? "/og/meanwhile.jpg", assets.siteUrl).href;

  return [
    "<!DOCTYPE html>",
    '<html lang="en">',
    "<head>",
    '<meta charset="utf-8"/>',
    '<meta name="viewport" content="width=device-width, initial-scale=1"/>',
    `<style>${assets.css}</style>`,
    `<script id="local-runtime-shim">${assets.shim}</script>`,
    '<meta name="theme-color" content="#0d0d0d"/>',
    `<title>${escapeHtml(title)}</title>`,
    meta("description", description),
    meta("robots", "index, follow, max-image-preview:large"),
    `<link rel="canonical" href="${escapeHtml(url)}"/>`,
    property("og:type", "website"),
    property("og:site_name", "Meanwhile"),
    property("og:locale", "en_US"),
    property("og:title", title),
    property("og:description", description),
    property("og:url", url),
    ...(image ? [property("og:image", image)] : []),
    meta("twitter:card", "summary_large_image"),
    meta("twitter:title", title),
    meta("twitter:description", description),
    ...(image ? [meta("twitter:image", image)] : []),
    ...ICONS,
    "</head>",
    "<body>",
    '<script>document.body.setAttribute("toggle-theme",document.documentElement.getAttribute("toggle-theme"));</script>',
    '<a class="mirror-skip-link" href="#page-content">Skip to content</a>',
    '<details class="mirror-mobile-menu"><summary aria-label="Navigation menu"></summary>',
    '<nav aria-label="Primary">',
    ...MOBILE_LINKS.map(
      ([href, label]) =>
        `<a href="${href}"${page.route === href ? ' aria-current="page"' : ""}>${label}</a>`,
    ),
    "</nav></details>",
    `<div data-next-mirror-route="${escapeHtml(page.route)}">${page.html}</div>`,
    "</body>",
    "</html>",
  ].join("");
}
