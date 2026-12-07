/**
 * Temporary brand identity for DentalCare Clinic.
 * Replace these values (and logo assets) when official brand assets arrive.
 * Prefer updating this file over editing individual components.
 */
export const brandConfig = {
  name: "DentalCare Clinic",
  shortName: "DentalCare",
  legalName: "DentalCare Clinic Pvt. Ltd.",
  tagline: "Precision care. Confident smiles.",
  description:
    "A premium dental clinic delivering specialist-led care with calm, transparent patient experiences.",
  introduction:
    "Specialist-led dentistry with calm consultations, clear treatment planning and patient-first care.",
  logo: {
    mark: "/logos/dentalcare-mark.svg",
    wordmark: "/logos/dentalcare-wordmark.svg",
    lockup: "/logos/dentalcare-lockup.svg",
    alt: "DentalCare Clinic logo",
  },
  /**
   * Temporary static contact display data for UI development.
   * Replace with verified clinic details before launch.
   * Keep `contactVerified` false until the clinic confirms these values.
   */
  contactVerified: false,
  contact: {
    phoneDisplay: "+91 98765 43210",
    phoneHref: "tel:+919876543210",
    whatsappDisplay: "+91 98765 43210",
    whatsappHref: "https://wa.me/919876543210",
    emailDisplay: "hello@dentalcareclinic.example",
    emailHref: "mailto:hello@dentalcareclinic.example",
    addressLine1: "12, Wellness Avenue",
    addressLine2: "Bengaluru, Karnataka 560001",
    mapsHref: "",
    mapsLabel: "Get Directions",
  },
  hours: {
    display: "Mon–Sat · 10:00 AM – 8:00 PM",
    note: "Hours are temporary placeholder values pending clinic confirmation.",
  },
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
  },
  cta: {
    primary: "Book Appointment",
    secondary: "Talk on WhatsApp",
    tertiary: "Call Clinic",
  },
} as const;

export type BrandConfig = typeof brandConfig;
