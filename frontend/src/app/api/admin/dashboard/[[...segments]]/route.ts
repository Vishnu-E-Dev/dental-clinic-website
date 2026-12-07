import { NextResponse } from "next/server";
import { getBackendBaseUrl } from "@/lib/auth/cookies";

type RouteContext = {
  params: Promise<{ segments?: string[] }>;
};

async function proxy(request: Request, context: RouteContext) {
  const { segments = [] } = await context.params;
  const url = new URL(request.url);
  const backendPath = segments.length ? `/${segments.join("/")}` : "";
  const target = `${getBackendBaseUrl()}/api/dashboard${backendPath}${url.search}`;

  const authorization = request.headers.get("authorization");
  if (!authorization) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 },
    );
  }

  let upstream: Response;
  try {
    upstream = await fetch(target, {
      method: request.method,
      headers: {
        Authorization: authorization,
        Accept: "application/json",
      },
      cache: "no-store",
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message:
          "Dashboard API unreachable. Is the backend running on port 5000?",
      },
      { status: 502 },
    );
  }

  const text = await upstream.text();
  return new NextResponse(text, {
    status: upstream.status,
    headers: {
      "Content-Type": upstream.headers.get("Content-Type") || "application/json",
    },
  });
}

export const GET = proxy;
