import { NextResponse } from "next/server";
import { getBackendBaseUrl } from "@/lib/auth/cookies";
import {
  checkContactRateLimit,
  getClientIp,
} from "@/lib/contact/rate-limit";
import { contactInquirySchema } from "@/lib/contact/schema";

function sanitizeString(value: unknown): unknown {
  if (typeof value !== "string") return value;
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim();
}

/**
 * Public contact / enquiry intake.
 * Validates on the BFF, then persists via Express Mongo enquiry API.
 */
export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkContactRateLimit(`contact:${ip}`);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many messages were sent recently. Please wait a few minutes and try again.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        },
      );
    }

    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { ok: false, error: "Unsupported content type." },
        { status: 415 },
      );
    }

    const body = (await request.json()) as Record<string, unknown>;

    // Silent honeypot acceptance
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, id: "accepted" });
    }

    const parsed = contactInquirySchema.safeParse({
      fullName: sanitizeString(body.fullName),
      email: sanitizeString(body.email),
      phone: sanitizeString(body.phone),
      subject: sanitizeString(body.subject),
      inquiryType: body.inquiryType,
      message: sanitizeString(body.message),
      website: typeof body.website === "string" ? body.website : "",
    });

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      return NextResponse.json(
        {
          ok: false,
          error: "Please correct the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 },
      );
    }

    const source =
      typeof body.source === "string" && body.source.trim()
        ? body.source.trim()
        : "contact_page";
    const treatmentInterest =
      typeof body.treatmentInterest === "string"
        ? body.treatmentInterest.trim()
        : undefined;

    const upstream = await fetch(
      `${getBackendBaseUrl()}/api/enquiries/public`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-Forwarded-For": ip,
          "User-Agent": request.headers.get("user-agent") || "website",
        },
        body: JSON.stringify({
          ...parsed.data,
          source,
          treatmentInterest,
        }),
        cache: "no-store",
      },
    );

    const json = (await upstream.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
      errors?: Record<string, string[] | string>;
      data?: {
        ok?: boolean;
        id?: string;
        reference?: string;
        duplicate?: boolean;
      };
    } | null;

    if (!upstream.ok || !json?.success) {
      const status = upstream.status === 429 ? 429 : upstream.status || 502;
      return NextResponse.json(
        {
          ok: false,
          error:
            json?.message ||
            "We could not send your message right now. Please try again or call the clinic.",
          fieldErrors: json?.errors,
        },
        {
          status,
          ...(status === 429
            ? { headers: { "Retry-After": "900" } }
            : {}),
        },
      );
    }

    return NextResponse.json({
      ok: true,
      id: json.data?.id || json.data?.reference || "sent",
      reference: json.data?.reference,
      duplicate: Boolean(json.data?.duplicate),
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not send your message right now. Please try again or call the clinic.",
      },
      { status: 500 },
    );
  }
}
