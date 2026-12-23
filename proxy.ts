import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Auth routes that logged-in users should NOT be able to access
const AUTH_ROUTES = ["/login", "/register"];

export function proxy(request: NextRequest) {
  // Read client-managed auth cookie (always synced with AuthContext)
  const rawToken = request.cookies.get("client_token")?.value;
  const token =
    rawToken && rawToken !== "undefined" && rawToken !== "null"
      ? rawToken
      : null;

  const { pathname } = request.nextUrl;

  const isAuthPage = AUTH_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  // 1. Redirect authenticated users away from /login and /register to /dashboard
  if (token && isAuthPage) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // 2. Redirect unauthenticated visitors trying to access /dashboard/* to /login
  if (!token && pathname.startsWith("/dashboard")) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/register", "/dashboard", "/dashboard/:path*"],
};
