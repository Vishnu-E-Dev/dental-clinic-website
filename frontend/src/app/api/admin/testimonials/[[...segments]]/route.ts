import { NextResponse } from "next/server";
import { getBackendBaseUrl } from "@/lib/auth/cookies";

type RouteContext = {
  params: Promise<{ segments?: string[] }>;
};

async function proxy(request: Request, context: RouteContext) {
  const { segments = [] } = await context.params;
  const url = new URL(request.url);
  const backendPath = segments.length ? `/${segments.join("/")}` : "";
  const target = `${getBackendBaseUrl()}/api/testimonials${backendPath}${url.search}`;

  const authorization = request.headers.get("authorization");
  if (!authorization) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 },
    );
  }

  const contentType = request.headers.get("content-type") || "";
  const isMultipart = contentType.includes("multipart/form-data");

  const headers: HeadersInit = {
    Authorization: authorization,
    Accept: "application/json",
  };

  let body: BodyInit | undefined;
  if (request.method !== "GET" && request.method !== "HEAD") {
    if (isMultipart) {
      body = await request.arrayBuffer();
      headers["Content-Type"] = contentType;
    } else if (contentType.includes("application/json")) {
      body = await request.text();
      headers["Content-Type"] = "application/json";
    } else {
      body = await request.arrayBuffer();
      if (contentType) headers["Content-Type"] = contentType;
    }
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
          "Testimonials API unreachable. Is the backend running on port 5000?",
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
export const POST = proxy;
export const PATCH = proxy;
export const PUT = proxy;
export const DELETE = proxy;
