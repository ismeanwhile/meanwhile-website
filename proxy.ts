import { NextResponse, type NextRequest } from "next/server";

// The mirrored Framer forms post to /_blocked/api.framer.com/… so the browser only ever talks to
// this origin. Only the two forms the site ships are relayed, and only as POST.
const FORM_RELAY = /^\/_blocked\/api\.framer\.com\/forms\/v1\/forms\/([0-9a-f-]{36})\/submit\/?$/;
const FORM_UPSTREAM = "https://api.framer.com/forms/v1/forms/";
const FORM_IDS = new Set([
  "2d8b3385-ef37-4cf4-ad75-9aaa74c1a41b", // contact page
  "9b8d2ade-4d1b-4c9f-abd7-a404583eb3c9", // footer form on every page
]);
const MAX_FORM_BYTES = 1024 * 1024;
// Only headers the shipped multipart form submission uses.
const FORM_HEADERS = [
  "content-type",
  "origin",
  "referer",
  "framer-site-id",
  "framer-pow",
  "framer-form-fields",
  "framer-captcha-response",
];

export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/_blocked/")) {
    return relayFormSubmission(request);
  }

  try {
    // No mirrored path contains a literal percent sign. Next may decode again.
    if (decodeURIComponent(request.nextUrl.pathname).includes("%")) {
      return new NextResponse("Not Found", { status: 404 });
    }
  } catch {
    return new NextResponse("Bad Request", { status: 400 });
  }

  return NextResponse.next();
}

async function relayFormSubmission(request: NextRequest) {
  const id = FORM_RELAY.exec(request.nextUrl.pathname)?.[1];
  if (!id || !FORM_IDS.has(id)) {
    return new NextResponse("Not Found", { status: 404 });
  }
  if (request.method !== "POST") {
    return new NextResponse("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
  }
  if (Number(request.headers.get("content-length") ?? 0) > MAX_FORM_BYTES) {
    return new NextResponse("Payload Too Large", { status: 413 });
  }

  const headers = new Headers();
  for (const name of FORM_HEADERS) {
    const value = request.headers.get(name);
    if (value !== null) headers.set(name, value);
  }
  if (!/^multipart\/form-data\s*;/i.test(headers.get("content-type") ?? "")) {
    return new NextResponse("Unsupported Media Type", { status: 415 });
  }

  const reader = request.body?.getReader();
  if (!reader) return new NextResponse("Bad Request", { status: 400 });
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > MAX_FORM_BYTES) {
        void reader.cancel().catch(() => {});
        return new NextResponse("Payload Too Large", { status: 413 });
      }
      chunks.push(value);
    }
  } catch {
    return new NextResponse("Bad Request", { status: 400 });
  } finally {
    reader.releaseLock();
  }

  try {
    const upstream = await fetch(`${FORM_UPSTREAM}${id}/submit`, {
      method: "POST",
      headers,
      body: Buffer.concat(chunks, length),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(15_000),
    });
    const type = upstream.headers.get("content-type") ?? "";
    const responseHeaders = { "cache-control": "no-store" };
    if (/^application\/json(?:\s*;|$)/i.test(type)) {
      return new NextResponse(upstream.body, {
        status: upstream.status,
        headers: { ...responseHeaders, "content-type": "application/json" },
      });
    }
    await upstream.body?.cancel();
    return new NextResponse(null, { status: upstream.status, headers: responseHeaders });
  } catch {
    return new NextResponse("Bad Gateway", { status: 502 });
  }
}

export const config = {
  matcher: "/:path*",
};
