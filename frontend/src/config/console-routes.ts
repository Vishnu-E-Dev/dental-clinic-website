/**
 * Custom clinic admin routes (`/admin`).
 * Wire to the external Node.js + MongoDB API when ready.
 */
export const consoleRoutes = {
  root: "/admin",
  login: "/admin/login",
  dashboard: "/admin/dashboard",
  appointments: "/admin/appointments",
  appointmentsAdd: "/admin/appointments/add",
  patients: "/admin/patients",
  patientsAdd: "/admin/patients/add",
  /** @deprecated Use patientsAdd */
  patientsNew: "/admin/patients/add",
  patientDetail: (id: string) => `/admin/patients/${id}` as const,
  patientEdit: (id: string) => `/admin/patients/${id}/edit` as const,
  doctors: "/admin/doctors",
  doctorsNew: "/admin/doctors/new",
  doctorDetail: (id: string) => `/admin/doctors/${id}` as const,
  doctorEdit: (id: string) => `/admin/doctors/${id}/edit` as const,
  treatments: "/admin/treatments",
  website: "/admin/website",
  media: "/admin/media",
  blogs: "/admin/blogs",
  blogsAdd: "/admin/blogs/add",
  blogEdit: (id: string) => `/admin/blogs/${id}/edit` as const,
  testimonials: "/admin/testimonials",
  testimonialsAdd: "/admin/testimonials/add",
  testimonialEdit: (id: string) => `/admin/testimonials/${id}/edit` as const,
  enquiries: "/admin/enquiries",
  settings: "/admin/settings",
} as const;

export type ConsoleRoute =
  | (typeof consoleRoutes)[Exclude<
      keyof typeof consoleRoutes,
      | "doctorDetail"
      | "doctorEdit"
      | "patientDetail"
      | "patientEdit"
      | "blogEdit"
      | "testimonialEdit"
    >]
  | ReturnType<typeof consoleRoutes.doctorDetail>
  | ReturnType<typeof consoleRoutes.doctorEdit>
  | ReturnType<typeof consoleRoutes.patientDetail>
  | ReturnType<typeof consoleRoutes.patientEdit>
  | ReturnType<typeof consoleRoutes.blogEdit>
  | ReturnType<typeof consoleRoutes.testimonialEdit>;
