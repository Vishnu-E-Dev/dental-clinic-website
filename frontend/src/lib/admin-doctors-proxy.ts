import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth/session";

function getBackendBaseUrl() {
  const value = process.env.API_BASE_URL?.trim()?.replace(/\/+$/, "");
  return value || null;
}

function getAdminSecret() {
  return process.env.ADMIN_API_SECRET?.trim() || null;
}

export async function proxyAdminDoctorsRequest(
  request: Request,
  segments: string[] = [],
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 },
    );
  }

  const backendBase = getBackendBaseUrl();
  const adminSecret = getAdminSecret();

  if (!backendBase || !adminSecret) {
    return NextResponse.json(
      {
        success: false,
        message: "Doctors API is not configured on the server",
      },
      { status: 503 },
    );
  }

  const subPath = segments.length > 0 ? `/${segments.join("/")}` : "";
  const incomingUrl = new URL(request.url);
  const targetUrl = new URL(`${backendBase}/doctors${subPath}`);
  targetUrl.search = incomingUrl.search;

  const headers = new Headers();
  headers.set("Accept", "application/json");
  headers.set("x-admin-api-key", adminSecret);

  const method = request.method.toUpperCase();
  let body: BodyInit | undefined;

  if (method !== "GET" && method !== "HEAD") {
    const contentType = request.headers.get("content-type") || "";
    if (contentType.includes("multipart/form-data")) {
      body = await request.arrayBuffer();
      headers.set("content-type", contentType);
    } else if (request.body) {
      body = await request.text();
      if (contentType) {
        headers.set("content-type", contentType);
      } else {
        headers.set("content-type", "application/json");
      }
    }
  }

  const response = await fetch(targetUrl, {
    method,
    headers,
    body,
    cache: "no-store",
  });

  if (response.status === 204) {
    return new NextResponse(null, { status: 204 });
  }

  const text = await response.text();
  return new NextResponse(text, {
    status: response.status,
    headers: {
      "content-type": response.headers.get("content-type") || "application/json",
    },
  });
}