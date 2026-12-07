import mongoose from "mongoose";
import {
  Appointment,
  ACTIVE_BOOKING_STATUSES,
  timelineEvent,
  toConsoleAppointment,
} from "../models/appointment.model.js";
import { Doctor } from "../models/doctor.model.js";
import { Patient } from "../models/patient.model.js";
import { nextSequence } from "../models/counter.model.js";
import { getTreatmentBySlug } from "../data/treatments.js";
import { ApiError } from "../utils/apiError.js";
import {
  assertSlotAvailable,
  getDayAvailability,
  getMonthAvailability,
  addMinutes,
  parseMinutes,
  SLOT_INTERVAL_MINUTES,
} from "./availability.service.js";
import {
  notifyAppointmentBooked,
  notifyAppointmentRescheduled,
  notifyAppointmentStatusChange,
} from "./appointmentEmail.notifier.js";

/** Booked grid slot length — always 15 minutes regardless of treatment estimate. */
const BOOKING_SLOT_MINUTES = SLOT_INTERVAL_MINUTES;

function slotEndTime(startTime) {
  return addMinutes(startTime, BOOKING_SLOT_MINUTES);
}

function assertObjectId(id, label = "id") {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, `Invalid ${label}`);
  }
}

function formatReference(seq) {
  return `APT-${String(seq).padStart(5, "0")}`;
}

function todayIsoInClinic() {
  const now = new Date();
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  return ist.toISOString().slice(0, 10);
}

function normalizePhoneParts(input) {
  let phone = String(input.phone || input.patientPhone || "").replace(/\D/g, "");
  let code = String(input.phoneCountryCode || "+91").trim();
  if (!code.startsWith("+")) code = `+${code}`;

  // Allow "9876543210" or "+91 9876543210" in patientPhone
  const combined = String(input.patientPhone || "").trim();
  if (combined.includes(" ")) {
    const parts = combined.split(/\s+/);
    if (parts[0].startsWith("+")) {
      code = parts[0];
      phone = parts.slice(1).join("").replace(/\D/g, "");
    }
  } else if (combined.startsWith("+") && combined.length > 10) {
    code = combined.slice(0, combined.length - 10);
    phone = combined.slice(-10).replace(/\D/g, "");
  }

  return {
    phoneCountryCode: code.slice(0, 8),
    phone: phone.slice(0, 12),
  };
}

function pushTimeline(doc, type, summary) {
  doc.timeline.unshift(timelineEvent(type, summary));
  if (doc.timeline.length > 80) doc.timeline = doc.timeline.slice(0, 80);
}

async function resolveTreatment(slug) {
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) {
    throw new ApiError(400, "Unknown treatment");
  }
  return {
    treatmentSlug: treatment.slug,
    treatmentName: treatment.name,
    // Slot reservation is always one 15-min grid start.
    durationMinutes: BOOKING_SLOT_MINUTES,
  };
}

async function resolveDoctor({ doctorId, doctorSlug, appointmentDate, startTime, endTime }) {
  if (doctorId) {
    assertObjectId(doctorId, "doctorId");
    const doctor = await Doctor.findById(doctorId).lean();
    if (!doctor || !doctor.isActive) throw new ApiError(404, "Doctor not found");
    return {
      doctor: doctor._id,
      doctorSlug: doctor.slug,
      doctorName: doctor.name,
      doctorImageSrc: doctor.imageSrc || doctor.portraitSrc || "",
    };
  }

  const slug = doctorSlug && doctorSlug !== "__any-available__" ? doctorSlug : null;
  if (slug) {
    const doctor = await Doctor.findOne({
      slug: String(slug).toLowerCase().trim(),
      isActive: true,
    }).lean();
    if (!doctor) throw new ApiError(404, "Doctor not found");
    return {
      doctor: doctor._id,
      doctorSlug: doctor.slug,
      doctorName: doctor.name,
      doctorImageSrc: doctor.imageSrc || doctor.portraitSrc || "",
    };
  }

  // Assign first free published doctor for the slot
  const doctors = await Doctor.find({
    isActive: true,
    publishStatus: "published",
    isAvailable: true,
  })
    .sort({ sortOrder: 1, name: 1 })
    .lean();

  for (const doctor of doctors) {
    const check = await assertSlotAvailable({
      appointmentDate,
      startTime,
      endTime,
      doctorId: doctor._id,
      doctorSlug: doctor.slug,
    });
    if (check.ok) {
      return {
        doctor: doctor._id,
        doctorSlug: doctor.slug,
        doctorName: doctor.name,
        doctorImageSrc: doctor.imageSrc || doctor.portraitSrc || "",
      };
    }
  }

  return {
    doctor: null,
    doctorSlug: null,
    doctorName: "Any available doctor",
    doctorImageSrc: "",
  };
}

async function findOrCreateWebsitePatient({
  fullName,
  phoneCountryCode,
  phone,
  email,
  patientType,
  notes,
}) {
  const normalizedEmail = String(email).trim().toLowerCase();
  // Match by unique phone or email even if previously archived — avoid dup-key races.
  let patient = await Patient.findOne({
    $or: [{ phoneCountryCode, phone }, { email: normalizedEmail }],
  });

  if (patient) {
    patient.fullName = fullName || patient.fullName;
    patient.phoneCountryCode = phoneCountryCode || patient.phoneCountryCode;
    patient.phone = phone || patient.phone;
    patient.email = normalizedEmail || patient.email;
    if (patientType) patient.patientType = patientType;
    patient.archived = false;
    patient.updatedAt = new Date();
    await patient.save();
    return patient;
  }

  const seq = await nextSequence("patientId");
  const patientId = `PT-${String(seq).padStart(4, "0")}`;
  try {
    patient = await Patient.create({
      patientId,
      patientIdSeq: seq,
      fullName,
      phoneCountryCode,
      phone,
      email: normalizedEmail,
      patientType: patientType || "new",
      administrativeNotes: notes || "",
      source: "website",
      archived: false,
      stats: { total: 0, completed: 0, upcoming: 0, cancelled: 0 },
      activity: [
        {
          id: `act_${Date.now()}`,
          type: "registered",
          at: new Date(),
          summary: "Patient registered from website booking.",
          appointmentId: null,
        },
      ],
    });
    return patient;
  } catch (error) {
    if (error?.code !== 11000) throw error;
    patient = await Patient.findOne({
      $or: [{ phoneCountryCode, phone }, { email: normalizedEmail }],
    });
    if (!patient) throw error;
    patient.fullName = fullName || patient.fullName;
    patient.archived = false;
    patient.updatedAt = new Date();
    await patient.save();
    return patient;
  }
}

async function resolvePatient(input, adminId) {
  if (input.patientId) {
    assertObjectId(input.patientId, "patientId");
    const patient = await Patient.findById(input.patientId);
    if (!patient || patient.archived) throw new ApiError(404, "Patient not found");
    return patient;
  }

  if (input.newPatient) {
    const np = input.newPatient;
    const phoneParts = normalizePhoneParts(np);
    return findOrCreateWebsitePatient({
      fullName: np.fullName,
      phoneCountryCode: phoneParts.phoneCountryCode,
      phone: phoneParts.phone,
      email: np.email,
      patientType: np.patientType || "new",
      notes: np.administrativeNotes || "",
    });
  }

  throw new ApiError(400, "Patient is required");
}

async function refreshPatientAppointmentStats(patientId) {
  if (!patientId) return;
  const today = todayIsoInClinic();
  const [total, completed, cancelled, upcomingDocs] = await Promise.all([
    Appointment.countDocuments({ patient: patientId }),
    Appointment.countDocuments({ patient: patientId, status: "completed" }),
    Appointment.countDocuments({
      patient: patientId,
      status: { $in: ["cancelled", "no_show"] },
    }),
    Appointment.find({
      patient: patientId,
      status: { $in: ACTIVE_BOOKING_STATUSES },
      appointmentDate: { $gte: today },
    })
      .sort({ appointmentDate: 1, startTime: 1 })
      .select("appointmentDate")
      .lean(),
  ]);

  const nextAppointmentDate = upcomingDocs[0]?.appointmentDate || null;
  const lastCompleted = await Appointment.findOne({
    patient: patientId,
    status: "completed",
  })
    .sort({ appointmentDate: -1, startTime: -1 })
    .select("appointmentDate doctor doctorName")
    .lean();

  await Patient.findByIdAndUpdate(patientId, {
    stats: {
      total,
      completed,
      upcoming: upcomingDocs.length,
      cancelled,
    },
    nextAppointmentDate,
    lastAppointmentDate: lastCompleted?.appointmentDate || null,
    lastVisitedDoctorId: lastCompleted?.doctor || null,
    lastVisitedDoctorName: lastCompleted?.doctorName || "",
  });
}

function attachPatientActivity(patient, type, summary, appointmentId) {
  patient.activity.unshift({
    id: `act_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    type,
    at: new Date(),
    summary,
    appointmentId: appointmentId ? String(appointmentId) : null,
  });
  if (patient.activity.length > 80) {
    patient.activity = patient.activity.slice(0, 80);
  }
}

async function ensureSlotOrThrow(input, excludeAppointmentId = null) {
  const check = await assertSlotAvailable({
    appointmentDate: input.appointmentDate,
    startTime: input.startTime,
    endTime: input.endTime,
    doctorId: input.doctor || null,
    doctorSlug: input.doctorSlug || null,
    excludeAppointmentId,
  });
  if (!check.ok) {
    const message =
      check.reason === "slot_taken"
        ? "This time slot is already booked. Please choose another time."
        : check.reason === "past_time"
          ? "Cannot book a time that has already passed today. Please choose a later slot."
          : check.reason === "past"
            ? "Cannot book a past date."
            : check.reason === "closed"
              ? "The clinic is closed on this day."
              : "Selected slot is unavailable.";
    throw new ApiError(409, message, { reason: check.reason });
  }
}

function sortAppointments(items, sort = "created-desc") {
  const copy = [...items];
  copy.sort((a, b) => {
    switch (sort) {
      case "date-asc":
        return (
          a.appointmentDate.localeCompare(b.appointmentDate) ||
          a.startTime.localeCompare(b.startTime)
        );
      case "date-desc":
        return (
          b.appointmentDate.localeCompare(a.appointmentDate) ||
          b.startTime.localeCompare(a.startTime)
        );
      case "patient-asc":
        return a.patientName.localeCompare(b.patientName);
      case "status-asc":
        return a.status.localeCompare(b.status);
      case "created-desc":
      default:
        return b.createdAt.localeCompare(a.createdAt);
    }
  });
  return copy;
}

export async function listAppointments(query = {}) {
  const page = query.page || 1;
  const pageSize = query.pageSize || 50;
  const filter = {};

  if (query.doctorId) {
    assertObjectId(query.doctorId, "doctorId");
    filter.doctor = query.doctorId;
  }
  if (query.treatmentSlug) filter.treatmentSlug = query.treatmentSlug;
  if (query.status && query.status !== "all") filter.status = query.status;

  if (query.todayOnly) {
    filter.appointmentDate = todayIsoInClinic();
  } else {
    if (query.dateFrom || query.dateTo) {
      filter.appointmentDate = {};
      if (query.dateFrom) filter.appointmentDate.$gte = query.dateFrom;
      if (query.dateTo) filter.appointmentDate.$lte = query.dateTo;
    }
  }

  if (query.search) {
    const q = query.search.trim();
    filter.$or = [
      { referenceId: new RegExp(q, "i") },
      { patientName: new RegExp(q, "i") },
      { patientPhone: new RegExp(q.replace(/\D/g, ""), "i") },
      { patientEmail: new RegExp(q, "i") },
      { doctorName: new RegExp(q, "i") },
    ];
  }

  const docs = await Appointment.find(filter).sort({ createdAt: -1 }).lean();
  const mapped = sortAppointments(
    docs.map((d) => toConsoleAppointment(d)),
    query.sort || "created-desc",
  );

  const total = mapped.length;
  const start = (page - 1) * pageSize;
  const items = mapped.slice(start, start + pageSize);

  return {
    items,
    meta: {
      page,
      pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
    },
  };
}

export async function getAppointmentStats() {
  const today = todayIsoInClinic();
  const [
    total,
    todayCount,
    upcoming,
    pending,
    confirmed,
    completed,
    cancelled,
    noShow,
    rescheduled,
  ] = await Promise.all([
    Appointment.countDocuments(),
    Appointment.countDocuments({ appointmentDate: today }),
    Appointment.countDocuments({
      status: { $in: ACTIVE_BOOKING_STATUSES },
      appointmentDate: { $gte: today },
    }),
    Appointment.countDocuments({ status: "pending" }),
    Appointment.countDocuments({ status: "confirmed" }),
    Appointment.countDocuments({ status: "completed" }),
    Appointment.countDocuments({ status: "cancelled" }),
    Appointment.countDocuments({ status: "no_show" }),
    Appointment.countDocuments({ status: "rescheduled" }),
  ]);

  return {
    total,
    today: todayCount,
    upcoming,
    pending,
    confirmed,
    completed,
    cancelled,
    noShow,
    rescheduled,
  };
}

export async function getAppointmentById(id) {
  assertObjectId(id);
  const doc = await Appointment.findById(id).lean();
  if (!doc) throw new ApiError(404, "Appointment not found");
  return toConsoleAppointment(doc);
}

export async function listPatientAppointments(patientId) {
  assertObjectId(patientId, "patientId");
  const exists = await Patient.exists({ _id: patientId });
  if (!exists) throw new ApiError(404, "Patient not found");
  const docs = await Appointment.find({ patient: patientId })
    .sort({ appointmentDate: -1, startTime: -1 })
    .lean();
  return {
    items: docs.map((d) => toConsoleAppointment(d)),
    meta: { ready: true, total: docs.length },
  };
}

export async function createAppointment(input, adminId = null, source = "admin") {
  const treatment = await resolveTreatment(input.treatmentSlug);
  const endTime = slotEndTime(input.startTime);
  if (parseMinutes(endTime) <= parseMinutes(input.startTime)) {
    throw new ApiError(400, "End time must be after start time");
  }

  const doctorInfo = await resolveDoctor({
    doctorId: input.doctorId,
    doctorSlug: input.doctorSlug,
    appointmentDate: input.appointmentDate,
    startTime: input.startTime,
    endTime,
  });

  await ensureSlotOrThrow({
    appointmentDate: input.appointmentDate,
    startTime: input.startTime,
    endTime,
    doctor: doctorInfo.doctor,
    doctorSlug: doctorInfo.doctorSlug,
  });

  const patient = await resolvePatient(input, adminId);
  const seq = await nextSequence("appointmentReference");
  const referenceId = formatReference(seq);

  const status = input.status || "pending";
  const bookingSource = input.bookingSource || source;

  const created = await Appointment.create({
    referenceId,
    referenceSeq: seq,
    patient: patient._id,
    patientName: patient.fullName,
    patientPhone: patient.phone,
    patientEmail: patient.email,
    phoneCountryCode: patient.phoneCountryCode,
    patientType: input.patientType || patient.patientType || "new",
    bookingFor: input.bookingFor || "self",
    ...treatment,
    durationMinutes: treatment.durationMinutes,
    ...doctorInfo,
    appointmentDate: input.appointmentDate,
    startTime: input.startTime,
    endTime,
    status,
    bookingSource,
    reasonForVisit: input.reasonForVisit || "",
    patientNotes: input.patientNotes || "",
    internalNotes: input.internalNotes || "",
    consentContact: Boolean(input.consentContact),
    privacyAccepted: Boolean(input.privacyAccepted),
    timeline: [
      timelineEvent(
        "created",
        bookingSource === "website"
          ? "Appointment requested from the website."
          : "Appointment created in the admin console.",
      ),
    ],
    createdBy: adminId || null,
    updatedBy: adminId || null,
  });

  attachPatientActivity(
    patient,
    "appointment_booked",
    `Appointment ${referenceId} booked for ${input.appointmentDate}.`,
    created._id,
  );
  patient.lastAppointmentId = created._id;
  await patient.save();
  await refreshPatientAppointmentStats(patient._id);

  const dto = toConsoleAppointment(created);
  notifyAppointmentBooked(dto);
  return dto;
}

export async function createPublicBooking(input) {
  const phoneParts = normalizePhoneParts(input);
  if (!phoneParts.phone || phoneParts.phone.length < 8) {
    throw new ApiError(400, "Valid phone number is required");
  }

  return createAppointment(
    {
      newPatient: {
        fullName: input.patientName,
        phoneCountryCode: phoneParts.phoneCountryCode,
        phone: phoneParts.phone,
        email: input.patientEmail,
        patientType: input.patientType || "new",
      },
      patientType: input.patientType || "new",
      bookingFor: input.bookingFor || "self",
      treatmentSlug: input.treatmentSlug,
      doctorSlug: input.doctorSlug || null,
      appointmentDate: input.appointmentDate,
      startTime: input.startTime,
      endTime: slotEndTime(input.startTime),
      durationMinutes: BOOKING_SLOT_MINUTES,
      status: "pending",
      bookingSource: "website",
      reasonForVisit: input.reasonForVisit || "",
      patientNotes: input.patientNotes || "",
      internalNotes: "",
      consentContact: input.consentContact,
      privacyAccepted: input.privacyAccepted,
    },
    null,
    "website",
  );
}

export async function updateAppointment(id, input, adminId = null) {
  assertObjectId(id);
  const existing = await Appointment.findById(id);
  if (!existing) throw new ApiError(404, "Appointment not found");

  const nextDate = input.appointmentDate ?? existing.appointmentDate;
  const nextStart = input.startTime ?? existing.startTime;
  const nextEnd = slotEndTime(nextStart);
  const treatmentSlug = input.treatmentSlug ?? existing.treatmentSlug;
  const treatment = await resolveTreatment(treatmentSlug);

  const scheduleChanged =
    nextDate !== existing.appointmentDate ||
    nextStart !== existing.startTime ||
    nextEnd !== existing.endTime ||
    String(input.doctorId ?? existing.doctor) !== String(existing.doctor || "");

  let doctorInfo = {
    doctor: existing.doctor,
    doctorSlug: existing.doctorSlug,
    doctorName: existing.doctorName,
    doctorImageSrc: existing.doctorImageSrc,
  };

  if (
    input.doctorId !== undefined ||
    input.doctorSlug !== undefined ||
    scheduleChanged
  ) {
    doctorInfo = await resolveDoctor({
      doctorId: input.doctorId !== undefined ? input.doctorId : existing.doctor,
      doctorSlug:
        input.doctorSlug !== undefined ? input.doctorSlug : existing.doctorSlug,
      appointmentDate: nextDate,
      startTime: nextStart,
      endTime: nextEnd,
    });
  }

  if (scheduleChanged) {
    await ensureSlotOrThrow(
      {
        appointmentDate: nextDate,
        startTime: nextStart,
        endTime: nextEnd,
        doctor: doctorInfo.doctor,
        doctorSlug: doctorInfo.doctorSlug,
      },
      existing._id,
    );

    existing.previousSchedule = {
      appointmentDate: existing.appointmentDate,
      startTime: existing.startTime,
      endTime: existing.endTime,
    };
    existing.rescheduleReason = input.rescheduleReason || existing.rescheduleReason || "";
    if (existing.status !== "cancelled" && existing.status !== "completed") {
      existing.status = "rescheduled";
    }
    pushTimeline(
      existing,
      "rescheduled",
      `Rescheduled to ${nextDate} ${nextStart}–${nextEnd}.`,
    );
  }

  if (input.patientId) {
    assertObjectId(input.patientId, "patientId");
    const patient = await Patient.findById(input.patientId);
    if (!patient || patient.archived) throw new ApiError(404, "Patient not found");
    existing.patient = patient._id;
    existing.patientName = patient.fullName;
    existing.patientPhone = patient.phone;
    existing.patientEmail = patient.email;
    existing.phoneCountryCode = patient.phoneCountryCode;
  }

  existing.treatmentSlug = treatment.treatmentSlug;
  existing.treatmentName = treatment.treatmentName;
  existing.durationMinutes = treatment.durationMinutes;
  existing.doctor = doctorInfo.doctor;
  existing.doctorSlug = doctorInfo.doctorSlug;
  existing.doctorName = doctorInfo.doctorName;
  existing.doctorImageSrc = doctorInfo.doctorImageSrc;
  existing.appointmentDate = nextDate;
  existing.startTime = nextStart;
  existing.endTime = nextEnd;

  if (input.patientType) existing.patientType = input.patientType;
  if (input.bookingFor) existing.bookingFor = input.bookingFor;
  if (input.reasonForVisit !== undefined) {
    existing.reasonForVisit = input.reasonForVisit;
  }
  if (input.patientNotes !== undefined) existing.patientNotes = input.patientNotes;
  if (input.internalNotes !== undefined) {
    existing.internalNotes = input.internalNotes;
  }
  if (input.status && input.status !== existing.status && !scheduleChanged) {
    existing.status = input.status;
  }

  if (!scheduleChanged) {
    pushTimeline(existing, "updated", "Appointment details updated.");
  }

  existing.updatedBy = adminId || null;
  await existing.save();
  await refreshPatientAppointmentStats(existing.patient);
  const dto = toConsoleAppointment(existing);
  if (scheduleChanged) {
    notifyAppointmentRescheduled(dto);
  }
  return dto;
}

export async function setAppointmentStatus(id, status, note = "", adminId = null) {
  assertObjectId(id);
  const existing = await Appointment.findById(id);
  if (!existing) throw new ApiError(404, "Appointment not found");

  const prev = existing.status;
  existing.status = status;
  existing.updatedBy = adminId || null;

  const typeMap = {
    confirmed: "confirmed",
    completed: "completed",
    cancelled: "cancelled",
    no_show: "no_show",
    rescheduled: "rescheduled",
    pending: "updated",
  };
  pushTimeline(
    existing,
    typeMap[status] || "updated",
    note?.trim()
      ? `Status changed from ${prev} to ${status}. ${note.trim()}`
      : `Status changed from ${prev} to ${status}.`,
  );

  await existing.save();

  const patient = await Patient.findById(existing.patient);
  if (patient) {
    const activityType =
      status === "confirmed"
        ? "appointment_confirmed"
        : status === "completed"
          ? "appointment_completed"
          : status === "cancelled"
            ? "appointment_cancelled"
            : status === "rescheduled"
              ? "appointment_rescheduled"
              : "updated";
    attachPatientActivity(
      patient,
      activityType,
      `Appointment ${existing.referenceId} marked ${status}.`,
      existing._id,
    );
    await patient.save();
  }

  await refreshPatientAppointmentStats(existing.patient);
  const dto = toConsoleAppointment(existing);
  notifyAppointmentStatusChange(dto, prev);
  return dto;
}

export async function deleteAppointment(id) {
  assertObjectId(id);
  const existing = await Appointment.findById(id);
  if (!existing) throw new ApiError(404, "Appointment not found");
  const patientId = existing.patient;
  await existing.deleteOne();
  await refreshPatientAppointmentStats(patientId);
  return { id };
}

export async function deleteAppointments(ids) {
  const deleted = [];
  for (const id of ids) {
    try {
      await deleteAppointment(id);
      deleted.push(id);
    } catch {
      // skip invalid
    }
  }
  return { deleted };
}

export async function getDashboardAppointmentSnapshot() {
  const stats = await getAppointmentStats();
  const today = todayIsoInClinic();

  const upcoming = await Appointment.find({
    status: { $in: ACTIVE_BOOKING_STATUSES },
    appointmentDate: { $gte: today },
  })
    .sort({ appointmentDate: 1, startTime: 1 })
    .limit(8)
    .lean();

  const last7 = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date();
    const ist = new Date(d.getTime() + 5.5 * 60 * 60 * 1000);
    ist.setUTCDate(ist.getUTCDate() - i);
    const iso = ist.toISOString().slice(0, 10);
    const label = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][
      new Date(`${iso}T00:00:00Z`).getUTCDay()
    ];
    const count = await Appointment.countDocuments({ appointmentDate: iso });
    last7.push({ label, appointments: count, date: iso });
  }

  const statusDistribution = [
    { name: "Confirmed", value: stats.confirmed, color: "#0b4f8a" },
    { name: "Pending", value: stats.pending, color: "#0ea5e9" },
    { name: "Completed", value: stats.completed, color: "#15803d" },
    { name: "Cancelled", value: stats.cancelled, color: "#64748b" },
    { name: "No Show", value: stats.noShow, color: "#b45309" },
  ];

  const treatmentAgg = await Appointment.aggregate([
    { $group: { _id: "$treatmentName", value: { $sum: 1 } } },
    { $sort: { value: -1 } },
    { $limit: 6 },
  ]);

  const monthStart = `${today.slice(0, 8)}01`;
  const monthAppointments = await Appointment.find({
    appointmentDate: { $gte: monthStart, $lte: today.slice(0, 8) + "31" },
  })
    .select("appointmentDate")
    .lean();
  const countByDay = monthAppointments.reduce((acc, row) => {
    acc[row.appointmentDate] = (acc[row.appointmentDate] || 0) + 1;
    return acc;
  }, {});

  return {
    stats,
    appointmentTrend: last7,
    statusDistribution,
    treatmentPopularity: treatmentAgg.map((row) => ({
      name: row._id || "Other",
      value: row.value,
    })),
    upcomingAppointments: upcoming.map((row) => {
      const mapped = toConsoleAppointment(row);
      const isToday = mapped.appointmentDate === today;
      return {
        id: mapped.id,
        patient: mapped.patientName,
        doctor: mapped.doctorName,
        treatment: mapped.treatmentName,
        time: `${isToday ? "Today" : mapped.appointmentDate} · ${mapped.startTime}`,
        status: mapped.status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
        appointmentDate: mapped.appointmentDate,
        startTime: mapped.startTime,
      };
    }),
    calendarDays: Object.entries(countByDay).map(([date, count]) => ({
      date,
      count,
    })),
  };
}

export { getDayAvailability, getMonthAvailability };
