import type { Metadata, Viewport } from "next";
import { localRuntimeShim } from "@/lib/local-runtime-shim";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://127.0.0.1:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Meanwhile — Digital Innovation Partner",
    template: "%s | Meanwhile",
  },
  description:
    "Meanwhile is a digital innovation partner helping businesses design, build, automate, and optimize premium digital experiences, products, systems, and creative content.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Meanwhile",
    title: "Meanwhile — Digital Innovation Partner",
    description:
      "Meanwhile is a digital innovation partner helping businesses design, build, automate, and optimize premium digital experiences, products, systems, and creative content.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@meanwhile",
    creator: "@meanwhile",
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
