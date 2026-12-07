import { NextResponse } from "next/server";
import { postBackend } from "@/lib/auth/bff-backend";
import {
  readRefreshToken,
  setAuthCookies,
  verifyCsrf,
} from "@/lib/auth/cookies";
import {
  AUTH_CLIENT_HEADER,
  AUTH_CLIENT_VALUE,
} from "@/lib/auth/constants";

type RefreshBackendData = {
  accessToken: string;
  refreshToken: string;
  refreshExpiresAt: string;
  admin: unknown;
};

export async function POST(request: Request) {
  if (request.headers.get(AUTH_CLIENT_HEADER) !== AUTH_CLIENT_VALUE) {
    return NextResponse.json(
      { success: false, message: "Forbidden" },
      { status: 403 },
    );
  }

  if (!verifyCsrf(request)) {
    return NextResponse.json(
      { success: false, message: "Invalid CSRF token" },
      { status: 403 },
    );
  }

  const refreshToken = await readRefreshToken();
  if (!refreshToken) {
    return NextResponse.json(
      { success: false, message: "Session expired. Please sign in again." },
      { status: 401 },
    );
  }

  const { response, body } = await postBackend<RefreshBackendData>(
    "/auth/refresh",
    { refreshToken },
  );

  if (!response.ok || !body.success || !body.data) {
    const res = NextResponse.json(body, { status: response.status });
    if (response.status === 401) {
      res.cookies.delete("dc_admin_refresh");
      res.cookies.delete("dc_admin_csrf");
    }
    return res;
  }

  const { accessToken, refreshToken: rotated, refreshExpiresAt, admin } =
    body.data;
  await setAuthCookies(rotated, new Date(refreshExpiresAt));
  return NextResponse.json({
    success: true,
    data: { accessToken, admin },
  });
}