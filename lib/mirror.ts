import fs from "node:fs";
import path from "node:path";

const contentRoot = path.join(process.cwd(), "content", "mirror-pages");

export type MirrorRouteParams = {
  slug?: string[];
};

export type MirrorPage = {
  route: string;
  html: string;
  title: string;
  description?: string;
  ogImage?: string;
};

/** Route params from Next are already decoded. Reject unsafe file path segments. */
function normalizeSlug(slug?: string[]): string[] | null {
  const parts = (slug ?? []).filter(Boolean);
  return parts.some((part) => part === "." || part === ".." || /[/\\\0]/.test(part)) ? null : parts;
}

/**
 * Convert slug array to route path.
 */
function routeFromSlug(slug?: string[]): string {
  const clean = normalizeSlug(slug);
  return !clean || clean.length === 0 ? "/" : `/${clean.join("/")}`;
}

/**
 * Convert slug array to file system path.
 */
function fileFromSlug(slug?: string[]): string | null {
  const clean = normalizeSlug(slug);
  if (!clean) return null;
  return clean.length === 0
    ? path.join(contentRoot, "index.html")
    : path.join(contentRoot, ...clean, "index.html");
}

/**
 * Read HTML file with path traversal protection.
 */
function readHtml(filePath: string): string | null {
  const resolved = path.resolve(filePath);

  const relative = path.relative(contentRoot, resolved);
  if (relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    return null;
  }

  if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
    return null;
  }

  return fs.readFileSync(resolved, "utf8");
}

/**
 * Extract content from HTML using regex pattern.
 */
function matchContent(html: string, pattern: RegExp): string | undefined {
  return html.match(pattern)?.[1]?.trim();
}

/**
 * Remove meta tags, title, base, and Framer edit/analytics scripts from head.
 * Head content is inlined into <body>, so <base> and <link rel=canonical> would
 * lose their meaning there; canonical is emitted through Next metadata instead.
 */
function cleanHeadForRuntime(head: string): string {
  return head
    .replace(/<base\b[^>]*>/gi, "")
    .replace(/<meta\b[^>]*>/gi, "")
    .replace(
      /<link\b[^>]*rel=["'](?:canonical|icon|apple-touch-icon|shortcut icon)["'][^>]*>/gi,
      "",
    )
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, "")
    .replace(/<script\b[^>]*https:\/\/framer\.com\/edit\/init\.mjs[\s\S]*?<\/script>/gi, "")
    .replace(/<script\b[^>]*contentsquare[\s\S]*?<\/script>/gi, "");
}

const publicRoot = path.join(process.cwd(), "public");

/**
 * Framer declares every weight of every family it knows about, but only the fonts this site
 * actually uses were mirrored. A @font-face whose files are all missing can only ever fail to
 * load, so it is dropped instead of being shipped in every page.
 */
function pruneUnavailableFonts(html: string): string {
  return html.replace(/@font-face\s*\{([^{}]*)\}/g, (block, body: string) => {
    const local = [...body.matchAll(/url\(\s*["']?(\/[^"')]+)["']?\s*\)/g)];
    const loadable = local.some((match) =>
      fs.existsSync(path.join(publicRoot, match[1]!.split(/[?#]/)[0]!)),
    );
    return local.length > 0 && !loadable ? "" : block;
  });
}

const namedEntities: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

/**
 * Decode HTML entities once, so titles coming from the mirrored source
 * ("Indonesia &amp; US") are not escaped a second time by React.
 */
function decodeEntities(value: string): string {
  return value.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, code: string) => {
    if (code.startsWith("#")) {
      const hex = code[1]?.toLowerCase() === "x";
      const point = Number.parseInt(hex ? code.slice(2) : code.slice(1), hex ? 16 : 10);
      return point > 0 && point <= 0x10ffff && !(point >= 0xd800 && point <= 0xdfff)
        ? String.fromCodePoint(point)
        : match;
    }
    return namedEntities[code.toLowerCase()] ?? match;
  });
}

/**
 * Resolve a relative URL against the page it was authored for.
 * Framer emits "./sibling" relative to the page URL, which breaks once the
 * page is flattened to /work/... by this mirror.
 */
function resolveRelativeUrl(value: string, route: string): string {
  if (value === "/#top") return "/";
  if (!/^\.{1,2}\//.test(value)) return value;

  try {
    const base = new URL(`https://mirror.invalid${route}`);
    const resolved = new URL(value, base);
    if (resolved.origin !== base.origin) return value;
    if (resolved.pathname === "/" && resolved.hash === "#top") resolved.hash = "";
    return `${resolved.pathname}${resolved.search}${resolved.hash}`;
  } catch {
    return value;
  }
}

const URL_ATTRIBUTE = /\b(href|src|poster)=(["'])([^"']*)\2/gi;

/**
 * Normalize relative href/src/poster values to root-relative paths.
 */
function normalizeRuntimeHtml(html: string, route: string): string {
  return html.replace(
    URL_ATTRIBUTE,
    (_match, attribute: string, quote: string, value: string) =>
      `${attribute}=${quote}${resolveRelativeUrl(value, route)}${quote}`,
  );
}

const footerLabels = { services: "Services", "ai labs": "AI Labs" } as const;

function restoreSemantics(html: string): string {
  const nativeMain = /<main(?=[\s>])/.test(html);
  return (
    html
      .replace(
        /<div data-framer-root\b/,
        `<div data-framer-root id="page-content" tabindex="-1"${nativeMain ? "" : ' role="main"'}`,
      )
      .replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/g, (footer) =>
        footer
          // ponytail: strip unused social slots by their exported classes until snapshots are regenerated.
          .replace(
            /<!--\$--><a class="(?:framer-1qc49kj|framer-szo26r)\b(?![^>]*\shref=)[^>]*>[\s\S]*?<\/a><!--\/\$-->/g,
            "",
          )
          .replace(
            /<a\b(?=[^>]*\shref=)(?![^>]*\saria-label=)[^>]*\bdata-framer-name="(services|ai labs)"[^>]*>/g,
            (tag, name: keyof typeof footerLabels) =>
              tag.replace(/>$/, ` aria-label="${footerLabels[name]}">`),
          ),
      )
      .replace(
        /<a(?=[^>]*class="[^"]*\bframer-gZ0X5\b)(?=[^>]*href="\/work")/g,
        '<a aria-label="View all projects"',
      )
      .replace(/<button\b[^>]*\saria-pressed="false"[^>]*>/g, (tag) =>
        tag
          .replace("<button", '<button aria-label="Dark mode"')
          .replace('aria-pressed="false"', 'aria-pressed="true"'),
      )
      // ponytail: match the exported FAQ row and RichText until snapshots can be regenerated.
      .replace(
        /(<div class="[^"]*\bframer-so486c\b[^>]*\bdata-framer-name="[^"]* (Closed|Opened)"[^>]*)( tabindex="0")(>[\s\S]*?<div class="framer-qq5cru"[^>]*)(>\s*<p\b[^>]*>([\s\S]*?)<\/p>)/g,
        (_block, row, state, _tab, question, content, text) => {
          const label = text.replace(/<[^>]*>/g, "").replaceAll('"', "&quot;");
          return `${row} tabindex="-1"${question} role="button" tabindex="0" aria-label="${label}" aria-expanded="${state === "Opened"}" aria-disabled="true"${content}`;
        },
      )
      .replace(
        /<figure class="framer-text framer-table-wrapper">/g,
        '<figure class="framer-text framer-table-wrapper" tabindex="0">',
      )
  );
}

function deferOffscreenMedia(html: string, route: string): string {
  // Home's first images are work covers; its hero has a video poster instead.
  let eagerImages = route === "/" || route === "/ai-labs" ? 0 : 1;
  return (
    html
      // Legacy handover data references missing gallery slots. Use the same project's first figure.
      .replace(/\/portfolio\/(aruna-travel|olwire)-g4\.jpg/g, "/portfolio/$1-g1.jpg")
      .replace(/<img\b[^>]*>/gi, (tag) => {
        // These studio previews exported MP4s in image tags. Use stills from the clips.
        tag = tag.replace(
          /(\/mirror-assets\/framerusercontent\.com\/assets\/(?:XDgwAJjR9S6XWNDVgpKHtnno9T0|RlKTJ9ZnR8JDTSsKouGyT4pIlxQ|P08dNtnQGOatSwxaWZIHpBqk|kxZmQyAb6Of8UWJoER2WGcnVtg))\.mp4(?=["'])/g,
          "$1-poster.webp",
        );
        if (/\b(?:loading|fetchpriority)=/i.test(tag) || eagerImages-- > 0) return tag;
        return tag.replace(/^<img\b/i, '<img loading="lazy"');
      })
      .replace(/<video\b[^>]*>/gi, (tag) => {
        if (!/\b(?:hero-reel-preview|creative-ai-labs-video)\b/.test(tag)) return tag;
        return tag
          .replace(/\s(?:autoplay|preload(?:=["'][^"']*["'])?)(?=[\s>])/gi, "")
          .replace(/\ssrc=(['"])(.*?)\1/i, " data-deferred-src=$1$2$1")
          .replace(/^<video\b/i, '<video preload="none"');
      })
  );
}

// Documents are assembled once per route at build time, not rendered by React.
export function getMirrorPage(slug?: string[]): MirrorPage | null {
  const file = fileFromSlug(slug);
  const source = file ? readHtml(file) : null;

  if (!source) {
    return null;
  }

  const head = matchContent(source, /<head[^>]*>([\s\S]*?)<\/head>/i) ?? "";
  const body = matchContent(source, /<body[^>]*>([\s\S]*?)<\/body>/i) ?? source;
  const route = routeFromSlug(slug);
  const rawTitle = matchContent(head, /<title[^>]*>([\s\S]*?)<\/title>/i) ?? "Meanwhile";
  const description = decodeEntities(
    matchContent(head, /<meta\s+name=["']description["']\s+content=["']([^"']*)["'][^>]*>/i) ?? "",
  );
  const ogImage = matchContent(
    head,
    /<meta\s+property=["']og:image["']\s+content=["']([^"']*)["'][^>]*>/i,
  );

  return {
    route,
    html: deferOffscreenMedia(
      restoreSemantics(
        normalizeRuntimeHtml(pruneUnavailableFonts(`${cleanHeadForRuntime(head)}${body}`), route),
      ),
      route,
    ),
    title: decodeEntities(rawTitle),
    description: description || undefined,
    ogImage: ogImage ? resolveRelativeUrl(ogImage, route) : undefined,
  };
}

/**
 * List all mirror pages for static generation.
 * Walks content/mirror-pages directory and returns slug params for each index.html.
 */
export function listMirrorStaticParams(): MirrorRouteParams[] {
  const routes: MirrorRouteParams[] = [];

  function walk(dir: string): void {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        walk(fullPath);
        continue;
      }

      if (entry.name !== "index.html") {
        continue;
      }

      const relativeDir = path.relative(contentRoot, path.dirname(fullPath));
      routes.push({
        slug: relativeDir === "" ? [] : relativeDir.split(path.sep),
      });
    }
  }

  walk(contentRoot);
  return routes.sort((a, b) => (a.slug ?? []).join("/").localeCompare((b.slug ?? []).join("/")));
}
