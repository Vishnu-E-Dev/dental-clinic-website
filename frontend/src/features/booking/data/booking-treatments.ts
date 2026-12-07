import { getTreatmentDetailBySlug } from "@/data/treatment-details";
import { treatments } from "@/data/treatments";
import type { BookingTreatmentOption } from "@/features/booking/types";

const ICON_BY_SLUG: Record<
  string,
  BookingTreatmentOption["icon"]
> = {
  "general-dentistry": "tooth",
  "cosmetic-dentistry": "smile",
  "dental-implants": "syringe",
  "orthodontics-clear-aligners": "smile",
  "root-canal-treatment": "syringe",
  "pediatric-dentistry": "child",
  "teeth-whitening": "sparkles",
  "crowns-and-bridges": "tooth",
  "oral-surgery": "syringe",
  "preventive-dentistry": "shield",
};

const CATEGORY_BY_SLUG: Record<string, string> = {
  "general-dentistry": "General",
  "cosmetic-dentistry": "Cosmetic",
  "dental-implants": "Restorative",
  "orthodontics-clear-aligners": "Orthodontics",
  "root-canal-treatment": "Endodontics",
  "pediatric-dentistry": "Pediatric",
  "teeth-whitening": "Cosmetic",
  "crowns-and-bridges": "Restorative",
  "oral-surgery": "Surgical",
  "preventive-dentistry": "Preventive",
};

/** Canonical visit lengths — keep in sync with backend/src/data/treatments.js */
const DURATION_BY_SLUG: Record<string, number> = {
  "general-consultation": 40,
  "general-dentistry": 45,
  "cosmetic-dentistry": 60,
  "dental-implants": 60,
  "orthodontics-clear-aligners": 45,
  "root-canal-treatment": 75,
  "pediatric-dentistry": 40,
  "teeth-whitening": 75,
  "crowns-and-bridges": 60,
  "oral-surgery": 60,
  "preventive-dentistry": 50,
};

/** Only parse minute ranges (avoid "1–2 visits" → 2 minutes). */
function durationMinutesFromLabel(label: string): number {
  const range = label.match(/(\d+)\s*[–-]\s*(\d+)\s*min/i);
  if (range) {
    return Math.round((Number(range[1]) + Number(range[2])) / 2);
  }
  const single = label.match(/(\d+)\s*min/i);
  if (single) return Number(single[1]);
  return 45;
}

function durationForSlug(slug: string, durationLabel: string): number {
  const fromCatalog = DURATION_BY_SLUG[slug];
  if (typeof fromCatalog === "number") return fromCatalog;
  return Math.max(15, durationMinutesFromLabel(durationLabel));
}

export const GENERAL_CONSULTATION: BookingTreatmentOption = {
  slug: "general-consultation",
  name: "General Dental Consultation",
  shortDescription:
    "Not sure which treatment you need? Start with a calm diagnostic consultation.",
  category: "General",
  durationLabel: "Consultation ~30–45 minutes",
  durationMinutes: DURATION_BY_SLUG["general-consultation"] ?? 40,
  icon: "general",
  specialistSpecialties: [],
  isGeneralConsultation: true,
};

export function getBookingTreatments(): BookingTreatmentOption[] {
  const fromCatalog = treatments.map((treatment) => {
    const detail = getTreatmentDetailBySlug(treatment.slug);
    const durationLabel =
      detail?.duration ?? "Visit length confirmed after review";
    return {
      slug: treatment.slug,
      name: treatment.name,
      shortDescription: treatment.shortDescription,
      category: CATEGORY_BY_SLUG[treatment.slug] ?? "Care",
      durationLabel,
      durationMinutes: durationForSlug(treatment.slug, durationLabel),
      icon: ICON_BY_SLUG[treatment.slug] ?? "tooth",
      imageSrc: detail?.heroImage.src,
      specialistSpecialties: detail?.specialistSpecialties ?? [],
    } satisfies BookingTreatmentOption;
  });

  return [GENERAL_CONSULTATION, ...fromCatalog];
}

export function getBookingTreatmentBySlug(
  slug: string,
): BookingTreatmentOption | undefined {
  return getBookingTreatments().find((item) => item.slug === slug);
}

export function getBookingTreatmentCategories(): string[] {
  const set = new Set(getBookingTreatments().map((t) => t.category));
  return ["All", ...Array.from(set)];
}