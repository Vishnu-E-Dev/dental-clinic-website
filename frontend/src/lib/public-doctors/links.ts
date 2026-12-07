import { routes } from "@/config/routes";

export function doctorHref(slug: string) {
  return routes.doctorDetail(slug);
}

export function doctorBookingHref(slug: string) {
  return routes.bookAppointmentWithDoctor(slug);
}