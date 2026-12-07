import { NextResponse } from "next/server";
import { getBackendBaseUrl } from "@/lib/auth/cookies";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const target = `${getBackendBaseUrl()}/api/appointments/availability/month${url.search}`;

  try {
    const upstream = await fetch(target, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    const text = await upstream.text();
    return new NextResponse(text, {
      status: upstream.status,
      headers: {
        "Content-Type":
          upstream.headers.get("Content-Type") || "application/json",
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Availability service unavailable." },
      { status: 502 },
    );
  }
}