const fs = require("node:fs");
const path = require("node:path");

const baseUrl = URL.parse(process.env.BASE_URL || "http://127.0.0.1:3000");
const contentRoot = path.join(__dirname, "..", "content", "mirror-pages");
const fetchOptions = { redirect: "manual" };

const scopedPrefixes = [
  "/mirror-assets/",
  "/_next/",
  "/portfolio/",
  "/assets/",
  "/video/",
  "/fonts/",
  "/logo/",
  "/og/",
];

const scopedRootFiles = new Set([
  "/Colmeak.otf",
  "/icon.png",
  "/icon.svg",
  "/apple-icon.png",
  "/favicon.ico",
]);

function discoverRoutes() {
  const routes = [];

  function walk(dir) {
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
      routes.push(relativeDir === "" ? "/" : `/${relativeDir.replaceAll(path.sep, "/")}`);
    }
  }

  walk(contentRoot);
  return routes.sort();
}

function parseUrls(html) {
  const urls = new Set();
  // ponytail: scan rendered attributes only; use browser tracing for runtime or CSS dependencies.
  const attributes =
    /\s(src|data-deferred-src|href|poster|content|srcset|imagesrcset)\s*=\s*(["'])(.*?)\2/gi;
  for (const [, attribute, , value] of html.matchAll(attributes)) {
    if (attribute.toLowerCase().endsWith("srcset")) {
      for (const item of value.split(",")) {
        addUrl(item.trim().split(/\s+/)[0], urls);
      }
    } else {
      addUrl(value, urls);
    }
  }

  return urls;
}

function addUrl(value, urls) {
  if (!value?.startsWith("/")) return;

  const url = URL.parse(value.replaceAll("&amp;", "&"), baseUrl);
  if (!url || url.origin !== baseUrl.origin) return;

  const { pathname, search } = url;
  if (
    scopedPrefixes.some((prefix) => pathname.startsWith(prefix)) ||
    scopedRootFiles.has(pathname)
  ) {
    urls.add(`${pathname}${search}`);
  }
}

async function main() {
  if (
    !baseUrl ||
    !["http:", "https:"].includes(baseUrl.protocol) ||
    baseUrl.username ||
    baseUrl.password
  ) {
    throw new Error("BASE_URL must be an absolute HTTP(S) URL without credentials.");
  }

  const routes = discoverRoutes();
  const allUrls = new Set();
  const failedRoutes = [];
  const failedAssets = [];

  for (const route of routes) {
    const response = await fetch(new URL(route, baseUrl), fetchOptions);
    if (!response.ok) {
      await response.body?.cancel();
      failedRoutes.push({ route, status: response.status });
      continue;
    }

    for (const url of parseUrls(await response.text())) {
      allUrls.add(url);
    }
  }

  for (const url of [...allUrls].sort()) {
    const response = await fetch(new URL(url, baseUrl), fetchOptions);
    await response.body?.cancel();
    if (!response.ok) failedAssets.push({ url, status: response.status });
  }

  console.log(`Base URL: ${baseUrl.origin}`);
  console.log(`Routes: ${routes.length}`);
  console.log(`Assets: ${allUrls.size}`);
  console.log(`Failed routes: ${failedRoutes.length}`);
  console.log(`Failed assets: ${failedAssets.length}`);

  for (const failure of failedRoutes) {
    console.log(`FAIL route ${failure.route}: ${failure.status}`);
  }
  for (const failure of failedAssets) {
    console.log(`FAIL asset ${failure.url}: ${failure.status}`);
  }

  if (failedRoutes.length || failedAssets.length) {
    process.exitCode = 1;
  }
}

if (process.argv[2] === "--self-test") {
  const assert = require("node:assert/strict");
  const html = `
    <video data-deferred-src='/video/reel.mp4' poster = "/assets/poster.webp"></video>
    <link imagesrcset="/portfolio/work.webp?x=1&amp;y=2 2x,/assets/poster.webp 1x">
    <a href="/contact">Contact</a><img src="https://example.invalid/assets/remote.png">
  `;
  assert.deepEqual(
    [...parseUrls(html)],
    ["/video/reel.mp4", "/assets/poster.webp", "/portfolio/work.webp?x=1&y=2"],
  );
  console.log("Audit parser check passed.");
} else {
  main().catch((error) => {
    console.log(`Audit failed: ${error.message}`);
    process.exitCode = 1;
  });
}
