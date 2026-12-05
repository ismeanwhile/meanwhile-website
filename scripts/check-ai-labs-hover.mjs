import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (file) => readFile(new URL(`../${file}`, import.meta.url), "utf8");
const html = await read("content/mirror-pages/ai-labs/index.html");
const mainPath = html.match(/data-framer-bundle="main"[^>]*\bsrc="([^"]+)"/)?.[1];
const routePath = html.match(
  /href="(\/mirror-assets\/[^"\n]+\/gMoEdyW[^"\n]+\.mjs\?[^"\n]+)"/,
)?.[1];
assert(mainPath && routePath, "AI Labs must reference both versioned modules");
const main = await read(`public${mainPath.split("?")[0]}`);
assert(main.includes(`import(\`./${routePath.split("/").at(-1)}\`)`), "Preload must match import");
const route = await read(`public${routePath.split("?")[0]}`);
assert.match(
  route,
  /"aria-hidden":!0,children:l\(t,\{key:/,
  "Ticker copies must allow pointer hover",
);

for (const [label, file, frame] of [
  ["UI/UX", "ui-ux", "1h1o4x3"],
  ["Motion", "motion", "hp1cqe"],
  ["Visual", "visual", "fu48ev"],
  ["Sound", "sound", "8d9dxm"],
]) {
  const src = `/assets/${file}-crop.png`;
  const image = await readFile(new URL(`../public${src}`, import.meta.url));
  const original = await readFile(new URL(`../public/assets/${file}.png`, import.meta.url));
  const width = image.readUInt32BE(16);
  const height = image.readUInt32BE(20);
  assert(width < original.readUInt32BE(16) && height < original.readUInt32BE(20), label);
  const frames = [
    ...html.matchAll(
      new RegExp(`(<div class="framer-${frame}"[^>]*>)[\\s\\S]*?(<img\\b[^>]*>)`, "g"),
    ),
  ];
  assert.equal(frames.length, 2, `${label}: HTML variants`);
  assert.match(route, new RegExp(`className:\x60framer-${frame}\x60,[^{}]+onTap:P,tabIndex:-1,`));
  for (const [, wrapper, tag] of frames) {
    assert.match(wrapper, /\btabindex="-1"/, `${label}: preview must not be a Tab stop`);
    assert(tag.includes(`width="${width}" height="${height}"`), label);
    assert(tag.includes(`src="${src}"`), label);
    assert.doesNotMatch(tag, /\bsrcset=/);
  }
  const prop = `tk2y4tls5:\`${label}\`,U2e7Gf6zT:$({pixelHeight:${height},pixelWidth:${width},src:\`${src}\`}`;
  assert.equal(route.split(prop).length - 1, 2, `${label}: runtime variants`);
}

console.log("AI Labs hover: 4 local images match both HTML and runtime variants.");
