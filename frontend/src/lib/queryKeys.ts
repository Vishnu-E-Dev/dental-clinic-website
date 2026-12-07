/**
 * Centralized TanStack Query keys for consistent cache targeting.
 * Extend per module as new admin APIs come online.
 */

export const queryKeys = {
  publicDoctors: {
    all: ["public-doctors"] as const,
    list: (params?: Record<string, string | number | boolean | undefined>) =>
      [...queryKeys.publicDoctors.all, "list", params ?? {}] as const,
    detail: (slug: string) =>
      [...queryKeys.publicDoctors.all, "detail", slug] as const,
  },
  auth: {
    all: ["auth"] as const,
    me: () => [...queryKeys.auth.all, "me"] as const,
  },
  doctors: {
    all: ["admin-doctors"] as const,
    lists: () => [...queryKeys.doctors.all, "list"] as const,
    list: (params?: Record<string, string | number | boolean | undefined>) =>
      [...queryKeys.doctors.lists(), params ?? {}] as const,
    stats: () => [...queryKeys.doctors.all, "stats"] as const,
    details: () => [...queryKeys.doctors.all, "detail"] as const,
    detail: (id: string) => [...queryKeys.doctors.details(), id] as const,
  },
  appointments: {
    all: ["admin-appointments"] as const,
    lists: () => [...queryKeys.appointments.all, "list"] as const,
    list: () => [...queryKeys.appointments.lists()] as const,
    stats: () => [...queryKeys.appointments.all, "stats"] as const,
    dashboard: () => [...queryKeys.appointments.all, "dashboard"] as const,
    details: () => [...queryKeys.appointments.all, "detail"] as const,
    detail: (id: string) => [...queryKeys.appointments.details(), id] as const,
    emails: (id: string) =>
      [...queryKeys.appointments.all, "emails", id] as const,
  },
  patients: {
    all: ["admin-patients"] as const,
    lists: () => [...queryKeys.patients.all, "list"] as const,
    list: (params?: Record<string, string | number | boolean | undefined>) =>
      [...queryKeys.patients.lists(), params ?? {}] as const,
    stats: () => [...queryKeys.patients.all, "stats"] as const,
    details: () => [...queryKeys.patients.all, "detail"] as const,
    detail: (id: string) => [...queryKeys.patients.details(), id] as const,
    appointments: (id: string) =>
      [...queryKeys.patients.all, "appointments", id] as const,
  },
  enquiries: {
    all: ["admin-enquiries"] as const,
    lists: () => [...queryKeys.enquiries.all, "list"] as const,
    list: (params?: Record<string, string | number | boolean | undefined>) =>
      [...queryKeys.enquiries.lists(), params ?? {}] as const,
    stats: () => [...queryKeys.enquiries.all, "stats"] as const,
    details: () => [...queryKeys.enquiries.all, "detail"] as const,
    detail: (id: string) => [...queryKeys.enquiries.details(), id] as const,
  },
  blogs: {
    all: ["admin-blogs"] as const,
    lists: () => [...queryKeys.blogs.all, "list"] as const,
    list: (params?: Record<string, string | number | boolean | undefined>) =>
      [...queryKeys.blogs.lists(), params ?? {}] as const,
    stats: () => [...queryKeys.blogs.all, "stats"] as const,
    details: () => [...queryKeys.blogs.all, "detail"] as const,
    detail: (id: string) => [...queryKeys.blogs.details(), id] as const,
  },
  testimonials: {
    all: ["admin-testimonials"] as const,
    lists: () => [...queryKeys.testimonials.all, "list"] as const,
    list: (params?: Record<string, string | number | boolean | undefined>) =>
      [...queryKeys.testimonials.lists(), params ?? {}] as const,
    stats: () => [...queryKeys.testimonials.all, "stats"] as const,
    details: () => [...queryKeys.testimonials.all, "detail"] as const,
    detail: (id: string) => [...queryKeys.testimonials.details(), id] as const,
  },
  publicBlogs: {
    all: ["public-blogs"] as const,
    list: (params?: Record<string, string | number | boolean | undefined>) =>
      [...queryKeys.publicBlogs.all, "list", params ?? {}] as const,
    detail: (slug: string) =>
      [...queryKeys.publicBlogs.all, "detail", slug] as const,
  },
  publicTestimonials: {
    all: ["public-testimonials"] as const,
    list: (params?: Record<string, string | number | boolean | undefined>) =>
      [...queryKeys.publicTestimonials.all, "list", params ?? {}] as const,
  },
  dashboard: {
    all: ["admin-dashboard"] as const,
    overview: (range?: string) =>
      [...queryKeys.dashboard.all, "overview", range ?? "7d"] as const,
  },
  booking: {
    all: ["booking"] as const,
    treatments: () => [...queryKeys.booking.all, "treatments"] as const,
    doctors: (treatmentSlug?: string) =>
      [...queryKeys.booking.all, "doctors", treatmentSlug ?? "all"] as const,
    monthAvailability: (params: {
      year: number;
      monthIndex: number;
      doctorSlug: string | null;
      durationMinutes: number;
    }) => [...queryKeys.booking.all, "month", params] as const,
    dayAvailability: (params: {
      date: string;
      doctorSlug: string | null;
      durationMinutes: number;
      excludeAppointmentId?: string | null;
    }) => [...queryKeys.booking.all, "day", params] as const,
  },
} as const;

/** @deprecated Prefer queryKeys.doctors — kept for existing imports. */
export const doctorKeys = {
  all: queryKeys.doctors.all,
  list: () => queryKeys.doctors.list(),
  stats: () => queryKeys.doctors.stats(),
  detail: (id: string) => queryKeys.doctors.detail(id),
};
