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
];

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
  if (!fs.existsSync(file)) return 0;
  let text = fs.readFileSync(file, "utf8");
  const before = text;
  let index = 0;

  text = text.replace(
    /B2Ln6sOBb:\$\(\{pixelHeight:400,pixelWidth:400,src:`[^`]+`\},`[^`]+`\)/g,
    () => {
      const desc = descriptions[index % descriptions.length];
      index += 1;
      return `B2Ln6sOBb:$({pixelHeight:400,pixelWidth:400,src:\`${svgData(desc)}\`},\`${desc}\`)`;
    },
  );

  if (text !== before) {
    fs.writeFileSync(file, text);
    return index;
  }
  return 0;
}

let total = 0;
for (const file of targets) {
  const changed = patchFile(file);
  if (changed) {
    console.log(`${path.relative(root, file)} — ${changed} middle text badges`);
    total += changed;
  }
}
console.log(`Updated ${total} badges.`);
