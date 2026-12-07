/** Shared treatment catalogue for appointment booking (mirrors frontend booking treatments). */

export const TREATMENTS = [
  {
    slug: "general-consultation",
    name: "General Dental Consultation",
    durationMinutes: 40,
  },
  {
    slug: "general-dentistry",
    name: "General Dentistry",
    durationMinutes: 45,
  },
  {
    slug: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    durationMinutes: 60,
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    durationMinutes: 60,
  },
  {
    slug: "orthodontics-clear-aligners",
    name: "Orthodontics & Clear Aligners",
    durationMinutes: 45,
  },
  {
    slug: "root-canal-treatment",
    name: "Root Canal Treatment",
    durationMinutes: 75,
  },
  {
    slug: "pediatric-dentistry",
    name: "Pediatric Dentistry",
    durationMinutes: 40,
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    durationMinutes: 75,
  },
  {
    slug: "crowns-and-bridges",
    name: "Crowns & Bridges",
    durationMinutes: 60,
  },
  {
    slug: "oral-surgery",
    name: "Oral Surgery",
    durationMinutes: 60,
  },
  {
    slug: "preventive-dentistry",
    name: "Preventive Dentistry",
    durationMinutes: 50,
  },
];

const BY_SLUG = new Map(TREATMENTS.map((t) => [t.slug, t]));

export function getTreatmentBySlug(slug) {
  if (!slug) return null;
  return BY_SLUG.get(String(slug).trim()) || null;
}
