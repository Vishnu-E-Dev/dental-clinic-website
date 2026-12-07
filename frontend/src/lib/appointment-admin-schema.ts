import { z } from "zod";
import {
  bookingPatientObjectSchema,
  isValidBookingPhone,
} from "@/features/booking/schema";

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
const timeRegex = /^\d{2}:\d{2}$/;

const adminNewPatientSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Enter patient name")
      .max(100, "Name is too long"),
    phoneCountryCode: z.string().min(1, "Select a country code"),
    phone: z
      .string()
      .trim()
      .regex(/^[0-9]{8,12}$/, "Enter a valid mobile number (digits only)"),
    email: z
      .string()
      .trim()
      .email("Enter a valid email address")
      .max(120, "Email is too long"),
    patientType: z.enum(["new", "existing"]),
    administrativeNotes: z.string().max(2000).optional(),
  })
  .superRefine((data, ctx) => {
    if (!isValidBookingPhone(data.phoneCountryCode, data.phone)) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message:
          data.phoneCountryCode === "+91"
            ? "Enter a valid 10-digit Indian mobile number"
            : "Enter a valid mobile number (8–12 digits)",
      });
    }
  });

export const adminAppointmentSchema = z
  .object({
    patientMode: z.enum(["existing", "new"]),
    patientId: z.string().optional(),
    newPatient: adminNewPatientSchema.optional(),
    patientType: z.enum(["new", "existing"]),
    bookingFor: z.enum(["self", "someone_else"]),
    treatmentSlug: z.string().min(1, "Select a treatment"),
    doctorId: z.string().min(1, "Select a doctor"),
    appointmentDate: z
      .string()
      .regex(dateRegex, "Select a valid appointment date"),
    startTime: z.string().regex(timeRegex, "Select a time slot"),
    endTime: z.string().regex(timeRegex, "Select a time slot"),
    durationMinutes: z.number().int().min(15).max(240),
    status: z.enum([
      "pending",
      "confirmed",
      "completed",
      "cancelled",
      "rescheduled",
      "no_show",
    ]),
    bookingSource: z.enum(["website", "admin"]),
    reasonForVisit: z.string().max(500),
    patientNotes: z.string().max(2000),
    internalNotes: z.string().max(2000),
    rescheduleReason: z.string().max(500).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.patientMode === "existing" && !data.patientId?.trim()) {
      ctx.addIssue({
        code: "custom",
        path: ["patientId"],
        message: "Select a patient",
      });
    }

    if (data.patientMode === "new") {
      if (!data.newPatient) {
        ctx.addIssue({
          code: "custom",
          path: ["newPatient", "fullName"],
          message: "Enter new patient details",
        });
      } else {
        const parsed = adminNewPatientSchema.safeParse(data.newPatient);
        if (!parsed.success) {
          for (const issue of parsed.error.issues) {
            ctx.addIssue({
              code: "custom",
              path: ["newPatient", ...issue.path],
              message: issue.message,
            });
          }
        }
      }
    }

    const [sh, sm] = data.startTime.split(":").map(Number);
    const [eh, em] = data.endTime.split(":").map(Number);
    if (
      Number.isFinite(sh) &&
      Number.isFinite(sm) &&
      Number.isFinite(eh) &&
      Number.isFinite(em) &&
      eh * 60 + em <= sh * 60 + sm
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["endTime"],
        message: "End time must be after start time",
      });
    }

    const today = new Date();
    const ist = new Date(today.getTime() + 5.5 * 60 * 60 * 1000);
    const todayIso = ist.toISOString().slice(0, 10);
    if (data.appointmentDate < todayIso) {
      ctx.addIssue({
        code: "custom",
        path: ["appointmentDate"],
        message: "Appointment date cannot be in the past",
      });
    }
  });

export type AdminAppointmentFormValues = z.infer<typeof adminAppointmentSchema>;

export const adminPatientSchema = bookingPatientObjectSchema
  .pick({
    fullName: true,
    phoneCountryCode: true,
    phone: true,
    email: true,
    patientType: true,
  })
  .extend({
    administrativeNotes: z.string().max(2000),
  })
  .superRefine((data, ctx) => {
    if (!isValidBookingPhone(data.phoneCountryCode, data.phone)) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message:
          data.phoneCountryCode === "+91"
            ? "Enter a valid 10-digit Indian mobile number"
            : "Enter a valid mobile number (8–12 digits)",
      });
    }
  });

export type AdminPatientFormValues = z.infer<typeof adminPatientSchema>;
