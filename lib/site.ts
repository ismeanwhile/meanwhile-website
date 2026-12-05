const url = URL.parse(process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://127.0.0.1:3000");

if (!url || !["http:", "https:"].includes(url.protocol) || url.username || url.password) {
  throw new Error("NEXT_PUBLIC_SITE_URL must be an absolute HTTP(S) URL without credentials.");
}

export const siteUrl = url.origin;
