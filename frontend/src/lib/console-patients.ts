import { initialsFromName } from "@/lib/console-doctors";
import {
  encodePatientExport,
  encodePatientExportCsv,
  type PatientExportFormat,
} from "@/lib/patient-export-formats";
import type {
  ConsolePatient,
  PatientListFilters,
  PatientListQuery,
  PatientSortKey,
} from "@/types/console-patient";

export { initialsFromName as patientInitials };

export function formatPatientPhone(patient: ConsolePatient) {
  return `${patient.phoneCountryCode} ${patient.phone}`.trim();
}

export function filterAndSortPatients(
  rows: ConsolePatient[],
  filters: PatientListFilters,
  sort: PatientSortKey,
) {
  const q = filters.search.trim().toLowerCase();

  let list = rows.filter((row) => {
    if (!filters.includeArchived && row.archived) return false;
    if (filters.patientType !== "all" && row.patientType !== filters.patientType) {
      return false;
    }
    if (filters.registeredFrom && row.registeredAt < filters.registeredFrom) {
      return false;
    }
    if (filters.registeredTo && row.registeredAt > filters.registeredTo) {
      return false;
    }
    if (filters.appointmentFilter === "upcoming" && row.stats.upcoming <= 0) {
      return false;
    }
    if (filters.appointmentFilter === "completed" && row.stats.completed <= 0) {
      return false;
    }
    if (filters.appointmentFilter === "none" && row.stats.total > 0) {
      return false;
    }
    if (!q) return true;
    const hay = [
      row.patientId,
      row.fullName,
      row.phone,
      row.email,
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });

  list = [...list].sort((a, b) => {
    switch (sort) {
      case "name-desc":
        return b.fullName.localeCompare(a.fullName);
      case "name-asc":
        return a.fullName.localeCompare(b.fullName);
      case "appointments-desc":
        return b.stats.total - a.stats.total;
      case "registered-desc":
      default:
        return b.registeredAt.localeCompare(a.registeredAt);
    }
  });

  return list;
}

export function patientsToCsv(rows: ConsolePatient[]) {
  return encodePatientExportCsv(rows).content;
}

export type PatientExportFilters = PatientListFilters & {
  sort: PatientSortKey;
};

export async function loadPatientsForExport(options: {
  filters: PatientExportFilters;
  selectedIds?: string[];
  fetchAll: (
    params: Omit<Partial<PatientListQuery>, "page" | "pageSize">,
  ) => Promise<ConsolePatient[]>;
  fetchById?: (id: string) => Promise<ConsolePatient>;
}): Promise<{
  rows: ConsolePatient[];
  scope: "selected" | "filtered";
}> {
  if (options.selectedIds && options.selectedIds.length > 0) {
    if (!options.fetchById) {
      throw new Error("fetchById is required for selected export");
    }
    const uniqueIds = Array.from(new Set(options.selectedIds));
    const loaded = await Promise.all(
      uniqueIds.map((id) => options.fetchById!(id)),
    );
    const order = new Map(uniqueIds.map((id, index) => [id, index]));
    const rows = loaded.sort(
      (a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0),
    );
    return { rows, scope: "selected" };
  }

  const rows = await options.fetchAll({
    search: options.filters.search,
    patientType: options.filters.patientType,
    appointmentFilter: options.filters.appointmentFilter,
    registeredFrom: options.filters.registeredFrom,
    registeredTo: options.filters.registeredTo,
    includeArchived: options.filters.includeArchived,
    sort: options.filters.sort,
  });

  return { rows, scope: "filtered" };
}

export async function exportPatientsData(options: {
  format: PatientExportFormat;
  filters: PatientExportFilters;
  selectedIds?: string[];
  fetchAll: (
    params: Omit<Partial<PatientListQuery>, "page" | "pageSize">,
  ) => Promise<ConsolePatient[]>;
  fetchById?: (id: string) => Promise<ConsolePatient>;
}) {
  const { rows, scope } = await loadPatientsForExport(options);
  const encoded = encodePatientExport(rows, options.format);
  return {
    ...encoded,
    count: rows.length,
    scope,
  };
}

/** @deprecated Use exportPatientsData */
export async function exportPatientsCsv(
  options: Parameters<typeof exportPatientsData>[0],
) {
  const result = await exportPatientsData({ ...options, format: "csv" });
  return {
    csv: result.content,
    count: result.count,
    scope: result.scope,
  };
}

export function paginatePatients<T>(rows: T[], page: number, pageSize: number) {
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