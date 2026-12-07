/**
 * Temporary demonstration availability.
 * Replace with GET /api/public/availability when the backend ships.
 */
import {
  CLINIC_WEEKDAY_OPEN,
} from "@/features/booking/constants";
import {
  addMinutes,
  clinicToday,
  formatClinicDate,
  getWeekdayIndex,
  isClinicClosedWeekday,
  isPastClinicDate,
  parseClinicDate,
} from "@/features/booking/lib/date-utils";
import { demoWorkingWeekdays } from "@/features/booking/lib/doctor-match";
import type {
  BookingTimeSlot,
  DayAvailability,
  TimePeriod,
} from "@/features/booking/types";
import { ANY_DOCTOR_SLUG } from "@/features/booking/types";

const SLOT_INTERVAL_MINUTES = 15;
const SLOT_DAY_START = 10 * 60;
const SLOT_DAY_END = 20 * 60;
const LUNCH_START = 13 * 60;
const LUNCH_END = 14 * 60;

function buildBaseStarts(): string[] {
  const starts: string[] = [];
  for (let m = SLOT_DAY_START; m < SLOT_DAY_END; m += SLOT_INTERVAL_MINUTES) {
    if (m >= LUNCH_START && m < LUNCH_END) continue;
    const h = Math.floor(m / 60);
    const min = m % 60;
    starts.push(`${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`);
  }
  return starts;
}

const BASE_STARTS = buildBaseStarts();

function periodFor(start: string): TimePeriod {
  const hour = Number(start.split(":")[0]);
  if (hour < 12) return "morning";
  if (hour < 16) return "afternoon";
  return "evening";
}

function hashCode(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i += 1) {
    h = (h << 5) - h + input.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

function buildSlots(
  date: string,
  doctorSlug: string,
  durationMinutes: number,
): BookingTimeSlot[] {
  const seed = hashCode(`${doctorSlug}:${date}`);
  return BASE_STARTS.map((start, index) => {
    const end = addMinutes(start, durationMinutes);
    const roll = (seed + index * 17) % 10;
    let status: BookingTimeSlot["status"] = "available";
    if (roll === 0 || roll === 1) status = "booked";
    else if (roll === 2) status = "unavailable";

    return {
      id: `${date}-${start}`,
      startTime: start,
      endTime: end,
      label: start,
      period: periodFor(start),
      status,
    };
  });
}

export function getMockDayAvailability(input: {
  date: string;
  doctorSlug: string | null;
  durationMinutes?: number;
}): DayAvailability {
  const {
    date,
    doctorSlug,
    durationMinutes = 40,
  } = input;

  if (isPastClinicDate(date)) {
    return { date, available: false, reason: "past", slots: [] };
  }

  if (isClinicClosedWeekday(date)) {
    return { date, available: false, reason: "closed", slots: [] };
  }

  const weekday = getWeekdayIndex(date);
  if (!(CLINIC_WEEKDAY_OPEN as readonly number[]).includes(weekday)) {
    return { date, available: false, reason: "closed", slots: [] };
  }

  const effectiveSlug =
    !doctorSlug || doctorSlug === ANY_DOCTOR_SLUG
      ? "any-available"
      : doctorSlug;

  if (doctorSlug && doctorSlug !== ANY_DOCTOR_SLUG) {
    const working = demoWorkingWeekdays(doctorSlug);
    if (!working.includes(weekday)) {
      return { date, available: false, reason: "doctor_off", slots: [] };
    }
  }

  const slots = buildSlots(date, effectiveSlug, durationMinutes);
  const hasOpen = slots.some((slot) => slot.status === "available");
  if (!hasOpen) {
    return { date, available: false, reason: "fully_booked", slots };
  }

  return { date, available: true, slots };
}

export function getMockMonthAvailability(input: {
  year: number;
  monthIndex: number;
  doctorSlug: string | null;
  durationMinutes?: number;
}): Record<string, DayAvailability> {
  const daysInMonth = new Date(input.year, input.monthIndex + 1, 0).getDate();
  const map: Record<string, DayAvailability> = {};
  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = formatClinicDate(
      new Date(input.year, input.monthIndex, day, 12),
    );
    map[date] = getMockDayAvailability({
      date,
      doctorSlug: input.doctorSlug,
      durationMinutes: input.durationMinutes,
    });
  }
  return map;
}

export async function fetchMockDayAvailability(
  input: Parameters<typeof getMockDayAvailability>[0],
): Promise<DayAvailability> {
  await new Promise((resolve) => setTimeout(resolve, 180));
  return getMockDayAvailability(input);
}

export async function fetchMockMonthAvailability(
  input: Parameters<typeof getMockMonthAvailability>[0],
): Promise<Record<string, DayAvailability>> {
  await new Promise((resolve) => setTimeout(resolve, 220));
  return getMockMonthAvailability(input);
}

export function generateDemoBookingReference(): string {
  const today = clinicToday().replaceAll("-", "");
  const suffix = String(hashCode(`${today}:${Date.now()}`)).slice(0, 5);
  return `DEMO-${today}-${suffix}`;
}

export function parseMonthFromDate(dateStr: string | null): {
  year: number;
  monthIndex: number;
} {
  if (dateStr) {
    const d = parseClinicDate(dateStr);
    return { year: d.getFullYear(), monthIndex: d.getMonth() };
  }
  const now = new Date();
  return { year: now.getFullYear(), monthIndex: now.getMonth() };
}