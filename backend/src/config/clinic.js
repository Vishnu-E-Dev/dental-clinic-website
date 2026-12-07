import { env } from "./env.js";

/** Shared clinic branding for transactional emails. */
export const clinicBrand = {
  name: env.CLINIC_NAME || "DentalCare Clinic",
  tagline: "Precision care. Confident smiles.",
  phone: env.CLINIC_PHONE || "+91 98765 43210",
  email: env.EMAIL_FROM_ADDRESS || "hello@dentalcareclinic.example",
  address: env.CLINIC_ADDRESS || "12, Wellness Avenue, Bengaluru, Karnataka 560001",
  hours: env.CLINIC_HOURS || "Mon–Sat · 10:00 AM – 8:00 PM",
  websiteUrl: env.CLIENT_URL,
  logoUrl:
    env.EMAIL_LOGO_URL ||
    `${env.CLIENT_URL.replace(/\/$/, "")}/logos/dentalcare-lockup.svg`,
  colors: {
    primary: "#0b4f8a",
    secondary: "#176bce",
    accent: "#0ea5e9",
    navy: "#0f2742",
    lightBlue: "#eff6ff",
    success: "#15803d",
    warning: "#b45309",
    danger: "#b91c1c",
    muted: "#64748b",
    border: "#e2e8f0",
    white: "#ffffff",
  },
};
