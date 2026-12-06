import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

// Every asset the site needs is mirrored under /public, so nothing may load from a third party.
// Framer's runtime still requires 'unsafe-inline' and 'unsafe-eval' for scripts.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob:",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: blob:",
  "media-src 'self' blob:",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "worker-src 'self' blob:",
].join("; ");

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
];

const nextConfig = {
  poweredByHeader: false,
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  turbopack: {
    root: projectRoot,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // Mirrored Framer modules are named like "Plus.js@0.0.57", which Next
        // serves as application/octet-stream and browsers refuse to import.
        // Only these two prefixes hold JavaScript; media lives elsewhere.
        source: "/mirror-assets/:prefix(framer.com|framerusercontent.com/modules)/:path*",
        headers: [{ key: "Content-Type", value: "application/javascript; charset=utf-8" }],
      },
      {
        // Media paths are fingerprinted; the locally edited modules and CMS are not.
        source: "/mirror-assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/mirror-assets/framerusercontent.com/:kind(sites|cms)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }],
      },
      {
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // App-owned media keeps its file name when it is replaced, so it is cached for a day
        // rather than forever: new artwork reaches returning visitors within 24 hours.
        source: "/:folder(video|portfolio|assets|logo)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400" }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/work/dream-wedding", destination: "/work/pawws", permanent: true },
      { source: "/work/theishu", destination: "/work/smart-farm-intelligence", permanent: true },
    ];
  },
};

export default nextConfig;
