import { z } from "zod";
import {
  ENQUIRY_INQUIRY_TYPES,
  ENQUIRY_SOURCES,
  ENQUIRY_STATUSES,
} from "../models/enquiry.model.js";

const phonePattern = /^[+]?[\d\s()-]{8,20}$/;

export const publicEnquirySchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(120),
  phone: z
    .string()
    .trim()
    .min(8)
    .max(20)
    .regex(phonePattern, "Please enter a valid phone number."),
  subject: z.string().trim().max(140).optional().default(""),
  inquiryType: z.enum(ENQUIRY_INQUIRY_TYPES),
  message: z.string().trim().max(2500).optional().default(""),
  privacyConsent: z.boolean().optional().default(false),
  website: z.string().max(0).optional().default(""),
  source: z.enum(ENQUIRY_SOURCES).optional().default("contact_page"),
  treatmentInterest: z.string().trim().max(160).optional(),
});

export const enquiryListQuerySchema = z.object({
  search: z.string().trim().max(120).optional().default(""),
  status: z.enum(["all", ...ENQUIRY_STATUSES]).optional().default("all"),
  inquiryType: z
    .enum(["all", ...ENQUIRY_INQUIRY_TYPES])
    .optional()
    .default("all"),
  source: z.enum(["all", ...ENQUIRY_SOURCES]).optional().default("all"),
  sort: z
    .enum(["newest", "oldest", "name-asc", "status-asc", "type-asc"])
    .optional()
    .default("newest"),
  page: z.coerce.number().int().positive().optional().default(1),
  pageSize: z.coerce.number().int().positive().max(100).optional().default(8),
});

export const enquiryStatusSchema = z.object({
  status: z.enum(ENQUIRY_STATUSES),
  note: z.string().trim().max(500).optional(),
});

export const enquiryUpdateSchema = z.object({
  status: z.enum(ENQUIRY_STATUSES).optional(),
  internalNotes: z.string().trim().max(4000).optional(),
  treatmentInterest: z.string().trim().max(160).optional(),
});

export const enquiryReplySchema = z.object({
  body: z.string().trim().min(3).max(5000),
  sendEmail: z.boolean().optional().default(true),
});
