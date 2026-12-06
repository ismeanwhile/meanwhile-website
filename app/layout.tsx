import type { Metadata, Viewport } from "next";
import { siteUrl } from "@/lib/site";
import "./globals.css";

// Mirrored pages are assembled by app/[[...slug]]/route.ts and never pass through this layout.
// It only wraps the pages Next.js renders itself: the 404 page and the error boundaries.
const siteDescription =
  "Meanwhile is an Indonesian design and development studio for brand identities, websites, digital products, and AI automation.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Page not found | Meanwhile",
  description: siteDescription,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d0d0d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
