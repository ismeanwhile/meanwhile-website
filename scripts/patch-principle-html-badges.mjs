#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const descriptions = [
  "Discovery first",
  "Speed + craft",
  "User-led clarity",
  "Fast + stable",
  "Motion with purpose",
  "One visual system",
  "Built to scale",
  "Transparent rhythm",
  "Measure + improve",
];

function svgData(text) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect width="400" height="400" rx="200" fill="#0d0d0d"/><text x="200" y="205" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="Inter, Arial, sans-serif" font-size="42" font-weight="600" letter-spacing="-1">${text.replace(/&/g, "&amp;")}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function patchFile(file) {
  let text = fs.readFileSync(file, "utf8");
  const before = text;
  let index = 0;

  // Match <img ... src="..." ... alt="<anything resembling award/principle>" ...>
  // Old alts: "Studio principle badge", "Awwwards image" (already mapped), "CSS Award image", "Tech Behemoth 2022 image"
  text = text.replace(
    /<img\b[^>]*\bsrc="\/mirror-assets\/framerusercontent\.com\/images\/[^"]*fa8ef18576\.webp"[^>]*>/g,
    (match) => {
      const desc = descriptions[index % descriptions.length];
      index += 1;
      const newSrc = svgData(desc);
      return match
        .replace(/\bsrc="[^"]*"/, `src="${newSrc}"`)
        .replace(/\balt="[^"]*"/, `alt="${desc}"`);
    },
  );

  if (text !== before) {
    fs.writeFileSync(file, text);
    return index;
  }
  return 0;
}

const files = [
  path.join(root, "content", "mirror-pages", "index.html"),
  path.join(root, "content", "mirror-pages", "about", "index.html"),
];

let total = 0;
for (const file of files) {
  if (!fs.existsSync(file)) continue;
  const changed = patchFile(file);
  if (changed) {
    console.log(`${path.relative(root, file)} — ${changed} badges`);
    total += changed;
  }
}
console.log(`Updated ${total} badges in HTML.`);
