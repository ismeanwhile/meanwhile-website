#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const targets = [
  { dir: path.join(root, "content", "mirror-pages"), exts: [".html"] },
  { dir: path.join(root, "public", "mirror-assets"), exts: [".mjs", ".js", ".html", ".json"] },
];

const replacements = [
  ["Creative Apes Design", "Meanwhile Studio"],
  ["Creative Apes", "Meanwhile"],
  ["Loud Mob Media LLP", "Meanwhile Studio"],
  ["Loud Mob Media", "Meanwhile Studio"],
  ["connect@meanwhile.design", "hello@meanwhile.studio"],
  ["www.meanwhile.design", "meanwhile.studio"],
  ["meanwhile.design", "meanwhile.studio"],
  ["https://meanwhile.design", "https://meanwhile.studio"],
  ["Pintrest", "Pinterest"],
  ["Pune, Bangalore - India", "Jakarta - Indonesia"],
  ["Pune, Bangalore. India", "Jakarta, Indonesia"],
  ["Pune, Bangalore, India", "Jakarta, Indonesia"],
  ["Bangalore, India", "Indonesia"],
  ["Bengaluru, India", "Indonesia"],
  ["New Delhi, India", "Indonesia"],
  ["India & US", "Indonesia and global markets"],
  ["India and US", "Indonesia and global markets"],
  ["based in India", "based in Indonesia"],
  ["Based in India", "Based in Indonesia"],
  ["in India", "in Indonesia"],
  ["across India", "across Indonesia"],
  ["India-based", "Indonesia-based"],
  [
    "AI-first design and development studio in India",
    "AI-first design and development studio in Indonesia",
  ],
  [
    "AI-first design and development studio based in India",
    "AI-first design and development studio based in Indonesia",
  ],
  ['"addressLocality": "Bangalore"', '"addressLocality": "Jakarta"'],
  ['"addressRegion": "Karnataka"', '"addressRegion": "DKI Jakarta"'],
  ['"addressCountry": "India"', '"addressCountry": "Indonesia"'],
  ["Office: Tokyo, Japan.", "Office: Jakarta, Indonesia."],
  ["Office: Tokyo, Japan", "Office: Jakarta, Indonesia"],
  ["Tokyo, Japan", "Jakarta, Indonesia"],
  [", India", ", Indonesia"],
  [", India.", ", Indonesia."],
  ["India.", "Indonesia."],
  ["India,", "Indonesia,"],
  [", Bangalore", ", Jakarta"],
  [", Bengaluru", ", Jakarta"],
  [", New Delhi", ", Jakarta"],
  ["Bangalore", "Jakarta"],
  ["Bengaluru", "Jakarta"],
  ["New Delhi", "Jakarta"],
  ["· Web Development · India</p>", "· Web Development · Indonesia</p>"],
  ['"India",', '"Indonesia",'],
  ['{ "@type": "Country", "name": "India" }', '{ "@type": "Country", "name": "Indonesia" }'],
  ["instagram.com/Meanwhile.Design", "instagram.com/meanwhile.studio"],
  ["www.instagram.com/Meanwhile.Design", "www.instagram.com/meanwhile.studio"],
  ["Pune", "Jakarta"],
  ['alt="Awwwards image"', 'alt="Studio principle badge"'],
  ['alt="CSS Winner image"', 'alt="Studio principle badge"'],
  ['alt="CSS Winner Award image"', 'alt="Studio principle badge"'],
  ['alt="Tech Behemoths image"', 'alt="Studio principle badge"'],
];

function walk(dir, exts) {
  let changed = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      changed += walk(file, exts);
      continue;
    }
    if (!exts.some((ext) => file.endsWith(ext))) continue;

    let text = fs.readFileSync(file, "utf8");
    const before = text;
    for (const [from, to] of replacements) {
      text = text.split(from).join(to);
    }
    if (text !== before) {
      fs.writeFileSync(file, text);
      console.log(path.relative(root, file));
      changed += 1;
    }
  }
  return changed;
}

let total = 0;
for (const target of targets) {
  if (fs.existsSync(target.dir)) {
    total += walk(target.dir, target.exts);
  }
}
console.log(`Updated ${total} files.`);
