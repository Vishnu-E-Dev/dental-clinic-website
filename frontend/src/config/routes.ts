export const routes = {
  home: "/",
  aboutUs: "/about-us",
  doctors: "/doctors",
  doctorDetail: (slug: string) => `/doctors/${slug}`,
  dentalServices: "/dental-services",
  treatmentDetail: (slug: string) => `/dental-services/${slug}`,
  smileGallery: "/smile-gallery",
  /** @deprecated Redirects to Patient Corner stories — kept for legacy imports */
  testimonials: "/patient-corner#stories-feedback",
  /** Canonical Patient Corner hub */
  patientCorner: "/patient-corner",
  /** @deprecated Use routes.patientCorner — kept for redirects/legacy imports */
  patientInformation: "/patient-corner",
  blog: "/blog",
  blogDetail: (slug: string) => `/blog/${slug}`,
  bookAppointment: "/book-appointment",
  bookAppointmentConfirmation: "/book-appointment/confirmation",
  bookAppointmentWithDoctor: (slug: string) =>
    `/book-appointment?doctor=${encodeURIComponent(slug)}`,
  bookAppointmentWithTreatment: (slug: string) =>
    `/book-appointment?treatment=${encodeURIComponent(slug)}`,
  contactUs: "/contact-us",
  privacyPolicy: "/privacy-policy",
  termsAndConditions: "/terms-and-conditions",
  designSystem: "/design-system",
  /** Custom clinic admin (UI-only until wired to external API) */
  admin: "/admin",
  adminLogin: "/admin/login",
  adminDashboard: "/admin/dashboard",
} as const;

export type AppRoute = (typeof routes)[keyof typeof routes];
