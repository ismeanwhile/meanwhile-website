#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dirs = [
  path.join(root, "public", "mirror-assets"),
  path.join(root, "content", "mirror-pages"),
];
const exts = new Set([".mjs", ".js", ".json", ".html"]);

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
const oldProp =
  /uwbvo2wQ5:`(?:Awwwards|CSS Winner|Tech Behemoths|Strategy-led Design|AI-assisted Workflow|UI\/UX Craft|Web Performance|Motion Systems|Brand Consistency|Scalable Delivery|Client Collaboration|Continuous Optimization)`/g;
const yearProp = /MgQPVhhoq:`(?:20\d{2}|0[1-9])`/g;
const oldPlain = /Awwwards|CSS Winner|Tech Behemoths/g;

function patch(text) {
  let nameIndex = 0;
  let yearIndex = 0;
  text = text.replace(
    oldProp,
    () => `uwbvo2wQ5:\`${principles[nameIndex++ % principles.length][0]}\``,
  );
  text = text.replace(
    yearProp,
    () => `MgQPVhhoq:\`${principles[yearIndex++ % principles.length][1]}\``,
  );
  text = text.replace(
    /Awwwards image|CSS Winner award image|CSS Winner Award image|CSS Winner image|Tech Behemoths image/g,
    "Studio principle badge",
  );
  text = text.replace(oldPlain, "Studio Principles");
  return text;
}

function walk(dir) {
  let touched = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      touched += walk(fp);
      continue;
    }
    if (!exts.has(path.extname(fp))) continue;
    const before = fs.readFileSync(fp, "utf8");
    if (!oldPlain.test(before) && !oldProp.test(before)) {
      oldPlain.lastIndex = 0;
      oldProp.lastIndex = 0;
      continue;
    }
    oldPlain.lastIndex = 0;
    oldProp.lastIndex = 0;
    yearProp.lastIndex = 0;
    const after = patch(before);
    if (after !== before) {
      fs.writeFileSync(fp, after);
      console.log(path.relative(root, fp));
      touched++;
    }
  }
  return touched;
}

let total = 0;
for (const dir of dirs) if (fs.existsSync(dir)) total += walk(dir);
console.log(`Patched ${total} files.`);
