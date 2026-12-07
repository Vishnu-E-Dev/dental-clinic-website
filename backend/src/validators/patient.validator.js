import { z } from "zod";
import { PATIENT_TYPES } from "../models/patient.model.js";

const phoneDigits = /^[0-9]{8,12}$/;
const countryCode = /^\+\d{1,4}$/;

export const patientBodySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter the patient's full name.")
    .max(100),
  phoneCountryCode: z
    .string()
    .trim()
    .regex(countryCode, "Select a valid country code."),
  phone: z
    .string()
    .trim()
    .regex(phoneDigits, "Enter a valid mobile number (digits only)."),
  email: z.string().trim().email("Please enter a valid email address.").max(120),
  patientType: z.enum(PATIENT_TYPES),
  administrativeNotes: z.string().trim().max(2000).optional().default(""),
});

export const patientUpdateSchema = patientBodySchema.partial().extend({
  fullName: z.string().trim().min(2).max(100).optional(),
  phoneCountryCode: z.string().trim().regex(countryCode).optional(),
  phone: z.string().trim().regex(phoneDigits).optional(),
  email: z.string().trim().email().max(120).optional(),
  patientType: z.enum(PATIENT_TYPES).optional(),
  administrativeNotes: z.string().trim().max(2000).optional(),
});

export const patientListQuerySchema = z.object({
  search: z.string().trim().optional().default(""),
  patientType: z
    .enum(["all", "new", "existing"])
    .optional()
    .default("all"),
  appointmentFilter: z
    .enum(["all", "upcoming", "completed", "none"])
    .optional()
    .default("all"),
  registeredFrom: z.string().trim().optional().default(""),
  registeredTo: z.string().trim().optional().default(""),
  includeArchived: z
    .enum(["true", "false", ""])
    .optional()
    .default("false"),
  sort: z
    .enum(["name-asc", "name-desc", "registered-desc", "appointments-desc"])
    .optional()
    .default("registered-desc"),
  page: z.coerce.number().int().min(1).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(100).optional().default(10),
});

export const duplicateQuerySchema = z.object({
  phoneCountryCode: z.string().trim().regex(countryCode).optional(),
  phone: z.string().trim().regex(phoneDigits).optional(),
  email: z.string().trim().email().optional(),
  excludeId: z.string().trim().optional(),
});

export const bulkIdsSchema = z.object({
  ids: z.array(z.string().min(1)).min(1).max(100),
});