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
    alternates: { canonical: page.route },
    openGraph: {
      title: page.title,
      description: page.description,
      url: page.route,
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

const mobileLinks = [
  ["/", "Home"],
  ["/work", "Work"],
  ["/about", "About"],
  ["/services", "Services"],
  ["/ai-labs", "AI Labs"],
  ["/blog", "Blog"],
  ["/contact", "Contact"],
];

export default async function Page({ params }: PageProps) {
  const page = getMirrorPage((await params).slug);

  if (!page) {
    notFound();
  }

  return (
    <>
      <a className="mirror-skip-link" href="#page-content">
        Skip to content
      </a>
      <details className="mirror-mobile-menu">
        <summary aria-label="Navigation menu" />
        <nav aria-label="Primary">
          {mobileLinks.map(([href, label]) => (
            <a key={href} href={href} aria-current={page.route === href ? "page" : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </details>
      <div
        data-next-mirror-route={page.route}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: page.html }}
      />
    </>
  );
}
