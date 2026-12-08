import { NextResponse } from "next/server";

// Portal areas require a session cookie. This is a coarse gate: the API still
// enforces authentication and roles on every request, but redirecting early
// avoids rendering an empty shell before the 401 arrives.
const PROTECTED_PREFIXES = ["/admin", "/student", "/teacher"];

export function middleware(request) {
  const { pathname } = request.nextUrl;

  const isProtected = PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
  if (!isProtected) {
    return NextResponse.next();
  }

  if (!request.cookies.get("session_token")) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/auth/login";
    loginUrl.search = "";
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/student/:path*", "/teacher/:path*"],
};
