import { routes } from "@/config/routes";

/** Static page copy only — doctor roster comes from the backend via `services/cms/doctors`. */
export const doctorsPageContent = {
  hero: {
    eyebrow: "Our doctors",
    title: "DentalCare",
    headline: "Meet the specialists behind calm, specialist-led care.",
    description:
      "Browse verified clinician profiles, specialties, and qualifications managed by your clinic team.",
    primaryCta: { label: "Meet Our Experts", href: "#doctors-directory" },
    secondaryCta: {
      label: "Book Appointment",
      href: routes.bookAppointment,
    },
    image: {
      src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=85",
      alt: "Modern dental clinic team environment",
    },
    supportingImage: {
      src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=85",
      alt: "Dental consultation in progress",
    },
    stats: [
      { label: "Specialists", value: "8+" },
      { label: "Focus areas", value: "8" },
      { label: "Care manner", value: "Calm" },
    ],
  },
  directory: {
    eyebrow: "Meet our dental experts",
    title: "Browse specialists by clinical focus.",
    description:
      "Filter by specialty, then open a full biography or request a consultation with that clinician preselected.",
  },
  cta: {
    eyebrow: "Book a visit",
    title: "Ready to meet a DentalCare specialist?",
    description:
      "Request an appointment and our team will help you plan the right next step.",
    primary: { label: "Book Appointment", href: routes.bookAppointment },
    secondary: { label: "Contact Clinic", href: routes.contactUs },
  },
} as const;

export function buildDoctorSpecialtyFilters(
  doctors: { specialty: string }[],
): string[] {
  const unique = Array.from(
    new Set(doctors.map((doctor) => doctor.specialty).filter(Boolean)),
  ).sort((a, b) => a.localeCompare(b));
  return ["All", ...unique];
}

export type DoctorSpecialtyFilter = string;