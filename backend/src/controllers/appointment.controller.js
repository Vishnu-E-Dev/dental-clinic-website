import * as appointmentService from "../services/appointment.service.js";
import * as emailService from "../services/email.service.js";
import { success, created, fail } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  appointmentBodySchema,
  appointmentListQuerySchema,
  appointmentUpdateSchema,
  availabilityQuerySchema,
  bulkIdsSchema,
  monthAvailabilityQuerySchema,
  publicBookingSchema,
  statusSchema,
} from "../validators/appointment.validator.js";
import { toConsoleEmailNotification } from "../models/emailNotification.model.js";
import { z } from "zod";

function adminId(req) {
  return req.auth?.adminId || null;
}

export const dayAvailability = asyncHandler(async (req, res) => {
  const parsed = availabilityQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    return fail(res, 400, "Invalid query", parsed.error.flatten().fieldErrors);
  }
  const data = await appointmentService.getDayAvailability({
    date: parsed.data.date,
    doctorSlug: parsed.data.doctorSlug || null,
    durationMinutes: parsed.data.durationMinutes,
    excludeAppointmentId: parsed.data.excludeAppointmentId,
  });
  return success(res, data);
});

export const monthAvailability = asyncHandler(async (req, res) => {
  const parsed = monthAvailabilityQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    return fail(res, 400, "Invalid query", parsed.error.flatten().fieldErrors);
  }
  const data = await appointmentService.getMonthAvailability({
    year: parsed.data.year,
    monthIndex: parsed.data.monthIndex,
    doctorSlug: parsed.data.doctorSlug || null,
    durationMinutes: parsed.data.durationMinutes,
  });
  return success(res, data);
});

export const publicCreate = asyncHandler(async (req, res) => {
  const parsed = publicBookingSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Invalid booking payload", parsed.error.flatten().fieldErrors);
  }
  const data = await appointmentService.createPublicBooking(parsed.data);
  return created(res, {
    ok: true,
    id: data.id,
    reference: data.referenceId,
    appointment: data,
  });
});

export const list = asyncHandler(async (req, res) => {
  const parsed = appointmentListQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    return fail(res, 400, "Invalid query", parsed.error.flatten().fieldErrors);
  }
  const result = await appointmentService.listAppointments(parsed.data);
  return success(res, result.items, result.meta);
});

export const stats = asyncHandler(async (_req, res) => {
  const data = await appointmentService.getAppointmentStats();
  return success(res, data);
});

export const dashboard = asyncHandler(async (_req, res) => {
  const data = await appointmentService.getDashboardAppointmentSnapshot();
  return success(res, data);
});

export const getOne = asyncHandler(async (req, res) => {
  const data = await appointmentService.getAppointmentById(req.params.id);
  return success(res, data);
});

export const create = asyncHandler(async (req, res) => {
  const parsed = appointmentBodySchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Invalid appointment", parsed.error.flatten().fieldErrors);
  }
  const data = await appointmentService.createAppointment(
    parsed.data,
    adminId(req),
    "admin",
  );
  return created(res, data);
});

export const update = asyncHandler(async (req, res) => {
  const parsed = appointmentUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Invalid appointment", parsed.error.flatten().fieldErrors);
  }
  const data = await appointmentService.updateAppointment(
    req.params.id,
    parsed.data,
    adminId(req),
  );
  return success(res, data);
});

export const setStatus = asyncHandler(async (req, res) => {
  const parsed = statusSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Invalid status", parsed.error.flatten().fieldErrors);
  }
  const data = await appointmentService.setAppointmentStatus(
    req.params.id,
    parsed.data.status,
    parsed.data.note || "",
    adminId(req),
  );
  return success(res, data);
});

export const remove = asyncHandler(async (req, res) => {
  const data = await appointmentService.deleteAppointment(req.params.id);
  return success(res, data);
});

export const bulkDelete = asyncHandler(async (req, res) => {
  const parsed = bulkIdsSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Invalid ids", parsed.error.flatten().fieldErrors);
  }
  const data = await appointmentService.deleteAppointments(parsed.data.ids);
  return success(res, data);
});

const failedEmailQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(100).default(20),
});

export const listAppointmentEmails = asyncHandler(async (req, res) => {
  const data = await emailService.listEmailsForAppointment(req.params.id);
  return success(res, data);
});

export const listFailedEmails = asyncHandler(async (req, res) => {
  const parsed = failedEmailQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    return fail(res, 400, "Invalid query", parsed.error.flatten().fieldErrors);
  }
  const result = await emailService.listFailedEmails(parsed.data);
  return success(res, result.items, result.meta);
});

export const resendEmail = asyncHandler(async (req, res) => {
  try {
    const notification = await emailService.resendEmailNotification(
      req.params.emailId,
    );
    return success(res, toConsoleEmailNotification(notification));
  } catch (error) {
    const status = error.statusCode || 500;
    return fail(res, status, error.message || "Failed to resend email");
  }
});
