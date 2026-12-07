import { Doctor } from "../models/doctor.model.js";
import {
  ACTIVE_BOOKING_STATUSES,
  Appointment,
} from "../models/appointment.model.js";

const SLOT_INTERVAL_MINUTES = 15;
const SLOT_DAY_START = 10 * 60;
const SLOT_DAY_END = 20 * 60;
const LUNCH_START = 13 * 60;
const LUNCH_END = 14 * 60;
const CLINIC_CLOSED_WEEKDAYS = new Set([0]); // Sunday

/** Lead time: slots that have already started (or start this minute) are not bookable. */
const PAST_SLOT_INCLUSIVE = true;

const WEEKDAY_TO_NAME = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

function parseMinutes(time) {
  const [h, m] = String(time).split(":").map(Number);
  return h * 60 + m;
}

function formatMinutes(total) {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function addMinutes(time, minutes) {
  return formatMinutes(parseMinutes(time) + minutes);
}

function periodFor(start) {
  const hour = Number(String(start).split(":")[0]);
  if (hour < 12) return "morning";
  if (hour < 16) return "afternoon";
  return "evening";
}

function buildBaseStarts() {
  const starts = [];
  for (let m = SLOT_DAY_START; m < SLOT_DAY_END; m += SLOT_INTERVAL_MINUTES) {
    if (m >= LUNCH_START && m < LUNCH_END) continue;
    starts.push(formatMinutes(m));
  }
  return starts;
}

const BASE_STARTS = buildBaseStarts();

/** Clinic local calendar date (IST). */
function todayIsoInClinic() {
  const now = new Date();
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  return ist.toISOString().slice(0, 10);
}

/** Current clinic wall-clock minutes since midnight (IST). */
function nowMinutesInClinic() {
  const now = new Date();
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  return ist.getUTCHours() * 60 + ist.getUTCMinutes();
}

function isPastStartOnDate(date, startTime) {
  const today = todayIsoInClinic();
  if (date < today) return true;
  if (date > today) return false;
  const startMins = parseMinutes(startTime);
  const nowMins = nowMinutesInClinic();
  return PAST_SLOT_INCLUSIVE ? startMins <= nowMins : startMins < nowMins;
}

function weekdayIndex(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

function doctorWorksOnDate(doctor, dateStr) {
  if (!doctor) return true;
  if (doctor.isAvailable === false) return false;
  const days = Array.isArray(doctor.workingDays) ? doctor.workingDays : [];
  if (!days.length) {
    return !CLINIC_CLOSED_WEEKDAYS.has(weekdayIndex(dateStr));
  }
  const name = WEEKDAY_TO_NAME[weekdayIndex(dateStr)];
  return days.includes(name);
}

async function loadDoctorBySlug(slug) {
  if (!slug || slug === "__any-available__") return null;
  return Doctor.findOne({
    slug: String(slug).toLowerCase().trim(),
    isActive: true,
    publishStatus: "published",
  }).lean();
}

async function loadBookingsForDate(date, doctorId) {
  const filter = {
    appointmentDate: date,
    status: { $in: ACTIVE_BOOKING_STATUSES },
  };
  if (doctorId) filter.doctor = doctorId;
  return Appointment.find(filter)
    .select("doctor startTime endTime doctorSlug")
    .lean();
}

/**
 * Booking grid is 15-minute starts. Only the chosen start is reserved —
 * treatment "visit length" is informational and must not hide later starts.
 */
export function rangesConflict(existing, startTime, _endTime) {
  return existing.some((row) => row.startTime === startTime);
}

export async function getDayAvailability({
  date,
  doctorSlug = null,
  durationMinutes = SLOT_INTERVAL_MINUTES,
  excludeAppointmentId = null,
}) {
  const duration = Math.max(
    SLOT_INTERVAL_MINUTES,
    Math.min(240, Number(durationMinutes) || SLOT_INTERVAL_MINUTES),
  );
  const today = todayIsoInClinic();

  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return { date: date || "", available: false, reason: "closed", slots: [] };
  }

  if (date < today) {
    return { date, available: false, reason: "past", slots: [] };
  }

  if (CLINIC_CLOSED_WEEKDAYS.has(weekdayIndex(date))) {
    return { date, available: false, reason: "closed", slots: [] };
  }

  const anyDoctor = !doctorSlug || doctorSlug === "__any-available__";
  const doctor = anyDoctor ? null : await loadDoctorBySlug(doctorSlug);

  if (!anyDoctor && !doctor) {
    return { date, available: false, reason: "doctor_off", slots: [] };
  }

  if (!anyDoctor && !doctorWorksOnDate(doctor, date)) {
    return { date, available: false, reason: "doctor_off", slots: [] };
  }

  const bookings = await loadBookingsForDate(
    date,
    anyDoctor ? null : doctor._id,
  );
  const relevant = excludeAppointmentId
    ? bookings.filter((b) => String(b._id) !== String(excludeAppointmentId))
    : bookings;

  const slots = BASE_STARTS.map((start) => {
    const end = addMinutes(start, duration);
    if (parseMinutes(end) > SLOT_DAY_END) {
      return {
        id: `${date}-${start}`,
        startTime: start,
        endTime: end,
        label: start,
        period: periodFor(start),
        status: "disabled",
      };
    }

    // Past times for today — never bookable (hidden from clients below).
    if (isPastStartOnDate(date, start)) {
      return {
        id: `${date}-${start}`,
        startTime: start,
        endTime: end,
        label: start,
        period: periodFor(start),
        status: "past",
      };
    }

    const conflict = anyDoctor
      ? false
      : rangesConflict(relevant, start, end);

    let status = "available";
    if (!anyDoctor && conflict) status = "booked";

    return {
      id: `${date}-${start}`,
      startTime: start,
      endTime: end,
      label: start,
      period: periodFor(start),
      status,
    };
  });

  if (anyDoctor) {
    const doctors = await Doctor.find({
      isActive: true,
      publishStatus: "published",
      isAvailable: true,
    })
      .select("_id workingDays isAvailable")
      .lean();

    const working = doctors.filter((d) => doctorWorksOnDate(d, date));
    if (!working.length) {
      return { date, available: false, reason: "doctor_off", slots: [] };
    }

    const byDoctor = new Map();
    for (const row of relevant) {
      const key = String(row.doctor || "");
      if (!byDoctor.has(key)) byDoctor.set(key, []);
      byDoctor.get(key).push(row);
    }

    for (const slot of slots) {
      if (slot.status !== "available") continue;
      const freeDoctor = working.some((doc) => {
        const rows = byDoctor.get(String(doc._id)) || [];
        return !rangesConflict(rows, slot.startTime, slot.endTime);
      });
      if (!freeDoctor) slot.status = "booked";
    }
  }

  // Hide past / non-bookable padding slots from UI responses.
  // Booked slots remain visible so patients see why a time is unavailable.
  const visibleSlots = slots.filter(
    (s) => s.status === "available" || s.status === "booked",
  );

  const availableSlots = visibleSlots.filter((s) => s.status === "available");
  if (!availableSlots.length) {
    const reason =
      date === today && slots.every((s) => s.status === "past" || s.status === "disabled")
        ? "past"
        : "fully_booked";
    return { date, available: false, reason, slots: visibleSlots };
  }

  return { date, available: true, slots: visibleSlots };
}

export async function getMonthAvailability({
  year,
  monthIndex,
  doctorSlug = null,
  durationMinutes = SLOT_INTERVAL_MINUTES,
}) {
  const y = Number(year);
  const m = Number(monthIndex);
  const daysInMonth = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const map = {};

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = `${y}-${String(m + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    map[date] = await getDayAvailability({
      date,
      doctorSlug,
      durationMinutes,
    });
  }

  return map;
}

export async function assertSlotAvailable({
  appointmentDate,
  startTime,
  endTime,
  doctorId = null,
  doctorSlug = null,
  excludeAppointmentId = null,
}) {
  if (isPastStartOnDate(appointmentDate, startTime)) {
    return {
      ok: false,
      reason:
        appointmentDate < todayIsoInClinic() ? "past" : "past_time",
    };
  }

  const day = await getDayAvailability({
    date: appointmentDate,
    doctorSlug: doctorId ? doctorSlug : doctorSlug || "__any-available__",
    durationMinutes: Math.max(
      15,
      parseMinutes(endTime) - parseMinutes(startTime),
    ),
    excludeAppointmentId,
  });

  if (!day.available) {
    return { ok: false, reason: day.reason || "unavailable" };
  }

  const slot = day.slots.find(
    (s) => s.startTime === startTime && s.status === "available",
  );
  if (!slot) {
    const booked = day.slots.find(
      (s) => s.startTime === startTime && s.status === "booked",
    );
    return { ok: false, reason: booked ? "slot_taken" : "slot_taken" };
  }

  if (doctorId) {
    const bookings = await Appointment.find({
      doctor: doctorId,
      appointmentDate,
      status: { $in: ACTIVE_BOOKING_STATUSES },
      ...(excludeAppointmentId
        ? { _id: { $ne: excludeAppointmentId } }
        : {}),
    })
      .select("startTime endTime")
      .lean();

    if (rangesConflict(bookings, startTime, endTime)) {
      return { ok: false, reason: "slot_taken" };
    }
  }

  return { ok: true };
}

export { parseMinutes, addMinutes, SLOT_INTERVAL_MINUTES, todayIsoInClinic, nowMinutesInClinic };
