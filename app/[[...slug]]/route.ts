import fs from "node:fs";
import path from "node:path";
import { renderDocument } from "@/lib/document";
import { localRuntimeShim } from "@/lib/local-runtime-shim";
import { getMirrorPage, listMirrorStaticParams, type MirrorRouteParams } from "@/lib/mirror";
import { siteUrl } from "@/lib/site";

// Every page is a complete static document. It is assembled once at build time and served as a
// static file: nothing runs per request on the server, and no framework JavaScript loads in the
// browser. Unknown paths never reach this handler and fall through to the 404 page.
export const dynamic = "force-static";
export const dynamicParams = false;

// The stylesheet is inlined into each document, so no render-blocking request or hashed filename.
const css = fs.readFileSync(path.join(process.cwd(), "app", "globals.css"), "utf8");

export function generateStaticParams() {
  return listMirrorStaticParams();
}

export async function GET(_request: Request, { params }: { params: Promise<MirrorRouteParams> }) {
  const page = getMirrorPage((await params).slug);
  if (!page) return new Response("Not Found", { status: 404 });

  return new Response(renderDocument(page, { css, shim: localRuntimeShim, siteUrl }), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
