const fs = require("fs");
const path = require("path");

const baseUrl = process.env.BASE_URL || "http://127.0.0.1:3000";
const contentRoot = path.join(process.cwd(), "content", "mirror-pages");
const reportPath = path.join(process.cwd(), "mirror-asset-audit.md");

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
  const attributes = /\b(?:src|href|poster|content)=["']([^"']+)["']/gi;
  const srcset = /\bsrcset=["']([^"']+)["']/gi;
  let match;

  while ((match = attributes.exec(html))) {
    addUrl(match[1], urls);
  }

  while ((match = srcset.exec(html))) {
    for (const item of match[1].split(",")) {
      addUrl(item.trim().split(/\s+/)[0], urls);
    }
  }

  return urls;
}

function addUrl(value, urls) {
  if (!value || value.startsWith("data:") || value.startsWith("blob:") || value.startsWith("#")) {
    return;
  }

  if (value.startsWith("/mirror-assets/") || value.startsWith("/_next/")) {
    urls.add(value);
  }
}

async function checkUrl(urlPath) {
  const url = new URL(urlPath, baseUrl).toString();
  const response = await fetch(url);

  return {
    url: urlPath,
    status: response.status,
    ok: response.ok,
  };
}

async function main() {
  const routes = discoverRoutes();
  const allUrls = new Set();
  const routeResults = [];

  for (const route of routes) {
    const response = await fetch(new URL(route, baseUrl));
    const html = await response.text();
    const ok = response.ok;
    routeResults.push({ route, status: response.status, ok });

    for (const url of parseUrls(html)) {
      allUrls.add(url);
    }
  }

  const assetResults = [];
  for (const url of [...allUrls].sort()) {
    assetResults.push(await checkUrl(url));
  }

  const failedRoutes = routeResults.filter((result) => !result.ok);
  const failedAssets = assetResults.filter((result) => !result.ok);
  const lines = [
    "# Mirror Asset Audit",
    "",
    `Base URL: ${baseUrl}`,
    `Routes checked: ${routes.length}`,
    `Assets checked: ${assetResults.length}`,
    `Failed routes: ${failedRoutes.length}`,
    `Failed assets: ${failedAssets.length}`,
  ];

  if (failedRoutes.length || failedAssets.length) {
    lines.push("", "## Failures", "");
    for (const failure of failedRoutes) {
      lines.push(`- route ${failure.route}: ${failure.status}`);
    }
    for (const failure of failedAssets) {
      lines.push(`- asset ${failure.url}: ${failure.status}`);
    }
  }

  fs.writeFileSync(reportPath, `${lines.join("\n")}\n`);
  console.log(`Routes: ${routes.length}`);
  console.log(`Assets: ${assetResults.length}`);
  console.log(`Failed routes: ${failedRoutes.length}`);
  console.log(`Failed assets: ${failedAssets.length}`);

  if (failedRoutes.length || failedAssets.length) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
