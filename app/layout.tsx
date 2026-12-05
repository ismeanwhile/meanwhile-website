import type { Metadata, Viewport } from "next";
import { localRuntimeShim } from "@/lib/local-runtime-shim";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const siteDescription =
  "Meanwhile is an Indonesian design and development studio for brand identities, websites, digital products, and AI automation.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Mirrored pages already carry a fully-branded title, so no template suffix.
  title: "Meanwhile | Design and Development Studio",
  description: siteDescription,
  // No `robots` here: pages are indexable by default, and declaring it would
  // duplicate the noindex tag Next injects into the 404 page.
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Meanwhile",
    title: "Meanwhile | Design and Development Studio",
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    site: "@mnwhile_",
    creator: "@mnwhile_",
  },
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
    <html lang="en" suppressHydrationWarning>
      <head suppressHydrationWarning>
        <script
          id="local-runtime-shim"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: localRuntimeShim }}
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
