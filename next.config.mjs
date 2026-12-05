import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob: https://framer.com https://framerusercontent.com https://cdnjs.cloudflare.com",
      "style-src 'self' 'unsafe-inline'",
      "font-src 'self' data:",
      "img-src 'self' data: blob: https://framerusercontent.com",
      "media-src 'self' blob:",
      "connect-src 'self' https://framerusercontent.com https://framer.com",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "worker-src 'self' blob:",
    ].join("; "),
  },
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
    ];
  },
  async redirects() {
    return [
      { source: "/work/dream-wedding", destination: "/work/pawws", permanent: true },
      { source: "/work/theishu", destination: "/work/smart-farm-intelligence", permanent: true },
    ];
  },
  // The mirrored Framer bundles post contact-form submissions to this path.
  // Proxy it server-side so the form keeps working with `connect-src 'self'`.
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/_blocked/api.framer.com/forms/v1/forms/:id/submit",
          destination: "https://api.framer.com/forms/v1/forms/:id/submit",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
