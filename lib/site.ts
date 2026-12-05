// Canonical public origin. It is baked into metadata, robots.txt and the sitemap at build time,
// so the production origin is the default: a build can never publish loopback URLs by accident.
const url = URL.parse(process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://meanwhile.biz.id");

if (!url || !["http:", "https:"].includes(url.protocol) || url.username || url.password) {
  throw new Error("NEXT_PUBLIC_SITE_URL must be an absolute HTTP(S) URL without credentials.");
}

export const siteUrl = url.origin;
