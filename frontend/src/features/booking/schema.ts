import { z } from "zod";

const phoneDigits = /^[0-9]{8,12}$/;
const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
const timeRegex = /^\d{2}:\d{2}$/;

export function isValidBookingPhone(
  phoneCountryCode: string,
  phone: string,
): boolean {
  const digits = phone.replace(/\D/g, "");
  if (!phoneDigits.test(digits)) return false;
  if (phoneCountryCode === "+91") return digits.length === 10;
  return digits.length >= 8 && digits.length <= 12;
}

export const bookingPatientObjectSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter the patient's full name.")
    .max(100, "Name is too long."),
  phoneCountryCode: z.string().min(1, "Select a country code."),
  phone: z
    .string()
    .trim()
    .regex(phoneDigits, "Enter a valid mobile number (digits only)."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email is too long."),
  bookingFor: z.enum(["self", "someone_else"], {
    message: "Please choose who the appointment is for.",
  }),
  patientType: z.enum(["new", "existing"], {
    message: "Please select new or existing patient.",
  }),
  reason: z.string().trim().max(240, "Keep the reason under 240 characters."),
  message: z.string().trim().max(1000, "Message is too long."),
});

export const bookingPatientSchema = bookingPatientObjectSchema.superRefine(
  (data, ctx) => {
    if (!isValidBookingPhone(data.phoneCountryCode, data.phone)) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message:
          data.phoneCountryCode === "+91"
            ? "Enter a valid 10-digit Indian mobile number."
            : "Enter a valid mobile number (8–12 digits).",
      });
    }
  },
);

export type BookingPatientInput = z.infer<typeof bookingPatientSchema>;

export const defaultPatientValues: BookingPatientInput = {
  fullName: "",
  phoneCountryCode: "+91",
  phone: "",
  email: "",
  bookingFor: "self",
  patientType: "new",
  reason: "",
  message: "",
};

/** Final website booking payload validated before POST. */
export const publicBookingRequestSchema = z
  .object({
    treatmentSlug: z.string().trim().min(2, "Select a treatment."),
    doctorSlug: z
      .string()
      .trim()
      .max(96)
      .nullable()
      .optional()
      .or(z.literal("")),
    appointmentDate: z
      .string()
      .regex(dateRegex, "Select a valid appointment date."),
    startTime: z.string().regex(timeRegex, "Select a valid start time."),
    endTime: z.string().regex(timeRegex, "Select a valid end time."),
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
  .superRefine((data, ctx) => {
    const [sh, sm] = data.startTime.split(":").map(Number);
    const [eh, em] = data.endTime.split(":").map(Number);
    if (eh * 60 + em <= sh * 60 + sm) {
      ctx.addIssue({
        code: "custom",
        path: ["endTime"],
        message: "End time must be after start time.",
      });
    }

    const today = new Date();
    const ist = new Date(today.getTime() + 5.5 * 60 * 60 * 1000);
    const todayIso = ist.toISOString().slice(0, 10);
    if (data.appointmentDate < todayIso) {
      ctx.addIssue({
        code: "custom",
        path: ["appointmentDate"],
        message: "Appointment date cannot be in the past.",
      });
    }

    const code = data.phoneCountryCode || "+91";
    const digits = data.patientPhone.replace(/\D/g, "");
    const national = code === "+91" ? digits.slice(-10) : digits.slice(-12);
    if (!isValidBookingPhone(code, national)) {
      ctx.addIssue({
        code: "custom",
        path: ["patientPhone"],
        message: "Enter a valid phone number.",
      });
    }
  });

export type PublicBookingRequestInput = z.infer<
  typeof publicBookingRequestSchema
>;
