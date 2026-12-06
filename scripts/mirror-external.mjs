#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "..");
const targetRoot = path.join(repoRoot, "public", "mirror-assets");

const REQUEST_HEADERS = {
  "user-agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
  accept: "*/*",
  "accept-language": "en-US,en;q=0.9",
};

// Phosphor icon stubs the bundle imports dynamically, keyed by icon name.
// Each stub re-exports from framerusercontent.com/modules; mirror those too.
const PHOSPHOR_ICONS = [
  "ArrowRight",
  "ArrowUpRight",
  "House",
  "Minus",
  "Play",
  "Plus",
  "Timer",
  "TwitterLogo",
];

const PHOSPHOR_MODULES = [
  "https://framerusercontent.com/modules/K3PeUzM4qhL5IiaYcDem/hZzGgUtf1YrXicbBr18G/ArrowRight.js",
  "https://framerusercontent.com/modules/UNPG3iwXt5YFeGPtdi5q/lKaDyVE0x2GxE7FzUOn3/Plus.js",
  "https://framerusercontent.com/modules/Qz0cG2CYESq8bD1lRMUg/CwE7FW82iVtnfww1uJUE/Timer.js",
];

const TARGETS = [
  "https://cdnjs.cloudflare.com/ajax/libs/color-thief/2.3.2/color-thief.umd.js",
  ...PHOSPHOR_ICONS.map((icon) => `https://framer.com/m/phosphor-icons/${icon}.js@0.0.57`),
  ...PHOSPHOR_MODULES,
  "https://framerusercontent.com/cms/JqFk5a0UNwcOSf5naKjb/lmZLt171xc4RjLgRbS5W/qOQe0xwFx-indexes-default-0.framercms",
  "https://framerusercontent.com/cms/JqFk5a0UNwcOSf5naKjb/lmZLt171xc4RjLgRbS5W/qOQe0xwFx-chunk-default-0.framercms",
];

function localPathFor(url) {
  const u = new URL(url);
  const safePath = u.pathname.replace(/^\/+/, "");
  return path.join(targetRoot, u.host, safePath);
}

async function ensureFile(url) {
  const dest = localPathFor(url);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 0) {
    return { url, dest, status: "skip" };
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const res = await fetch(url, { headers: REQUEST_HEADERS, redirect: "follow" });
  if (!res.ok) {
    throw new Error(`Failed ${res.status} for ${url}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
  return { url, dest, status: `ok (${buf.length}B)` };
}

const results = [];
for (const url of TARGETS) {
  try {
    const r = await ensureFile(url);
    results.push(r);
    console.log(`[ok]   ${r.status.padEnd(14)}  ${url}`);
  } catch (err) {
    console.error(`[fail] ${err.message}  ${url}`);
    results.push({ url, error: err.message });
    process.exitCode = 1;
  }
}
console.log(`\nDone. ${results.filter((r) => !r.error).length}/${TARGETS.length} mirrored.`);
