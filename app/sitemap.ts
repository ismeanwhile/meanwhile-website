import type { MetadataRoute } from "next";
import { listMirrorStaticParams } from "@/lib/mirror";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://127.0.0.1:3000";
  const lastModified = new Date();

  return listMirrorStaticParams().map(({ slug }) => {
    const path = !slug || slug.length === 0 ? "" : `/${slug.join("/")}`;
    const isHome = path === "";
    return {
      url: `${siteUrl}${path}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: isHome ? 1.0 : 0.8,
    };
  });
}
