#!/usr/bin/env node
/**
 * Replace award names and years in Framer JS bundles and HTML mirror pages.
 * Awards use two props in JS: uwbvo2wQ5:`<name>` and MgQPVhhoq:`<year>`
 * In HTML they appear as per-character <span> inside "Name surname" divs.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// Original 9 awards → 9 new principles
const mapping = [
  { old: "Awwwards", year: "2020", newName: "Strategy-led Design", newYear: "01" },
  { old: "Awwwards", year: "2021", newName: "AI-assisted Workflow", newYear: "02" },
  { old: "CSS Winner", year: "2022", newName: "UI/UX Craft", newYear: "03" },
  { old: "Awwwards", year: "2022", newName: "Web Performance", newYear: "04" },
  { old: "Tech Behemoths", year: "2022", newName: "Motion Systems", newYear: "05" },
  { old: "Tech Behemoths", year: "2023", newName: "Brand Consistency", newYear: "06" },
  { old: "Tech Behemoths", year: "2024", newName: "Scalable Delivery", newYear: "07" },
  { old: "Awwwards", year: "2024", newName: "Client Collaboration", newYear: "08" },
  { old: "Tech Behemoths", year: "2025", newName: "Continuous Optimization", newYear: "09" },
];

// Also do plain-text replacements for any remaining award references
const plainReplacements = [
  ["Awwwards image", "Studio principle badge"],
  ["CSS Winner award image", "Studio principle badge"],
  ["CSS Winner Award image", "Studio principle badge"],
  ["CSS Winner image", "Studio principle badge"],
  ["Tech Behemoths image", "Studio principle badge"],
];

const dirs = [
  path.join(root, "content", "mirror-pages"),
  path.join(root, "public", "mirror-assets"),
];
const exts = new Set([".html", ".mjs", ".js", ".json"]);

function walk(dir) {
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      count += walk(fp);
      continue;
    }
    if (!exts.has(path.extname(fp))) continue;

    let text = fs.readFileSync(fp, "utf8");
    const before = text;

    // --- JS bundle prop replacements ---
    // Each award row in JS has: uwbvo2wQ5:`Awwwards`...MgQPVhhoq:`2020`
    // We replace them in order. Track which occurrence of each (old,year) pair
    // we've already replaced so we can match the right mapping entry.
    const seen = {};
    for (const m of mapping) {
      const key = `${m.old}|${m.year}`;
      seen[key] = seen[key] || 0;

      // Replace uwbvo2wQ5:`<old>` — find the n-th occurrence matching this key
      // Since same (old,year) can appear once, we just do split/join per unique pair
    }

    // Simpler approach: replace each unique (old,year) pair once
    const done = new Set();
    for (const m of mapping) {
      const key = `${m.old}|${m.year}`;
      if (done.has(key)) continue; // duplicate (old,year) won't exist in mapping
      done.add(key);

      // Replace name prop: uwbvo2wQ5:`Awwwards`
      // But only when followed (within ~200 chars) by MgQPVhhoq:`2020`
      // Since JS is minified single-line, use a careful regex
      const nameEsc = m.old.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const pattern = new RegExp(`(uwbvo2wQ5:\`)${nameEsc}(\`[^]*?MgQPVhhoq:\`)${m.year}(\`)`, "g");
      // Avoid catastrophic backtracking: use indexOf approach instead
    }

    // --- Direct string replacements approach (safer for large files) ---
    // Replace uwbvo2wQ5:`Awwwards` to uwbvo2wQ5:`Strategy-led Design` etc.
    // We need to match name+year together. Walk through file finding uwbvo2wQ5:` markers.

    let result = "";
    let ptr = 0;
    const NAME_PROP = "uwbvo2wQ5:`";
    const YEAR_PROP = "MgQPVhhoq:`";

    while (ptr < text.length) {
      const nameIdx = text.indexOf(NAME_PROP, ptr);
      if (nameIdx === -1) {
        result += text.slice(ptr);
        break;
      }

      // Copy everything before this marker
      result += text.slice(ptr, nameIdx);

      // Extract name value
      const nameStart = nameIdx + NAME_PROP.length;
      const nameEnd = text.indexOf("`", nameStart);
      if (nameEnd === -1) {
        result += text.slice(nameIdx);
        ptr = text.length;
        break;
      }
      const name = text.slice(nameStart, nameEnd);

      // Find corresponding year prop within next 500 chars
      const searchEnd = Math.min(nameEnd + 500, text.length);
      const yearIdx = text.indexOf(YEAR_PROP, nameEnd);
      if (yearIdx === -1 || yearIdx > searchEnd) {
        // No year prop nearby, keep original
        result += text.slice(nameIdx, nameEnd + 1);
        ptr = nameEnd + 1;
        continue;
      }

      const yearStart = yearIdx + YEAR_PROP.length;
      const yearEnd = text.indexOf("`", yearStart);
      if (yearEnd === -1) {
        result += text.slice(nameIdx);
        ptr = text.length;
        break;
      }
      const year = text.slice(yearStart, yearEnd);

      // Find matching mapping
      const match = mapping.find((m) => m.old === name && m.year === year);
      if (match) {
        // Replace name
        result += NAME_PROP + match.newName + "`";
        // Copy everything between name end and year start
        result += text.slice(nameEnd + 1, yearIdx);
        // Replace year
        result += YEAR_PROP + match.newYear + "`";
        ptr = yearEnd + 1;
      } else {
        // No mapping match, keep original
        result += text.slice(nameIdx, yearEnd + 1);
        ptr = yearEnd + 1;
      }
    }
    text = result;

    // Plain text replacements for alt texts etc.
    for (const [from, to] of plainReplacements) {
      text = text.split(from).join(to);
    }

    if (text !== before) {
      fs.writeFileSync(fp, text);
      console.log(path.relative(root, fp));
      count += 1;
    }
  }
  return count;
}

let total = 0;
for (const dir of dirs) {
  if (fs.existsSync(dir)) total += walk(dir);
}
console.log(`Updated ${total} files.`);
