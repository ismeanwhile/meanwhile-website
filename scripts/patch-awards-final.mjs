#!/usr/bin/env node
/**
 * Final brute-force: walk ALL .mjs/.js/.json/.html in public/mirror-assets,
 * replace EVERY uwbvo2wQ5:`<old award>` with principle name (cycling 1-9),
 * AND fix MgQPVhhoq year if still 20xx.
 * Also replace plain text award names in search indexes.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const principles = [
  ["Strategy-led Design", "01"],
  ["AI-assisted Workflow", "02"],
  ["UI/UX Craft", "03"],
  ["Web Performance", "04"],
  ["Motion Systems", "05"],
  ["Brand Consistency", "06"],
  ["Scalable Delivery", "07"],
  ["Client Collaboration", "08"],
  ["Continuous Optimization", "09"],
];

const oldNames = new Set([
  "Awwwards",
  "CSS Winner",
  "Tech Behemoths",
  "Strategy-led Design",
  "AI-assisted Workflow",
  "UI/UX Craft",
  "Web Performance",
  "Motion Systems",
  "Brand Consistency",
  "Scalable Delivery",
  "Client Collaboration",
  "Continuous Optimization",
]);

function patchFile(filePath) {
  let text = fs.readFileSync(filePath, "utf8");
  const before = text;

  // --- Patch uwbvo2wQ5 + MgQPVhhoq props ---
  let out = "";
  let ptr = 0;
  let rowIdx = 0;
  const NPROP = "uwbvo2wQ5:`";
  const YPROP = "MgQPVhhoq:`";

  while (ptr < text.length) {
    const ni = text.indexOf(NPROP, ptr);
    if (ni === -1) {
      out += text.slice(ptr);
      break;
    }
    out += text.slice(ptr, ni);
    const ns = ni + NPROP.length;
    const ne = text.indexOf("`", ns);
    if (ne === -1) {
      out += text.slice(ni);
      break;
    }
    const name = text.slice(ns, ne);

    if (!oldNames.has(name)) {
      out += text.slice(ni, ne + 1);
      ptr = ne + 1;
      continue;
    }

    // Find year prop nearby
    const yi = text.indexOf(YPROP, ne);
    if (yi === -1 || yi > ne + 700) {
      out += text.slice(ni, ne + 1);
      ptr = ne + 1;
      continue;
    }
    const ys = yi + YPROP.length;
    const ye = text.indexOf("`", ys);
    if (ye === -1) {
      out += text.slice(ni);
      break;
    }

    const [newName, newYear] = principles[rowIdx % principles.length];
    out += NPROP + newName + "`";
    out += text.slice(ne + 1, yi);
    out += YPROP + newYear + "`";
    ptr = ye + 1;
    rowIdx += 1;
  }
  text = out;

  // --- Plain text replacements ---
  const plainReplace = [
    ["Awwwards image", "Studio principle badge"],
    ["CSS Winner award image", "Studio principle badge"],
    ["CSS Winner Award image", "Studio principle badge"],
    ["CSS Winner image", "Studio principle badge"],
    ["Tech Behemoths image", "Studio principle badge"],
    ['"Awwwards"', '"Studio Principles"'],
    ['"CSS Winner"', '"Studio Principles"'],
    ['"Tech Behemoths"', '"Studio Principles"'],
  ];
  for (const [from, to] of plainReplace) {
    text = text.split(from).join(to);
  }

  if (text !== before) {
    fs.writeFileSync(filePath, text);
    return rowIdx;
  }
  return 0;
}

const exts = new Set([".mjs", ".js", ".json", ".html"]);
function walk(dir) {
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      count += walk(fp);
      continue;
    }
    if (!exts.has(path.extname(fp))) continue;
    const rows = patchFile(fp);
    if (rows > 0) {
      console.log(`${path.relative(root, fp)} — ${rows} prop rows`);
      count += 1;
    } else if (rows === 0) {
      // Check if plain text changed
      // (patchFile returns 0 for prop rows but file may still have changed)
      // Re-read to verify... actually patchFile already wrote if changed
    }
  }
  return count;
}

const assetsDir = path.join(root, "public", "mirror-assets");
const pagesDir = path.join(root, "content", "mirror-pages");
let total = 0;
if (fs.existsSync(assetsDir)) total += walk(assetsDir);
if (fs.existsSync(pagesDir)) total += walk(pagesDir);
console.log(`Done. ${total} files patched.`);
