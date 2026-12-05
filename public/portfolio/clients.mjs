export const clientLogos = {
  "up-and-release": "Up&Release",
  "veo-pos": "Veo POS",
  "aruna-travel": "Aruna Travel",
  pawws: "PAWWS",
  "kala-the-brand": "KALA",
  launchy: "Launchy",
  "smart-farm-intelligence": "Smart Farm Intelligence",
  "kalcer-padel": "Kalcer Padel",
  thawaf: "Thawaf",
  olwire: "Olwire",
  rvisualautomation: "rVisualautomation",
};

export const aboutClientSlugs = Object.keys(clientLogos);

export const featuredClientLogos = [
  "smart-farm-intelligence",
  "veo-pos",
  "kala-the-brand",
  "up-and-release",
  "pawws",
];

const escapeAttr = (text) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;");

export const clientLogoMarkup = `<div><ul role="list" aria-label="Portfolio brands">${featuredClientLogos
  .map(
    (slug, index) =>
      `<li style="--client-index:${index}"><img src="/portfolio/logos/${slug}.svg" alt="${escapeAttr(clientLogos[slug])}" loading="eager" decoding="async"></li>`,
  )
  .join("")}</ul></div>`;
