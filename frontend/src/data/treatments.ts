import { routes } from "@/config/routes";

export type Treatment = {
  slug: string;
  name: string;
  shortDescription: string;
  href: string;
};

/**
 * Treatment catalogue from the approved sitemap.
 * Clinical copy remains placeholder until clinic confirmation.
 */
export const treatments: readonly Treatment[] = [
  {
    slug: "general-dentistry",
    name: "General Dentistry",
    shortDescription: "Routine check-ups, fillings and everyday oral care.",
    href: routes.treatmentDetail("general-dentistry"),
  },
  {
    slug: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    shortDescription: "Smile refinements planned around facial harmony.",
    href: routes.treatmentDetail("cosmetic-dentistry"),
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    shortDescription: "Tooth replacement planned with digital diagnostics.",
    href: routes.treatmentDetail("dental-implants"),
  },
  {
    slug: "orthodontics-clear-aligners",
    name: "Orthodontics & Clear Aligners",
    shortDescription: "Alignment options for discreet, guided correction.",
    href: routes.treatmentDetail("orthodontics-clear-aligners"),
  },
  {
    slug: "root-canal-treatment",
    name: "Root Canal Treatment",
    shortDescription: "Care focused on relieving infection and preserving teeth.",
    href: routes.treatmentDetail("root-canal-treatment"),
  },
  {
    slug: "pediatric-dentistry",
    name: "Pediatric Dentistry",
    shortDescription: "Gentle dental care designed for children and families.",
    href: routes.treatmentDetail("pediatric-dentistry"),
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    shortDescription: "Clinically supervised whitening for a brighter smile.",
    href: routes.treatmentDetail("teeth-whitening"),
  },
  {
    slug: "crowns-and-bridges",
    name: "Crowns & Bridges",
    shortDescription: "Restorations that rebuild strength and natural appearance.",
    href: routes.treatmentDetail("crowns-and-bridges"),
  },
  {
    slug: "oral-surgery",
    name: "Oral Surgery",
    shortDescription: "Surgical care for extractions and complex oral needs.",
    href: routes.treatmentDetail("oral-surgery"),
  },
  {
    slug: "preventive-dentistry",
    name: "Preventive Dentistry",
    shortDescription: "Hygiene and prevention to protect long-term oral health.",
    href: routes.treatmentDetail("preventive-dentistry"),
  },
] as const;

export const treatmentSlugs = treatments.map((treatment) => treatment.slug);

export function getTreatmentBySlug(slug: string): Treatment | undefined {
  return treatments.find((treatment) => treatment.slug === slug);
}
