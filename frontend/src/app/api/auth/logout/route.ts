import { NextResponse } from "next/server";
import { postBackend } from "@/lib/auth/bff-backend";
import { clearAuthCookies, verifyCsrf } from "@/lib/auth/cookies";
import {
  AUTH_CLIENT_HEADER,
  AUTH_CLIENT_VALUE,
} from "@/lib/auth/constants";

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

  const authorization = request.headers.get("authorization");
  const { response, body } = await postBackend(
    "/auth/logout",
    {},
    authorization ? { Authorization: authorization } : undefined,
  );

  await clearAuthCookies();
  return NextResponse.json(body, { status: response.status });
}