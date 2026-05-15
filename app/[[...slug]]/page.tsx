import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMirrorPage, listMirrorStaticParams, type MirrorRouteParams } from "@/lib/mirror";

export const dynamicParams = false;

type PageProps = {
  params: Promise<MirrorRouteParams>;
};

export function generateStaticParams() {
  return listMirrorStaticParams();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const page = getMirrorPage((await params).slug);

  if (!page) {
    return {};
  }

  return {
    title: page.title,
    description: page.description,
    openGraph: {
      title: page.title,
      description: page.description,
      images: page.ogImage ? [page.ogImage] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: page.ogImage ? [page.ogImage] : undefined,
    },
  };
}

export default async function Page({ params }: PageProps) {
  const page = getMirrorPage((await params).slug);

  if (!page) {
    notFound();
  }

  return (
    <div
      data-next-mirror-route={page.route}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: page.html }}
    />
  );
}
