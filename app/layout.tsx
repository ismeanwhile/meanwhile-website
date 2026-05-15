import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { localRuntimeShim } from "@/lib/local-runtime-shim";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://127.0.0.1:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Meanwhile",
    template: "%s",
  },
  description: "Meanwhile mirror migrated to Next.js, React, and Tailwind CSS.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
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
      <head>
        <Script
          id="local-runtime-shim"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: localRuntimeShim }}
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
