import { NextResponse, type NextRequest } from "next/server";

// Reject malformed encoding before Next decodes route params.
export function proxy(request: NextRequest) {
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

export const config = {
  matcher: "/:path*",
};
