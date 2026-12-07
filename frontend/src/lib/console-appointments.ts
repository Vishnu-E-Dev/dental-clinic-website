import { format, parseISO } from "date-fns";
import type {
  AppointmentListFilters,
  AppointmentSortKey,
  ConsoleAppointment,
} from "@/types/console-appointment";

export function formatAppointmentPhone(
  code: string,
  phone: string,
) {
  return `${code} ${phone}`.trim();
}

export function formatAppointmentTimeRange(
  start: string,
  end: string,
) {
  return `${start} – ${end}`;
}

export function filterAndSortAppointments(
  rows: ConsoleAppointment[],
  filters: AppointmentListFilters,
  sort: AppointmentSortKey,
) {
  const today = format(new Date(), "yyyy-MM-dd");
  const q = filters.search.trim().toLowerCase();

  let list = rows.filter((row) => {
    if (filters.todayOnly && row.appointmentDate !== today) return false;
    if (filters.status !== "all" && row.status !== filters.status) return false;
    if (filters.doctorId !== "all") {
      if (filters.doctorId === "any" && row.doctorId) return false;
      if (filters.doctorId !== "any" && row.doctorId !== filters.doctorId) {
        return false;
      }
    }
    if (
      filters.treatmentSlug !== "all" &&
      row.treatmentSlug !== filters.treatmentSlug
    ) {
      return false;
    }
    if (filters.dateFrom && row.appointmentDate < filters.dateFrom) return false;
    if (filters.dateTo && row.appointmentDate > filters.dateTo) return false;
    if (!q) return true;
    const hay = [
      row.referenceId,
      row.patientName,
      row.patientPhone,
      row.patientEmail,
      row.treatmentName,
      row.doctorName,
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });

  list = [...list].sort((a, b) => {
    switch (sort) {
      case "date-asc":
        return (
          a.appointmentDate.localeCompare(b.appointmentDate) ||
          a.startTime.localeCompare(b.startTime)
        );
      case "patient-asc":
        return a.patientName.localeCompare(b.patientName);
      case "status-asc":
        return a.status.localeCompare(b.status);
      case "date-desc":
        return (
          b.appointmentDate.localeCompare(a.appointmentDate) ||
          b.startTime.localeCompare(a.startTime)
        );
      case "created-desc":
      default:
        return b.createdAt.localeCompare(a.createdAt);
    }
  });

  return list;
}

export function paginateAppointments<T>(
  rows: T[],
  page: number,
  pageSize: number,
) {
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;
  return {
    page: safePage,
    totalPages,
    total: rows.length,
    items: rows.slice(start, start + pageSize),
  };
}

export function appointmentsForDate(
  rows: ConsoleAppointment[],
  dateKey: string,
) {
  return rows
    .filter((a) => a.appointmentDate === dateKey)
  .sort((a, b) => a.startTime.localeCompare(b.startTime));
}

export function isSameCalendarDay(a: string, b: string) {
  return a === b;
}

export function toDateKey(d: Date) {
  return format(d, "yyyy-MM-dd");
}

export function parseDateKey(key: string) {
  return parseISO(key);
}