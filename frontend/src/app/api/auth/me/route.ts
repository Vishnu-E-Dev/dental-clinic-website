import { NextResponse } from "next/server";
import { getBackend } from "@/lib/auth/bff-backend";
import { AUTH_CLIENT_HEADER, AUTH_CLIENT_VALUE } from "@/lib/auth/constants";

export async function GET(request: Request) {
  if (request.headers.get(AUTH_CLIENT_HEADER) !== AUTH_CLIENT_VALUE) {
    return NextResponse.json(
      { success: false, message: "Forbidden" },
      { status: 403 },
    );
  }

  const authorization = request.headers.get("authorization");
  if (!authorization) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 },
    );
  }

  const { response, body } = await getBackend("/auth/me", {
    Authorization: authorization,
  });
  return NextResponse.json(body, { status: response.status });
}