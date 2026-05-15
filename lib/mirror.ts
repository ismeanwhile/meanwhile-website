import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import { localRuntimeShim } from "./local-runtime-shim";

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

function normalizeSlug(slug?: string[]) {
  return (slug ?? []).filter(Boolean).map((part) => decodeURIComponent(part));
}

function routeFromSlug(slug?: string[]) {
  const clean = normalizeSlug(slug);
  return clean.length === 0 ? "/" : `/${clean.join("/")}`;
}

function fileFromSlug(slug?: string[]) {
  const clean = normalizeSlug(slug);
  return clean.length === 0
    ? path.join(contentRoot, "index.html")
    : path.join(contentRoot, ...clean, "index.html");
}

function readHtml(filePath: string) {
  const resolved = path.resolve(filePath);

  if (!resolved.startsWith(path.resolve(contentRoot))) {
    return null;
  }

  if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
    return null;
  }

  return fs.readFileSync(resolved, "utf8");
}

function matchContent(html: string, pattern: RegExp) {
  return html.match(pattern)?.[1]?.trim();
}

function cleanHeadForRuntime(head: string) {
  return head
    .replace(/<meta\b[^>]*>/gi, "")
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, "")
    .replace(/<script\b[^>]*https:\/\/framer\.com\/edit\/init\.mjs[\s\S]*?<\/script>/gi, "")
    .replace(/<script\b[^>]*contentsquare[\s\S]*?<\/script>/gi, "");
}

function normalizeRuntimeHtml(html: string) {
  return html
    .replace(/\bhref=(["'])\.\/(?=[^"']*)/g, "href=$1/")
    .replace(/\bsrc=(["'])\.\/(?=[^"']*)/g, "src=$1/")
    .replace(/\bposter=(["'])\.\/(?=[^"']*)/g, "poster=$1/");
}

function injectRuntimeShim(html: string) {
  return `<script>${localRuntimeShim}</script>${html}`;
}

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
    html: injectRuntimeShim(normalizeRuntimeHtml(`${cleanHeadForRuntime(head)}${body}`)),
    title,
    description,
    ogImage,
  };
});

export function listMirrorStaticParams(): MirrorRouteParams[] {
  const routes: MirrorRouteParams[] = [];

  function walk(dir: string) {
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
