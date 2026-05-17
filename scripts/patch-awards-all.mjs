#!/usr/bin/env node
/**
 * Brute-force replace ALL award names in ALL mirror files.
 * Replaces uwbvo2wQ5:`<name>` + MgQPVhhoq:`<year>` props sequentially,
 * plus plain text Awwwards/CSS Winner/Tech Behemoths in search indexes.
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

const oldNames = new Set(["Awwwards", "CSS Winner", "Tech Behemoths"]);
const NAME_PROP = "uwbvo2wQ5:`";
const YEAR_PROP = "MgQPVhhoq:`";

function patchProps(text) {
  let out = "";
  let ptr = 0;
  let count = 0;
  while (ptr < text.length) {
    const nameIdx = text.indexOf(NAME_PROP, ptr);
    if (nameIdx === -1) {
      out += text.slice(ptr);
      break;
    }
    out += text.slice(ptr, nameIdx);
    const nameStart = nameIdx + NAME_PROP.length;
    const nameEnd = text.indexOf("`", nameStart);
    if (nameEnd === -1) {
      out += text.slice(nameIdx);
      break;
    }
    const name = text.slice(nameStart, nameEnd);
    const yearIdx = text.indexOf(YEAR_PROP, nameEnd);
    if (!oldNames.has(name) || yearIdx === -1 || yearIdx > nameEnd + 700) {
      out += text.slice(nameIdx, nameEnd + 1);
      ptr = nameEnd + 1;
      continue;
    }
    const yearStart = yearIdx + YEAR_PROP.length;
    const yearEnd = text.indexOf("`", yearStart);
    if (yearEnd === -1) {
      out += text.slice(nameIdx);
      break;
    }
    const [newName, newYear] = principles[count % principles.length];
    out += NAME_PROP + newName + "`";
    out += text.slice(nameEnd + 1, yearIdx);
    out += YEAR_PROP + newYear + "`";
    ptr = yearEnd + 1;
    count += 1;
  }
  return [out, count];
}

const dirs = [
  path.join(root, "public", "mirror-assets"),
  path.join(root, "content", "mirror-pages"),
];
const exts = new Set([".mjs", ".js", ".json", ".html"]);

function walk(dir) {
  let total = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      total += walk(fp);
      continue;
    }
    if (!exts.has(path.extname(fp))) continue;
    let text = fs.readFileSync(fp, "utf8");
    const before = text;

    // Prop-based replacement
    const [patched, count] = patchProps(text);
    text = patched;

    // Plain text replacements in search indexes and alt texts
    text = text.split("Awwwards image").join("Studio principle badge");
    text = text.split("CSS Winner award image").join("Studio principle badge");
    text = text.split("CSS Winner Award image").join("Studio principle badge");
    text = text.split("CSS Winner image").join("Studio principle badge");
    text = text.split("Tech Behemoths image").join("Studio principle badge");

    // Search index: replace remaining plain award names
    text = text.split('"Awwwards"').join('"Studio Principles"');
    text = text.split('"CSS Winner"').join('"Studio Principles"');
    text = text.split('"Tech Behemoths"').join('"Studio Principles"');

    if (text !== before) {
      fs.writeFileSync(fp, text);
      console.log(`${path.relative(root, fp)} (${count} prop rows)`);
      total += 1;
    }
  }
  return total;
}

let total = 0;
for (const dir of dirs) {
  if (fs.existsSync(dir)) total += walk(dir);
}
console.log(`Updated ${total} files total.`);
