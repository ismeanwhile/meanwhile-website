#!/usr/bin/env node
/* Reverse patch: restore absolute URLs so Framer's new URL() works.
   The runtime shim intercepts fetch/XHR/script.src, and CSP blocks
   any leak. Keep the editor-bar blocking replacements as data: URLs. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "..");
const bundleRoot = path.join(repoRoot, "public", "mirror-assets", "framerusercontent.com", "sites");

const REVERTS = [
  ["/mirror-assets/cdnjs.cloudflare.com/", "https://cdnjs.cloudflare.com/"],
  ["/mirror-assets/framer.com/m/", "https://framer.com/m/"],
  ["/mirror-assets/framerusercontent.com/cms/", "https://framerusercontent.com/cms/"],
  ["/mirror-assets/framerusercontent.com/modules/", "https://framerusercontent.com/modules/"],
];

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith(".mjs") || entry.name.endsWith(".js")) out.push(full);
  }
  return out;
}

let touched = 0;
for (const file of walk(bundleRoot)) {
  let content = fs.readFileSync(file, "utf8");
  let changed = false;
  for (const [from, to] of REVERTS) {
    if (content.includes(from)) {
      content = content.split(from).join(to);
      changed = true;
    }
  }
  if (changed) {
    fs.writeFileSync(file, content);
    touched++;
    console.log(`reverted ${path.relative(repoRoot, file)}`);
  }
}
console.log(`\nDone. Reverted ${touched} files.`);
