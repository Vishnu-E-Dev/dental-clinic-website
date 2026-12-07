import { NextResponse, type NextRequest } from "next/server";
import {
  ADMIN_REFRESH_COOKIE,
  AUTH_CLIENT_HEADER,
  AUTH_CLIENT_VALUE,
} from "@/lib/auth/constants";
import { getPostLoginRedirectFromNext } from "@/lib/auth/redirect-server";

const PUBLIC_ADMIN_LOGIN = "/admin/login";
const PROTECTED_ADMIN_PREFIX = "/admin";

function hasRefreshCookie(request: NextRequest) {
  return Boolean(request.cookies.get(ADMIN_REFRESH_COOKIE)?.value);
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/auth")) {
  if (request.headers.get(AUTH_CLIENT_HEADER) !== AUTH_CLIENT_VALUE) {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/admin")) {
    const bearer = request.headers.get("authorization");
    if (!bearer && !hasRefreshCookie(request)) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }
    return NextResponse.next();
  }

  const isAdminArea = pathname.startsWith(PROTECTED_ADMIN_PREFIX);
  const isLogin = pathname === PUBLIC_ADMIN_LOGIN;

  if (!isAdminArea) {
    return NextResponse.next();
  }

  if (isLogin && hasRefreshCookie(request)) {
    const next = request.nextUrl.searchParams.get("next");
    const dest = getPostLoginRedirectFromNext(next);
    return NextResponse.redirect(new URL(dest, request.url));
  }

  if (!isLogin && !hasRefreshCookie(request)) {
    const loginUrl = new URL(PUBLIC_ADMIN_LOGIN, request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/auth/:path*", "/api/admin/:path*"],
};