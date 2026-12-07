import mongoose from "mongoose";
import { randomUUID } from "node:crypto";
import { nextSequence } from "../models/counter.model.js";
import {
  LIST_PROJECTION,
  Patient,
  toConsolePatient,
} from "../models/patient.model.js";
import { ApiError } from "../utils/apiError.js";

function assertObjectId(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid patient id");
  }
}

function formatPatientCode(seq) {
  return `PT-${String(seq).padStart(4, "0")}`;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function activityEvent(type, summary, extra = {}) {
  return {
    id: `act_${randomUUID()}`,
    type,
    at: new Date(),
    summary,
    appointmentId: extra.appointmentId ?? null,
  };
}

function normalizeContact(input, existing) {
  const phoneCountryCode = (
    input.phoneCountryCode ??
    existing?.phoneCountryCode ??
    "+91"
  ).trim();
  const phone = (input.phone ?? existing?.phone ?? "").replace(/\D/g, "");
  const email = (input.email ?? existing?.email ?? "").trim().toLowerCase();
  const fullName = (input.fullName ?? existing?.fullName ?? "").trim();
  return { phoneCountryCode, phone, email, fullName };
}

function duplicateMessage(match, field) {
  const label = match.archived ? "archived patient" : "patient";
  if (field === "email") {
    return `A ${label} with this email already exists (${match.patientId}).`;
  }
  return `A ${label} with this mobile number already exists (${match.patientId}).`;
}

function mapDuplicateError(error) {
  const key = error?.keyPattern ? Object.keys(error.keyPattern).join(",") : "";
  if (key.includes("email")) {
    return new ApiError(409, "A patient with this email already exists.");
  }
  if (key.includes("phone")) {
    return new ApiError(409, "A patient with this mobile number already exists.");
  }
  if (key.includes("patientId")) {
    return new ApiError(409, "Patient ID conflict. Please try again.");
  }
  return new ApiError(409, "A duplicate patient record already exists.");
}

export async function findDuplicatePatient({
  phoneCountryCode,
  phone,
  email,
  excludeId,
}) {
  const clauses = [];
  if (phoneCountryCode && phone) {
    clauses.push({ phoneCountryCode, phone });
  }
  if (email) {
    clauses.push({ email: email.toLowerCase() });
  }
  if (!clauses.length) return null;

  const filter = { $or: clauses };
  if (excludeId && mongoose.Types.ObjectId.isValid(excludeId)) {
    filter._id = { $ne: excludeId };
  }
  return Patient.findOne(filter)
    .select("patientId fullName email phone phoneCountryCode archived")
    .lean();
}

export async function assertNoDuplicate(contact, excludeId) {
  const match = await findDuplicatePatient({ ...contact, excludeId });
  if (!match) return;
  const field =
    match.email === contact.email ? "email" : "phone";
  throw new ApiError(409, duplicateMessage(match, field), {
    existingId: String(match._id),
    patientId: match.patientId,
    archived: Boolean(match.archived),
    field,
  });
}

function sortSpec(sort) {
  switch (sort) {
    case "name-desc":
      return { fullName: -1 };
    case "name-asc":
      return { fullName: 1 };
    case "appointments-desc":
      return { "stats.total": -1, createdAt: -1 };
    case "registered-desc":
    default:
      return { createdAt: -1 };
  }
}

function buildListFilter(query) {
  const filter = {};
  const includeArchived = query.includeArchived === "true";
  if (!includeArchived) filter.archived = false;

  if (query.patientType && query.patientType !== "all") {
    filter.patientType = query.patientType;
  }

  if (query.appointmentFilter === "upcoming") {
    filter["stats.upcoming"] = { $gt: 0 };
  } else if (query.appointmentFilter === "completed") {
    filter["stats.completed"] = { $gt: 0 };
  } else if (query.appointmentFilter === "none") {
    filter["stats.total"] = 0;
  }

  if (query.registeredFrom) {
    const from = new Date(`${query.registeredFrom}T00:00:00.000Z`);
    if (!Number.isNaN(from.getTime())) {
      filter.createdAt = { ...(filter.createdAt || {}), $gte: from };
    }
  }
  if (query.registeredTo) {
    const to = new Date(`${query.registeredTo}T23:59:59.999Z`);
    if (!Number.isNaN(to.getTime())) {
      filter.createdAt = { ...(filter.createdAt || {}), $lte: to };
    }
  }

  if (query.search) {
    const q = query.search.trim();
    const looksLikeCodeOrPhone =
      /^PT-?\d+/i.test(q) || /^\+?\d[\d\s-]{2,}$/.test(q) || q.length < 3;
    if (looksLikeCodeOrPhone) {
      const rx = new RegExp(escapeRegex(q), "i");
      filter.$or = [
        { patientId: rx },
        { fullName: rx },
        { email: rx },
        { phone: rx },
      ];
    } else {
      filter.$text = { $search: q };
    }
  }

  return filter;
}

export async function listPatients(query) {
  const filter = buildListFilter(query);
  const page = query.page;
  const pageSize = query.pageSize;
  const skip = (page - 1) * pageSize;

  const [total, rows] = await Promise.all([
    Patient.countDocuments(filter),
    Patient.find(filter, LIST_PROJECTION)
      .sort(sortSpec(query.sort))
      .skip(skip)
      .limit(pageSize)
      .lean(),
  ]);

  return {
    items: rows.map((row) =>
      toConsolePatient({ ...row, administrativeNotes: "", activity: [] }, {
        includeActivity: false,
      }),
    ),
    meta: {
      page,
      pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / pageSize) || 1),
    },
  };
}

export async function getPatientStats() {
  const [total, archived, typeAgg, upcoming, completed] = await Promise.all([
    Patient.countDocuments({ archived: false }),
    Patient.countDocuments({ archived: true }),
    Patient.aggregate([
      { $match: { archived: false } },
      { $group: { _id: "$patientType", count: { $sum: 1 } } },
    ]),
    Patient.countDocuments({ archived: false, "stats.upcoming": { $gt: 0 } }),
    Patient.countDocuments({ archived: false, "stats.completed": { $gt: 0 } }),
  ]);

  const typeMap = Object.fromEntries(typeAgg.map((row) => [row._id, row.count]));
  return {
    total,
    newPatients: typeMap.new ?? 0,
    returning: typeMap.existing ?? 0,
    withUpcoming: upcoming,
    withCompleted: completed,
    archived,
  };
}

export async function getPatientById(id) {
  assertObjectId(id);
  const doc = await Patient.findById(id).lean();
  if (!doc) throw new ApiError(404, "Patient not found");
  return toConsolePatient(doc);
}

export async function listPatientAppointments(id) {
  assertObjectId(id);
  const exists = await Patient.exists({ _id: id });
  if (!exists) throw new ApiError(404, "Patient not found");
  const { Appointment, toConsoleAppointment } = await import(
    "../models/appointment.model.js"
  );
  const docs = await Appointment.find({ patient: id })
    .sort({ appointmentDate: -1, startTime: -1 })
    .lean();
  return {
    items: docs.map((d) => toConsoleAppointment(d)),
    meta: {
      ready: true,
      total: docs.length,
    },
  };
}

export async function createPatient(input, adminId) {
  const contact = normalizeContact(input);
  if (!contact.fullName || !contact.phone || !contact.email) {
    throw new ApiError(400, "Name, phone, and email are required");
  }
  await assertNoDuplicate(contact);

  const seq = await nextSequence("patientId");
  const patientId = formatPatientCode(seq);
  const now = new Date();

  try {
    const created = await Patient.create({
      patientId,
      patientIdSeq: seq,
      fullName: contact.fullName,
      phoneCountryCode: contact.phoneCountryCode,
      phone: contact.phone,
      email: contact.email,
      patientType: input.patientType || "new",
      administrativeNotes: (input.administrativeNotes || "").trim(),
      source: "admin",
      archived: false,
      stats: { total: 0, completed: 0, upcoming: 0, cancelled: 0 },
      activity: [
        activityEvent("registered", "Patient registered from the admin console."),
      ],
      createdBy: adminId || null,
      updatedBy: adminId || null,
      createdAt: now,
      updatedAt: now,
    });
    return toConsolePatient(created);
  } catch (error) {
    if (error?.code === 11000) throw mapDuplicateError(error);
    throw error;
  }
}

export async function updatePatient(id, input, adminId) {
  assertObjectId(id);
  const existing = await Patient.findById(id);
  if (!existing) throw new ApiError(404, "Patient not found");

  const contact = normalizeContact(input, existing);
  await assertNoDuplicate(contact, existing._id);

  const notesChanged =
    input.administrativeNotes !== undefined &&
    input.administrativeNotes.trim() !== (existing.administrativeNotes || "");

  existing.fullName = contact.fullName;
  existing.phoneCountryCode = contact.phoneCountryCode;
  existing.phone = contact.phone;
  existing.email = contact.email;
  if (input.patientType) existing.patientType = input.patientType;
  if (input.administrativeNotes !== undefined) {
    existing.administrativeNotes = input.administrativeNotes.trim();
  }
  existing.updatedBy = adminId || null;
  existing.activity.unshift(
    activityEvent(
      notesChanged ? "note_added" : "updated",
      notesChanged
        ? "Administrative notes updated."
        : "Patient details updated.",
    ),
  );
  if (existing.activity.length > 80) {
    existing.activity = existing.activity.slice(0, 80);
  }

  try {
    await existing.save();
  } catch (error) {
    if (error?.code === 11000) throw mapDuplicateError(error);
    throw error;
  }
  return toConsolePatient(existing);
}

export async function archivePatient(id, adminId) {
  assertObjectId(id);
  const existing = await Patient.findById(id);
  if (!existing) throw new ApiError(404, "Patient not found");
  if (existing.archived) return toConsolePatient(existing);

  existing.archived = true;
  existing.archivedAt = new Date();
  existing.updatedBy = adminId || null;
  existing.activity.unshift(
    activityEvent("archived", "Patient archived. Appointment history is retained."),
  );
  await existing.save();
  return toConsolePatient(existing);
}

export async function restorePatient(id, adminId) {
  assertObjectId(id);
  const existing = await Patient.findById(id);
  if (!existing) throw new ApiError(404, "Patient not found");
  if (!existing.archived) return toConsolePatient(existing);

  existing.archived = false;
  existing.archivedAt = null;
  existing.updatedBy = adminId || null;
  existing.activity.unshift(
    activityEvent("restored", "Patient restored to the active registry."),
  );
  await existing.save();
  return toConsolePatient(existing);
}

export async function deletePatient(id) {
  assertObjectId(id);
  const existing = await Patient.findById(id).lean();
  if (!existing) throw new ApiError(404, "Patient not found");
  if ((existing.stats?.total ?? 0) > 0) {
    throw new ApiError(
      409,
      "This patient has appointment history. Archive the record instead of deleting it.",
    );
  }
  await Patient.deleteOne({ _id: id });
  return { deleted: true };
}

export async function bulkArchivePatients(ids, adminId) {
  const objectIds = ids.filter((id) => mongoose.Types.ObjectId.isValid(id));
  const result = await Patient.updateMany(
    { _id: { $in: objectIds }, archived: false },
    {
      $set: { archived: true, archivedAt: new Date(), updatedBy: adminId || null },
      $push: {
        activity: {
          $each: [
            activityEvent(
              "archived",
              "Patient archived. Appointment history is retained.",
            ),
          ],
          $position: 0,
        },
      },
    },
  );
  return { updated: result.modifiedCount };
}

export async function bulkRestorePatients(ids, adminId) {
  const objectIds = ids.filter((id) => mongoose.Types.ObjectId.isValid(id));
  const result = await Patient.updateMany(
    { _id: { $in: objectIds }, archived: true },
    {
      $set: { archived: false, archivedAt: null, updatedBy: adminId || null },
      $push: {
        activity: {
          $each: [
            activityEvent("restored", "Patient restored to the active registry."),
          ],
          $position: 0,
        },
      },
    },
  );
  return { updated: result.modifiedCount };
}

export async function checkDuplicate(query) {
  const match = await findDuplicatePatient(query);
  if (!match) return { duplicate: false };
  return {
    duplicate: true,
    existingId: String(match._id),
    patientId: match.patientId,
    fullName: match.fullName,
    archived: Boolean(match.archived),
  };
}