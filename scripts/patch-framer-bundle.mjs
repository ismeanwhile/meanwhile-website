#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "..");
const bundleRoot = path.join(repoRoot, "public", "mirror-assets", "framerusercontent.com", "sites");

const REPLACEMENTS = [
  ["https://cdnjs.cloudflare.com/", "/mirror-assets/cdnjs.cloudflare.com/"],
  ["https://framer.com/m/", "/mirror-assets/framer.com/m/"],
  ["https://framerusercontent.com/cms/", "/mirror-assets/framerusercontent.com/cms/"],
  ["https://framerusercontent.com/modules/", "/mirror-assets/framerusercontent.com/modules/"],
  ["https://framer.com/edit/init.mjs", "data:text/javascript,export default null"],
  ["https://framer.com/edit", "data:text/javascript,export default null"],
  ["https://framer.com/bootstrap.", "data:text/javascript,/*stripped*/ #"],
  ["https://app.framerstatic.com/", "data:text/javascript,/*stripped*/ #"],
  ["https://api.framer.com/", "/_blocked/api.framer.com/"],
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
let totalReplacements = 0;
for (const file of walk(bundleRoot)) {
  let content = fs.readFileSync(file, "utf8");
  let changed = false;
  let fileReplacements = 0;
  for (const [from, to] of REPLACEMENTS) {
    if (content.includes(from)) {
      const occurrences = content.split(from).length - 1;
      content = content.split(from).join(to);
      fileReplacements += occurrences;
      changed = true;
    }
  }
  if (changed) {
    fs.writeFileSync(file, content);
    touched++;
    totalReplacements += fileReplacements;
    console.log(`patched ${path.relative(repoRoot, file)} (${fileReplacements} replacements)`);
  }
}

console.log(`\nDone. Patched ${touched} files, ${totalReplacements} total replacements.`);
