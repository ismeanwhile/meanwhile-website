import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import {
  clientLogoMarkup,
  clientLogos,
  featuredClientLogos,
} from "../public/portfolio/clients.mjs";
import {
  contactEmail,
  navbarLocation,
  socialLinks,
  studioLocation,
  studioOffice,
} from "../public/site-contact.mjs";

const root = new URL("../", import.meta.url);
const read = (file) => readFile(new URL(file, root), "utf8");
const work = await read("content/mirror-pages/work/index.html");
const grid = new Set(
  Array.from(work.matchAll(/href="(?:\.\/|\/)work\/([\w-]+)"/g), ([, slug]) => slug),
);
const slugs = Object.keys(clientLogos);
assert.deepEqual(new Set(slugs), grid, "Client logos must match the work grid");

assert.equal(featuredClientLogos.length, 5);
assert.equal(new Set(featuredClientLogos).size, 5, "Homepage logos must be unique");
assert(featuredClientLogos.every((slug) => grid.has(slug)));
const home = await read("content/mirror-pages/index.html");
const introHtml = home.slice(
  home.indexOf('<div class="framer-1txrjgb-container">'),
  home.indexOf('<section class="framer-7ma1j6"'),
);
const plainText = (html) =>
  html
    .replace(/<[^>]*>/g, "")
    .replaceAll("&nbsp;", " ")
    .trim();
const intro = plainText(introHtml);
const introStart = "Meanwhile is a design and development studio based in Indonesia.";
const copies = Array.from(introHtml.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g), ([, html]) =>
  plainText(html),
).filter((copy) => copy.startsWith(introStart));
assert.equal(copies.length, 3, "Homepage must have 3 responsive intro variants");
const [introCopy] = copies;
assert(introCopy.split(/\s+/).length >= 52, "Homepage intro must match the original word count");
assert(
  copies.every((copy) => copy === introCopy),
  "All responsive variants must use the same intro",
);
assert.equal(intro.split("About Meanwhile").length - 1, 3);
assert.doesNotMatch(intro, /\b(?:India|the US|United States)\b|About US/);
const mainScript = home.match(/data-framer-bundle="main"[^>]*\bsrc="([^"]+)"/)?.[1];
const homePreload = home.match(/href="(\/mirror-assets\/[^\"]+\/kq5i3DX[^"?]+\.mjs\?[^\"]+)"/)?.[1];
assert(mainScript && homePreload, "Homepage runtime and preload must be present");
const mainRuntime = await read(`public${mainScript.split("?")[0]}`);
assert(mainRuntime.includes(`import(\`./${homePreload.split("/").at(-1)}\`)`));
const homeRuntime = await read(`public${homePreload.split("?")[0]}`);
assert(homeRuntime.includes(`text:\`${introCopy}\``), "Runtime intro must match the HTML");
assert(homeRuntime.includes("Gh9QOfeLM:`About Meanwhile`"));
assert.doesNotMatch(homeRuntime, /across (?:Indonesia|India) and the US|Gh9QOfeLM:`About US`/);

const carouselStart = home.indexOf('<div class="framer-18gt9zy-container');
const carousel = home.slice(
  carouselStart,
  home.indexOf('<div class="framer-o2muj8"', carouselStart),
);
const carouselCards = JSON.parse(
  homeRuntime.match(/^const creativeAiLabsCards=(\[.+\]);$/m)?.[1] ?? "[]",
);
assert.equal(carouselCards.length, 6);
assert.equal(new Set(carouselCards.map(({ video }) => video)).size, 6);
assert.equal(homeRuntime.split("items:creativeAiLabsCards").length - 1, 2);
const carouselModule = home.match(
  /href="(\/mirror-assets\/[^"]+\/Carousel_3D_1[^"?]+\.mjs\?[^"]+)"/,
)?.[1];
assert(carouselModule && homeRuntime.includes(`from"./${carouselModule.split("/").at(-1)}"`));
assert.deepEqual(
  Array.from(
    carousel.matchAll(
      /<figure\b[^>]*><video class="creative-ai-labs-video" src="([^"]+)" poster="([^"]+)" style="border-radius:\d+px" muted loop playsinline aria-label="([^"]+)"><\/video><\/figure>/g,
    ),
    ([, video, poster, altText]) => ({ mediaType: "video", video, poster, altText }),
  ),
  [...carouselCards, ...carouselCards, ...carouselCards],
  "All carousel breakpoints must match the runtime's six videos and posters",
);
assert.doesNotMatch(carousel, /<img\b|ai-image-to-video|ai-voice-cleanup|ai-workflow-automation/);
assert.doesNotMatch(home, /creative-ai-labs-motion|Pause motion/);
for (const { video, poster } of carouselCards) {
  assert.match(video, /^\/assets\/creative%20ai%20labs\/[a-z\d-]+-carousel\.mp4$/);
  assert.equal(poster, video.replace(/\.mp4$/, ".webp"));
  const clip = await readFile(new URL(`public${video}`, root));
  const still = await readFile(new URL(`public${poster}`, root));
  assert.equal(clip.toString("ascii", 4, 8), "ftyp", video);
  assert.equal(still.toString("ascii", 8, 12), "WEBP", poster);
}

for (const id of ["images", "images-1"]) {
  assert(
    home.includes(
      `<div id="${id}" class="portfolio-clients" data-framer-name="Client Logos" style="--client-count:5">${clientLogoMarkup}</div>`,
    ),
    `Homepage variant ${id} must match featured logos`,
  );
}
assert.equal(home.match(/src="\/portfolio\/logos\//g)?.length, 10);
assert.equal(clientLogoMarkup.match(/loading="eager"/g)?.length, 5);
assert.equal(home.split(`>${studioLocation}</h5>`).length - 1, 3);
assert.doesNotMatch(home, /Jakarta, Jakarta - India/);
assert.doesNotMatch(home, /play reel|data-framer-cursor="8zvybv"/i);
for (const id of ["ajhxcq", "16xxuiu"]) {
  assert(home.includes(`id="${id}" aria-hidden="true">`), `${id} must be a decorative background`);
}
const reelPreviews = [
  ...home.matchAll(
    /<video class="hero-reel-preview" (?:data-deferred-)?src="([^"]+\.mp4)" poster="([^"]+\.webp)"[^>]*\bmuted loop playsinline aria-hidden="true">/g,
  ),
];
assert.equal(reelPreviews.length, 2, "Desktop and mobile reel previews must render as video");
for (const [, src, poster] of reelPreviews) {
  assert.equal(src, "/video/BG-hero.mp4");
  assert.equal(poster, "/video/BG-hero.webp");
  for (const asset of [src, poster]) {
    assert((await readFile(new URL(`public${asset}`, root))).length > 0, asset);
  }
}

const logoDir = "public/portfolio/logos/";
assert.deepEqual(
  new Set(await readdir(new URL(logoDir, root))),
  new Set(slugs.map((slug) => `${slug}.svg`)),
);
for (const slug of slugs) {
  const svg = await read(`${logoDir}${slug}.svg`);
  assert.match(svg, /<svg\b[^>]*\bviewBox="/, slug);
  assert.match(svg, /<(?:path|circle|rect|polygon)\b/, slug);
  assert.doesNotMatch(
    svg,
    /<(?:image|text|script|foreignObject)\b|\bhref=["'](?:https?:|\/\/|data:)/i,
    slug,
  );
}
const about = await read("content/mirror-pages/about/index.html");
assert.doesNotMatch(about, /about apes/i);
assert.match(about, />about© <\/h1>/);
assert.match(about, />FAQ\.<\/h2>/);
const aboutClients = about
  .split('data-framer-name="clinets">')[1]
  .split('</section><section class="framer-')[0];
const aboutCards = Array.from(
  aboutClients.matchAll(/src="\/portfolio\/logos\/([\w-]+)\.svg" alt="([^"]+)"/g),
  ([, slug, alt]) => [slug, alt],
);
const expectedCards = slugs.map((slug) => [slug, clientLogos[slug].replaceAll("&", "&amp;")]);
assert.deepEqual(
  aboutCards,
  [...expectedCards, ...expectedCards],
  "About grid and ticker must list all portfolio clients",
);

const officeLabel = `${studioOffice.addressLocality}, ${studioOffice.addressCountry}`;
const contact = await read("content/mirror-pages/contact/index.html");
assert.equal(contact.split(`>${officeLabel}</p>`).length - 1, 2, "Contact office row");
const contactChunk = mainRuntime.match(/import\(`\.\/(-uRoRo[^`?]+\.mjs)(?:\?[^`]*)?`\)/)?.[1];
assert.ok(contactChunk, "Contact runtime chunk");
const contactRuntime = await read(
  `public${mainScript.slice(0, mainScript.lastIndexOf("/") + 1)}${contactChunk}`,
);
assert.ok(contactRuntime.includes(`Hg3q_ZzW_:\`${officeLabel}\``), "Hydrated office row");

const pages = new URL("content/mirror-pages/", root);
const snapshots = (await readdir(pages, { recursive: true, withFileTypes: true })).filter(
  (file) => file.isFile() && file.name === "index.html",
);
for (const file of snapshots) {
  const html = await readFile(`${file.parentPath}/${file.name}`, "utf8");
  const location = html.match(/data-framer-name="Location"[^>]*><(?:p|h3)\b[^>]*>([^<]+)</)?.[1];
  assert.equal(location, navbarLocation, file.parentPath);
  assert.doesNotMatch(html, /class="framer-1t26hkh-container"/, file.parentPath);
  const groups = [
    ...html.matchAll(/data-framer-name="Social Links">([\s\S]*?)<div class="framer-ga7m3i"/g),
  ];
  assert.equal(groups.length, 3, file.parentPath);
  for (const [, group] of groups) {
    const links = Array.from(
      group.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g),
      ([, href, body]) => {
        const label = Array.from(
          body.matchAll(/<span\b[^>]*>([^<>]*)<\/span>/g),
          ([, char]) => char,
        ).join("");
        return [label, href];
      },
    );
    assert.deepEqual(links, socialLinks, file.parentPath);
  }
  const schema = JSON.parse(
    html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([^<]*"sameAs"[^<]*)<\/script>/)[1],
  );
  assert.equal(schema.email, contactEmail, file.parentPath);
  assert.equal(schema.contactPoint.email, contactEmail, file.parentPath);
  for (const [, json] of html.matchAll(
    /<script[^>]*type="application\/ld\+json"[^>]*>([^<]*)<\/script>/g,
  )) {
    const entity = JSON.parse(json);
    if (!["Organization", "ProfessionalService"].includes(entity["@type"])) continue;
    assert.deepEqual(
      entity.address,
      { "@type": "PostalAddress", ...studioOffice },
      file.parentPath,
    );
  }
  assert.deepEqual(
    schema.sameAs,
    socialLinks.map(([, url]) => url),
    file.parentPath,
  );
  assert.doesNotMatch(html, /hello@meanwhile\.studio/, file.parentPath);
}

console.log(
  `Portfolio logos: ${featuredClientLogos.length} on Home, ${slugs.length} on About. Contact data: ${snapshots.length} pages checked.`,
);
