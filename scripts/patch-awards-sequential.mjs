#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const targets = [
  path.join(
    root,
    "public",
    "mirror-assets",
    "framerusercontent.com",
    "sites",
    "4Txmcbcepuaft1baxWUW9z",
    "kq5i3DXpdfgtkmNoszArYFU_pqnecvLbzZSiaHnqxNc.CbNty6n5.mjs",
  ),
  path.join(
    root,
    "public",
    "mirror-assets",
    "framerusercontent.com",
    "sites",
    "4Txmcbcepuaft1baxWUW9z",
    "ZqtpUdXKRDarodGS_2_CwdIKjYuHZFVbrE8bE3QXnSM.8Wy41PpV.mjs",
  ),
  path.join(
    root,
    "public",
    "mirror-assets",
    "framerusercontent.com",
    "sites",
    "4Txmcbcepuaft1baxWUW9z",
    "-uRoRo6yoQCf3kUFaIPoTBltRlKHwT58g9bkPRYwkCY.KZgWBtoS.mjs",
  ),
];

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

function patchFile(file) {
  if (!fs.existsSync(file)) return 0;
  const text = fs.readFileSync(file, "utf8");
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
  if (out !== text) fs.writeFileSync(file, out);
  return count;
}

let total = 0;
for (const file of targets) {
  const count = patchFile(file);
  if (count) console.log(`${path.relative(root, file)} — ${count} rows`);
  total += count;
}
console.log(`Patched ${total} rows.`);
