import { cookies } from "next/headers";
import {
  ADMIN_CSRF_COOKIE,
  ADMIN_REFRESH_COOKIE,
  ADMIN_CSRF_HEADER,
} from "@/lib/auth/constants";

const secure = process.env.NODE_ENV === "production";

export function refreshCookieOptions(maxAgeSeconds: number) {
  return {
    httpOnly: true,
    secure,
    sameSite: "lax" as const,
    path: "/",
    maxAge: maxAgeSeconds,
  };
}

export function csrfCookieOptions(maxAgeSeconds: number) {
  return {
    httpOnly: false,
    secure,
    sameSite: "lax" as const,
    path: "/",
    maxAge: maxAgeSeconds,
  };
}

export async function setAuthCookies(refreshToken: string, refreshExpiresAt: Date) {
  const jar = await cookies();
  const maxAge = Math.max(
    60,
    Math.floor((refreshExpiresAt.getTime() - Date.now()) / 1000),
  );
  const csrf = crypto.randomUUID();

  jar.set(ADMIN_REFRESH_COOKIE, refreshToken, refreshCookieOptions(maxAge));
  jar.set(ADMIN_CSRF_COOKIE, csrf, csrfCookieOptions(maxAge));
}

export async function clearAuthCookies() {
  const jar = await cookies();
  jar.set(ADMIN_REFRESH_COOKIE, "", { ...refreshCookieOptions(0), maxAge: 0 });
  jar.set(ADMIN_CSRF_COOKIE, "", { ...csrfCookieOptions(0), maxAge: 0 });
}

export async function readRefreshToken() {
  const jar = await cookies();
  return jar.get(ADMIN_REFRESH_COOKIE)?.value ?? null;
}

export function verifyCsrf(request: Request) {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const csrfCookie = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${ADMIN_CSRF_COOKIE}=`))
    ?.split("=")[1];
  const header = request.headers.get(ADMIN_CSRF_HEADER);
  return Boolean(csrfCookie && header && csrfCookie === header);
}

export function getBackendBaseUrl() {
  return (process.env.BACKEND_URL ?? "http://localhost:5000").replace(/\/+$/, "");
}