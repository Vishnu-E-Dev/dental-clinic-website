import { NextResponse } from "next/server";
import { z } from "zod";
import { getBackendBaseUrl } from "@/lib/auth/cookies";

const appointmentSchema = z
  .object({
    treatmentSlug: z.string().trim().min(2).max(96),
    doctorSlug: z.string().trim().max(96).nullable().optional(),
    appointmentDate: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/),
    startTime: z.string().trim().regex(/^\d{2}:\d{2}$/),
    endTime: z.string().trim().regex(/^\d{2}:\d{2}$/),
    durationMinutes: z.number().int().min(15).max(240).optional(),
    patientName: z.string().trim().min(2).max(100),
    patientPhone: z.string().trim().min(8).max(24),
    patientEmail: z.string().trim().email().max(120),
    phoneCountryCode: z.string().trim().min(1).max(8).optional(),
    patientType: z.enum(["new", "existing"]).optional(),
    bookingFor: z.enum(["self", "someone_else"]).optional(),
    reasonForVisit: z.string().trim().max(500).optional(),
    patientNotes: z.string().trim().max(2000).optional(),
  })
  .superRefine((value, ctx) => {
    const [sh, sm] = value.startTime.split(":").map(Number);
    const [eh, em] = value.endTime.split(":").map(Number);
    if (eh * 60 + em <= sh * 60 + sm) {
      ctx.addIssue({
        code: "custom",
        path: ["endTime"],
        message: "End time must be after start time.",
      });
    }

    const code = value.phoneCountryCode || "+91";
    const digits = value.patientPhone.replace(/\D/g, "");
    const national = code === "+91" ? digits.slice(-10) : digits.slice(-12);
    const ok =
      code === "+91"
        ? /^\d{10}$/.test(national)
        : /^\d{8,12}$/.test(national);
    if (!ok) {
      ctx.addIssue({
        code: "custom",
        path: ["patientPhone"],
        message: "Enter a valid phone number.",
      });
    }
  });

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = appointmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          ok: false,
          message: "Please complete the required appointment fields.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const target = `${getBackendBaseUrl()}/api/appointments/public`;
    const upstream = await fetch(target, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(parsed.data),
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
  } catch (error) {
    console.error("[appointments] public create failed", error);
    return NextResponse.json(
      {
        success: false,
        ok: false,
        message: "Unable to submit appointment request.",
      },
      { status: 502 },
    );
  }
}
