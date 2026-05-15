#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const skipDirs = new Set(["node_modules", ".next", ".playwright-mcp", ".git"]);
const exts = new Set([
  ".html",
  ".json",
  ".ts",
  ".tsx",
  ".js",
  ".mjs",
  ".md",
  ".css",
  ".txt",
  ".example",
]);

const replacements = [
  [/meanwhile/g, "meanwhile"],
  [/Meanwhile/g, "Meanwhile"],
  [/Meanwhile/g, "Meanwhile"],
  [/meanwhile/g, "meanwhile"],
  [/Meanwhile/g, "Meanwhile"],
];

function shouldEdit(file) {
  if (file.endsWith(".env.example")) return true;
  return exts.has(path.extname(file));
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!skipDirs.has(entry.name)) walk(path.join(dir, entry.name));
      continue;
    }
    const file = path.join(dir, entry.name);
    if (!shouldEdit(file)) continue;

    let text = fs.readFileSync(file, "utf8");
    const before = text;
    for (const [from, to] of replacements) text = text.replace(from, to);
    if (text !== before) {
      fs.writeFileSync(file, text);
      console.log(path.relative(root, file));
    }
  }
}

walk(root);
