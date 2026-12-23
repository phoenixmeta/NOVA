import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set("x-nova-language", request.nextUrl.pathname.split("/")[1] === "en" ? "en" : "zh-Hans");
  headers.set("x-nova-pathname", request.nextUrl.pathname);
  return NextResponse.next({ request: { headers } });
}
export const config = { matcher: ["/zh/:path*", "/en/:path*"] };
