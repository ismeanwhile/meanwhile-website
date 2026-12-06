import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { localRuntimeShim } from "../lib/local-runtime-shim.ts";
import { getMirrorPage, listMirrorStaticParams } from "../lib/mirror.ts";

assert.doesNotThrow(() => new Function(localRuntimeShim));
assert.equal(getMirrorPage(["abo%75t"]), null, "Next route params must not be decoded twice");
const logoPath = /<path\b[^>]*\sd="([^"]+)"/;
const whiteLogo = readFileSync(
  new URL("../public/logo/logo%20icon%20%2Bputih.svg", import.meta.url),
  "utf8",
);
const icon = readFileSync(new URL("../app/icon.svg", import.meta.url), "utf8");
assert.ok(whiteLogo.match(logoPath)?.[1], "Source logo path exists");
assert.equal(icon.match(logoPath)?.[1], whiteLogo.match(logoPath)?.[1], "Favicon logo shape");
assert.doesNotMatch(icon, /<circle\b/, "Favicon must not add a dot");
const routes = listMirrorStaticParams();
assert.ok(
  routes.some(({ slug }) => slug.length === 0),
  "Home is a static route",
);

for (const { slug } of routes) {
  const page = getMirrorPage(slug);
  assert.ok(page?.title && page?.description, `${slug.join("/")}: missing metadata`);
  const { route, html } = page;
  const ogImage = page.ogImage ?? "/og/meanwhile.jpg";
  assert.ok(ogImage.startsWith("/") && !ogImage.startsWith("//"), `${route}: local OG image`);
  assert.ok(
    existsSync(new URL(`../public${ogImage}`, import.meta.url)),
    `${route}: missing ${ogImage}`,
  );
  assert.match(html, /id="page-content" tabindex="-1"/, route);
  assert.ok(
    [...html.matchAll(/<nav\b[^>]*>[\s\S]*?<\/nav>/g)].some(([nav]) =>
      />AI-First Creative Solutions<\/(?:p|h3)>/.test(nav),
    ),
    `${route}: missing navbar tagline`,
  );
  const footers = [...html.matchAll(/<footer\b[^>]*>[\s\S]*?<\/footer>/g)];
  assert.equal(footers.length, 3, `${route}: footer variants`);
  for (const [footer] of footers) {
    const links = [
      ...footer.matchAll(/<a\b[^>]*\bdata-framer-name="(?:services|ai labs)"[^>]*>/g),
    ].map(([tag]) => [
      tag.match(/\shref="([^"]+)"/)?.[1],
      tag.match(/\saria-label="([^"]+)"/)?.[1],
    ]);
    assert.deepEqual(
      links,
      [
        ["/services", "Services"],
        ["/ai-labs", "AI Labs"],
      ],
      `${route}: footer navigation`,
    );
  }
  // Framer snapshots may hold the same page title in multiple breakpoint variants.
  const titles = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map(([, text]) =>
    text.replace(/<[^>]*>/g, "").trim(),
  );
  assert.equal(new Set(titles).size, 1, `${route}: expected one distinct page heading`);
  assert.ok(titles[0], `${route}: empty page heading`);
  assert.doesNotMatch(html, /<link\b[^>]*rel=["'](?:icon|apple-touch-icon)["']/i, route);
  assert.doesNotMatch(html, /\shref=["'](?:\.\.\/|\.\/|\/)#top["']/, route);
  assert.doesNotMatch(html, /<img\b[^>]*\ssrc=["'][^"']+\.mp4["']/, route);
  assert.doesNotMatch(html, /\/portfolio\/(?:aruna-travel|olwire)-g4\.jpg/, route);
  assert.doesNotMatch(html, /<figure class="framer-text framer-table-wrapper">/, route);
  if (route.startsWith("/work/")) {
    assert.match(html, /class="framer-14z51j"[^>]*><p[^>]*>[^<]+<\/p>/, route);
  }
  if (route === "/" || route === "/services") {
    assert.match(html, /<a aria-label="View all projects"[^>]*class="framer-gZ0X5\b/, route);
  }
  if (route === "/") {
    assert.equal(
      [
        ...html.matchAll(
          /data-framer-name="Question"[^>]*role="button" tabindex="0" aria-label="[^"<>]+" aria-expanded="false"/g,
        ),
      ].length,
      18,
      "Each FAQ question is its own focusable control before Framer mounts",
    );
    const firstPhrases = [
      ...html.matchAll(/<h2 class="mirror-hero-cycle-first"[^>]*>([^<]+)<\/h2>/g),
    ];
    assert.deepEqual(
      firstPhrases.map(([, text]) => text),
      ["AI DESIGN.", "UI/UX.", "UI/UX."],
    );
    const preload = html.match(
      /href="(\/mirror-assets\/[^"\n]+\/kq5i3DX[^"\n]+\.mjs\?[^"\n]+)"/,
    )?.[1];
    const main = html.match(/data-framer-bundle="main"[^>]*\bsrc="([^"?]+)\?/)?.[1];
    assert.ok(preload && main, "Home must reference both versioned modules");
    const readModule = (url) => readFileSync(new URL(`../public${url}`, import.meta.url), "utf8");
    assert.ok(readModule(main).includes(`import(\`./${preload.split("/").at(-1)}\`)`));
    const home = readModule(preload.split("?")[0]);
    const appearance = html.match(/id="__framer__appearAnimationsContent"[^>]*>([^<]+)<\/script>/);
    assert.ok(appearance, "Home must include the first-paint animation timeline");
    const effects = JSON.parse(appearance[1]);
    for (const [title, wordmark, words] of [
      ["2xxdw2", "1nbr0fn", "gr659c"],
      ["1hz1cxc", "1x9xeoh", "hp7vem"],
    ]) {
      const start = effects[title].default;
      const move = effects[wordmark].default;
      const travel = move.animate.transition;
      const reveal = effects[words].default.animate.transition;
      assert.ok(start.initial.y < 0 && start.animate.transition.duration >= 1);
      assert.ok(move.initial.y < 0 && move.initial.scale < 1);
      assert.equal(move.animate.y, 0);
      assert.equal(move.animate.scale, 1);
      assert.ok(travel.delay - start.animate.transition.duration >= 0.4, "Readable opening hold");
      assert.ok(travel.duration >= 1, "Wordmark must not snap into place");
      assert.ok(reveal.delay > travel.delay && reveal.delay < travel.delay + travel.duration);
      assert.ok(reveal.delay <= 2.2, "Hero copy must not wait for the full opening");
      assert.ok(home.includes(`damping:60,delay:${reveal.delay},mass:1,stiffness:300`));
    }
    assert.equal(home.split("d(It,{").length - 1, 2, "Both hero variants must use Staggered Cycle");
    for (const first of ["AI DESIGN.", "UI/UX."]) {
      assert.ok(home.includes(`text:\`${first}, STRATEGY., MOTION., BRANDING.\``));
    }
  }
  if (route === "/ai-labs") {
    assert.match(html, /tabindex="0" role="region" aria-label="AI Labs image gallery"/);
    assert.match(html, /<p[^>]*>AI Labs is where Meanwhile tests tools and techniques[^<]*<\/p>/);
  }
  if (route === "/contact") {
    assert.match(html, /<button type="submit" aria-label="Submit inquiry"/);
    assert.match(html, /<select name="purpose" required[^>]*><option value="" selected>/);
    assert.match(html, /<p class="mirror-contact-status" role="status"><\/p>/);
  }
  for (const [tag] of html.matchAll(
    /<video\b[^>]*class="(?:hero-reel-preview|creative-ai-labs-video)"[^>]*>/g,
  )) {
    assert.match(tag, /\spreload="none"/, route);
    assert.doesNotMatch(tag, /\ssrc=|\sautoplay(?=[\s>])/, route);
    for (const [, url] of tag.matchAll(/\s(?:poster|data-deferred-src)="([^"]+)"/g)) {
      assert.ok(existsSync(new URL(`../public${url}`, import.meta.url)), url);
    }
  }
}

console.log(
  `Mirror rendering: ${routes.length} static routes pass metadata, link, and media checks.`,
);
