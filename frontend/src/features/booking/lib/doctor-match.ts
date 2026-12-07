import type { BookingTreatmentOption } from "@/features/booking/types";
import type { DoctorProfile } from "@/types/home";

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

function specialtyTokens(value: string): string[] {
  return normalize(value)
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 2);
}

/**
 * Soft match treatment specialty tags to doctor specialty / focus areas.
 * General consultation matches all doctors.
 */
export function doctorMatchesTreatment(
  doctor: DoctorProfile,
  treatment: BookingTreatmentOption | undefined,
): boolean {
  if (!treatment || treatment.isGeneralConsultation) return true;
  if (treatment.specialistSpecialties.length === 0) return true;

  const doctorCorpus = [
    doctor.specialty,
    ...doctor.focusAreas,
    ...doctor.clinicalExpertise,
  ]
    .map(normalize)
    .join(" ");

  return treatment.specialistSpecialties.some((specialty) => {
    const needle = normalize(specialty);
    if (doctorCorpus.includes(needle)) return true;
    const tokens = specialtyTokens(specialty);
    return tokens.some((token) => doctorCorpus.includes(token));
  });
}

const DAY_NAME_TO_INDEX: Record<string, number> = {
  sunday: 0,
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
};

/** Prefer doctor.workingDays from Mongo; fall back to Mon–Sat. */
export function demoWorkingWeekdays(
  slugOrDays: string | string[] | undefined,
): number[] {
  if (Array.isArray(slugOrDays) && slugOrDays.length) {
    return slugOrDays
      .map((day) => DAY_NAME_TO_INDEX[String(day).toLowerCase()])
      .filter((d): d is number => typeof d === "number");
  }
  return [1, 2, 3, 4, 5, 6];
}

export function demoAvailableDaysLabel(weekdays: number[]): string {
  const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  if (weekdays.length >= 6) return "Mon–Sat";
  if (!weekdays.length) return "Mon–Sat";
  return weekdays.map((d) => names[d]).join(", ");
}