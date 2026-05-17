import fs from "node:fs";
import path from "node:path";
import { cache } from "react";

const contentRoot = path.join(process.cwd(), "content", "mirror-pages");

export type MirrorRouteParams = {
  slug?: string[];
};

type MirrorPage = {
  route: string;
  html: string;
  title: string;
  description?: string;
  ogImage?: string;
};

/**
 * Normalize slug array: decode URI components, filter empty strings.
 */
function normalizeSlug(slug?: string[]): string[] {
  return (slug ?? []).filter(Boolean).map((part) => decodeURIComponent(part));
}

/**
 * Convert slug array to route path.
 */
function routeFromSlug(slug?: string[]): string {
  const clean = normalizeSlug(slug);
  return clean.length === 0 ? "/" : `/${clean.join("/")}`;
}

/**
 * Convert slug array to file system path.
 */
function fileFromSlug(slug?: string[]): string {
  const clean = normalizeSlug(slug);
  return clean.length === 0
    ? path.join(contentRoot, "index.html")
    : path.join(contentRoot, ...clean, "index.html");
}

/**
 * Read HTML file with path traversal protection.
 */
function readHtml(filePath: string): string | null {
  const resolved = path.resolve(filePath);

  if (!resolved.startsWith(path.resolve(contentRoot))) {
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
 * Remove meta tags, title, and Framer edit/analytics scripts from head.
 */
function cleanHeadForRuntime(head: string): string {
  return head
    .replace(/<meta\b[^>]*>/gi, "")
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, "")
    .replace(/<script\b[^>]*https:\/\/framer\.com\/edit\/init\.mjs[\s\S]*?<\/script>/gi, "")
    .replace(/<script\b[^>]*contentsquare[\s\S]*?<\/script>/gi, "");
}

/**
 * Normalize relative asset paths from ./ to /.
 */
function normalizeRuntimeHtml(html: string): string {
  return html
    .replace(/\bhref=(["'])\.\/(?=[^"']*)/g, "href=$1/")
    .replace(/\bsrc=(["'])\.\/(?=[^"']*)/g, "src=$1/")
    .replace(/\bposter=(["'])\.\/(?=[^"']*)/g, "poster=$1/");
}

/**
 * Load and process mirror page HTML.
 * Cached per slug to avoid repeated file I/O.
 * Runtime shim injected globally via app/layout.tsx, tidak perlu duplicate di sini.
 */
export const getMirrorPage = cache((slug?: string[]): MirrorPage | null => {
  const source = readHtml(fileFromSlug(slug));

  if (!source) {
    return null;
  }

  const head = matchContent(source, /<head[^>]*>([\s\S]*?)<\/head>/i) ?? "";
  const body = matchContent(source, /<body[^>]*>([\s\S]*?)<\/body>/i) ?? source;
  const title = matchContent(head, /<title[^>]*>([\s\S]*?)<\/title>/i) ?? "Meanwhile";
  const description = matchContent(
    head,
    /<meta\s+name=["']description["']\s+content=["']([^"']*)["'][^>]*>/i,
  );
  const ogImage = matchContent(
    head,
    /<meta\s+property=["']og:image["']\s+content=["']([^"']*)["'][^>]*>/i,
  );

  return {
    route: routeFromSlug(slug),
    html: normalizeRuntimeHtml(`${cleanHeadForRuntime(head)}${body}`),
    title,
    description,
    ogImage,
  };
});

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
