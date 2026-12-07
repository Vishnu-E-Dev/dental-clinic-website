import * as patientService from "../services/patient.service.js";
import { success, created, fail } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  bulkIdsSchema,
  duplicateQuerySchema,
  patientBodySchema,
  patientListQuerySchema,
  patientUpdateSchema,
} from "../validators/patient.validator.js";

function adminId(req) {
  return req.auth?.adminId || null;
}

export const list = asyncHandler(async (req, res) => {
  const parsed = patientListQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    return fail(res, 400, "Invalid query", parsed.error.flatten().fieldErrors);
  }
  const result = await patientService.listPatients(parsed.data);
  return success(res, result.items, result.meta);
});

export const stats = asyncHandler(async (_req, res) => {
  const data = await patientService.getPatientStats();
  return success(res, data);
});

export const checkDuplicate = asyncHandler(async (req, res) => {
  const parsed = duplicateQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    return fail(res, 400, "Invalid query", parsed.error.flatten().fieldErrors);
  }
  const data = await patientService.checkDuplicate(parsed.data);
  return success(res, data);
});

export const getOne = asyncHandler(async (req, res) => {
  const data = await patientService.getPatientById(req.params.id);
  return success(res, data);
});

export const listAppointments = asyncHandler(async (req, res) => {
  const result = await patientService.listPatientAppointments(req.params.id);
  return success(res, result.items, result.meta);
});

export const create = asyncHandler(async (req, res) => {
  const parsed = patientBodySchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await patientService.createPatient(parsed.data, adminId(req));
  return created(res, data);
});

export const update = asyncHandler(async (req, res) => {
  const parsed = patientUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await patientService.updatePatient(
    req.params.id,
    parsed.data,
    adminId(req),
  );
  return success(res, data);
});

export const archive = asyncHandler(async (req, res) => {
  const data = await patientService.archivePatient(req.params.id, adminId(req));
  return success(res, data);
});

export const restore = asyncHandler(async (req, res) => {
  const data = await patientService.restorePatient(req.params.id, adminId(req));
  return success(res, data);
});

export const remove = asyncHandler(async (req, res) => {
  const data = await patientService.deletePatient(req.params.id);
  return success(res, data);
});

export const bulkArchive = asyncHandler(async (req, res) => {
  const parsed = bulkIdsSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await patientService.bulkArchivePatients(
    parsed.data.ids,
    adminId(req),
  );
  return success(res, data);
});

export const bulkRestore = asyncHandler(async (req, res) => {
  const parsed = bulkIdsSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, "Validation failed", parsed.error.flatten().fieldErrors);
  }
  const data = await patientService.bulkRestorePatients(
    parsed.data.ids,
    adminId(req),
  );
  return success(res, data);
});