import { z } from "zod";

export const inquiryTypes = [
  "general",
  "appointment",
  "treatment",
  "payment",
  "feedback",
  "other",
] as const;

export type InquiryType = (typeof inquiryTypes)[number];

export const inquiryTypeLabels: Record<InquiryType, string> = {
  general: "General Inquiry",
  appointment: "Appointment Inquiry",
  treatment: "Dental Treatment Inquiry",
  payment: "Payment and Insurance",
  feedback: "Feedback",
  other: "Other",
};

const phonePattern = /^[+]?[\d\s()-]{8,20}$/;

export const contactInquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email is too long."),
  phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid phone number.")
    .max(20, "Phone number is too long.")
    .regex(phonePattern, "Please enter a valid phone number."),
  subject: z.string().trim().max(140, "Subject is too long.").optional().default(""),
  inquiryType: z.enum(inquiryTypes, {
    message: "Please select an inquiry type.",
  }),
  message: z
    .string()
    .trim()
    .max(2500, "Message is too long.")
    .optional()
    .default(""),
  /** Honeypot — must stay empty */
  website: z.string().max(0, "Unable to submit this request.").optional(),
});

export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;
