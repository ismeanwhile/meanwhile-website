import type { MetadataRoute } from "next";
import { listMirrorStaticParams } from "@/lib/mirror";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return listMirrorStaticParams().map(({ slug }) => {
    const path = !slug || slug.length === 0 ? "" : `/${slug.join("/")}`;
    const isHome = path === "";
    return {
      url: `${siteUrl}${path}`,
      changeFrequency: "weekly" as const,
      priority: isHome ? 1.0 : 0.8,
    };
  });
}
