import { NextResponse } from "next/server";
import { postBackend } from "@/lib/auth/bff-backend";
import { setAuthCookies } from "@/lib/auth/cookies";
import {
  AUTH_CLIENT_HEADER,
  AUTH_CLIENT_VALUE,
} from "@/lib/auth/constants";

type LoginBackendData = {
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

  const payload = await request.json();
  const { response, body } = await postBackend<LoginBackendData>(
    "/auth/login",
    payload,
  );

  if (!response.ok || !body.success || !body.data) {
    return NextResponse.json(body, { status: response.status });
  }

  const { accessToken, refreshToken, refreshExpiresAt, admin } = body.data;
  await setAuthCookies(refreshToken, new Date(refreshExpiresAt));
  return NextResponse.json({
    success: true,
    data: { accessToken, admin },
  });
}