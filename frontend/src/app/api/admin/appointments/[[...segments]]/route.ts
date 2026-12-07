import { NextResponse } from "next/server";
import { getBackendBaseUrl } from "@/lib/auth/cookies";

type RouteContext = {
  params: Promise<{ segments?: string[] }>;
};

async function proxy(request: Request, context: RouteContext) {
  const { segments = [] } = await context.params;
  const url = new URL(request.url);
  const backendPath = segments.length ? `/${segments.join("/")}` : "";
  const target = `${getBackendBaseUrl()}/api/appointments${backendPath}${url.search}`;

  const authorization = request.headers.get("authorization");
  if (!authorization) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 },
    );
  }

  const headers: HeadersInit = {
    Authorization: authorization,
    Accept: "application/json",
  };

  let body: BodyInit | undefined;
  if (request.method !== "GET" && request.method !== "HEAD") {
    body = await request.text();
    headers["Content-Type"] =
      request.headers.get("content-type") || "application/json";
  }

  let upstream: Response;
  try {
    upstream = await fetch(target, {
      method: request.method,
      headers,
      body,
      cache: "no-store",
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message:
          "Appointments API unreachable. Is the backend running on port 5000?",
      },
      { status: 502 },
    );
  }

  const text = await upstream.text();
  return new NextResponse(text, {
    status: upstream.status,
    headers: {
      "Content-Type":
        upstream.headers.get("Content-Type") || "application/json",
    },
  });
}

export const GET = proxy;
export const POST = proxy;
export const PATCH = proxy;
export const PUT = proxy;
export const DELETE = proxy;
