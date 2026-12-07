import { z } from "zod";
import { APPOINTMENT_STATUSES } from "../models/appointment.model.js";

const phoneRegex = /^[0-9]{8,12}$/;
const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
const timeRegex = /^\d{2}:\d{2}$/;

function todayIsoInClinic() {
  const now = new Date();
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  return ist.toISOString().slice(0, 10);
}

function parseMinutes(time) {
  const [h, m] = String(time).split(":").map(Number);
  return h * 60 + m;
}

function isValidPhone(phoneCountryCode, phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (!phoneRegex.test(digits)) return false;
  if (phoneCountryCode === "+91") return digits.length === 10;
  return digits.length >= 8 && digits.length <= 12;
}

function refineEndAfterStart(value, ctx) {
  if (!value.startTime || !value.endTime) return;
  if (!timeRegex.test(value.startTime) || !timeRegex.test(value.endTime)) return;
  if (parseMinutes(value.endTime) <= parseMinutes(value.startTime)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "End time must be after start time",
      path: ["endTime"],
    });
  }
}

function refineNotPastDate(value, ctx, { optional = false } = {}) {
  if (!value.appointmentDate) {
    if (!optional) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Appointment date is required",
        path: ["appointmentDate"],
      });
    }
    return;
  }
  if (!dateRegex.test(value.appointmentDate)) return;
  if (value.appointmentDate < todayIsoInClinic()) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Cannot book a past date",
      path: ["appointmentDate"],
    });
  }
}

export const availabilityQuerySchema = z.object({
  date: z.string().regex(dateRegex, "Invalid date"),
  doctorSlug: z.string().trim().max(96).optional().or(z.literal("")),
  durationMinutes: z.coerce.number().int().min(15).max(240).optional(),
  excludeAppointmentId: z.string().trim().optional(),
});

export const monthAvailabilityQuerySchema = z.object({
  year: z.coerce.number().int().min(2020).max(2100),
  monthIndex: z.coerce.number().int().min(0).max(11),
  doctorSlug: z.string().trim().max(96).optional().or(z.literal("")),
  durationMinutes: z.coerce.number().int().min(15).max(240).optional(),
});

const newPatientSchema = z
  .object({
    fullName: z.string().trim().min(2).max(100),
    phoneCountryCode: z.string().trim().min(1).max(8).default("+91"),
    phone: z.string().trim().regex(phoneRegex, "Invalid phone"),
    email: z.string().trim().email().max(120),
    patientType: z.enum(["new", "existing"]).default("new"),
    administrativeNotes: z.string().trim().max(2000).optional(),
  })
  .superRefine((value, ctx) => {
    if (!isValidPhone(value.phoneCountryCode, value.phone)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          value.phoneCountryCode === "+91"
            ? "Enter a valid 10-digit Indian mobile number"
            : "Enter a valid phone number (8–12 digits)",
        path: ["phone"],
      });
    }
  });

export const publicBookingSchema = z
  .object({
    treatmentSlug: z.string().trim().min(2).max(96),
    doctorSlug: z.string().trim().max(96).nullable().optional(),
    appointmentDate: z.string().regex(dateRegex),
    startTime: z.string().regex(timeRegex),
    endTime: z.string().regex(timeRegex),
    durationMinutes: z.coerce.number().int().min(15).max(240).optional(),
    patientName: z.string().trim().min(2).max(100),
    patientPhone: z.string().trim().min(8).max(24),
    patientEmail: z.string().trim().email().max(120),
    phoneCountryCode: z.string().trim().min(1).max(8).optional(),
    patientType: z.enum(["new", "existing"]).default("new"),
    bookingFor: z.enum(["self", "someone_else"]).default("self"),
    reasonForVisit: z.string().trim().max(500).optional(),
    patientNotes: z.string().trim().max(2000).optional(),
  })
  .superRefine((value, ctx) => {
    refineEndAfterStart(value, ctx);
    refineNotPastDate(value, ctx);

    const code = value.phoneCountryCode || "+91";
    const digits = String(value.patientPhone || "").replace(/\D/g, "");
    const national = code === "+91" ? digits.slice(-10) : digits.slice(-12);
    if (!isValidPhone(code, national)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          code === "+91"
            ? "Enter a valid 10-digit Indian mobile number"
            : "Enter a valid phone number",
        path: ["patientPhone"],
      });
    }
  });

const appointmentBodyObjectSchema = z.object({
  patientId: z.string().trim().optional(),
  newPatient: newPatientSchema.optional(),
  patientType: z.enum(["new", "existing"]).default("new"),
  bookingFor: z.enum(["self", "someone_else"]).default("self"),
  treatmentSlug: z.string().trim().min(2).max(96),
  doctorId: z.string().trim().nullable().optional(),
  doctorSlug: z.string().trim().max(96).nullable().optional(),
  appointmentDate: z.string().regex(dateRegex),
  startTime: z.string().regex(timeRegex),
  endTime: z.string().regex(timeRegex),
  durationMinutes: z.coerce.number().int().min(15).max(240),
  status: z.enum(APPOINTMENT_STATUSES).default("pending"),
  bookingSource: z.enum(["website", "admin"]).default("admin"),
  reasonForVisit: z.string().trim().max(500).default(""),
  patientNotes: z.string().trim().max(2000).default(""),
  internalNotes: z.string().trim().max(2000).default(""),
  rescheduleReason: z.string().trim().max(500).optional(),
  consentContact: z.boolean().optional(),
  privacyAccepted: z.boolean().optional(),
});

export const appointmentBodySchema = appointmentBodyObjectSchema.superRefine(
  (value, ctx) => {
    if (!value.patientId && !value.newPatient) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Provide patientId or newPatient",
        path: ["patientId"],
      });
    }
    refineEndAfterStart(value, ctx);
    refineNotPastDate(value, ctx);
  },
);

export const appointmentUpdateSchema = appointmentBodyObjectSchema
  .partial()
  .extend({
    treatmentSlug: z.string().trim().min(2).max(96).optional(),
    appointmentDate: z.string().regex(dateRegex).optional(),
    startTime: z.string().regex(timeRegex).optional(),
    endTime: z.string().regex(timeRegex).optional(),
    durationMinutes: z.coerce.number().int().min(15).max(240).optional(),
  })
  .superRefine((value, ctx) => {
    if (value.startTime && value.endTime) {
      refineEndAfterStart(value, ctx);
    }
    if (value.appointmentDate) {
      refineNotPastDate(value, ctx, { optional: true });
    }
  });

export const statusSchema = z.object({
  status: z.enum(APPOINTMENT_STATUSES),
  note: z.string().trim().max(500).optional(),
});

export const appointmentListQuerySchema = z.object({
  search: z.string().trim().max(120).optional(),
  doctorId: z.string().trim().optional(),
  treatmentSlug: z.string().trim().optional(),
  status: z.enum(["all", ...APPOINTMENT_STATUSES]).optional(),
  dateFrom: z.string().regex(dateRegex).optional(),
  dateTo: z.string().regex(dateRegex).optional(),
  todayOnly: z
    .union([z.literal("true"), z.literal("false"), z.boolean()])
    .optional()
    .transform((v) => v === true || v === "true"),
  sort: z
    .enum(["date-desc", "date-asc", "created-desc", "patient-asc", "status-asc"])
    .optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(100).optional(),
});

export const bulkIdsSchema = z.object({
  ids: z.array(z.string().trim().min(1)).min(1).max(100),
});
