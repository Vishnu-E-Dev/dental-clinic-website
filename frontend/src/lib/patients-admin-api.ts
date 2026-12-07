import { adminApiFetch, ApiClientError } from "@/lib/apiClient";
import type {
  ConsolePatient,
  ConsolePatientInput,
  PatientListQuery,
  PatientListResult,
  PatientStats,
} from "@/types/console-patient";
import type { ConsoleAppointment } from "@/types/console-appointment";

type ApiSuccess<T> = {
  success: true;
  data: T;
  meta?: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
    ready?: boolean;
  };
};

type ApiFailure = {
  success: false;
  message: string;
  errors?: Record<string, string[] | string>;
};

export class PatientsApiError extends Error {
  errors?: Record<string, string[] | string>;

  constructor(message: string, errors?: Record<string, string[] | string>) {
    super(message);
    this.name = "PatientsApiError";
    this.errors = errors;
  }
}

function toSearchParams(
  params?: Partial<PatientListQuery>,
): string {
  const query = new URLSearchParams();
  if (!params) return "";
  if (params.search) query.set("search", params.search);
  if (params.patientType) query.set("patientType", params.patientType);
  if (params.appointmentFilter) {
    query.set("appointmentFilter", params.appointmentFilter);
  }
  if (params.registeredFrom) query.set("registeredFrom", params.registeredFrom);
  if (params.registeredTo) query.set("registeredTo", params.registeredTo);
  if (params.includeArchived !== undefined) {
    query.set("includeArchived", String(params.includeArchived));
  }
  if (params.sort) query.set("sort", params.sort);
  if (params.page) query.set("page", String(params.page));
  if (params.pageSize) query.set("pageSize", String(params.pageSize));
  const encoded = query.toString();
  return encoded ? `?${encoded}` : "";
}

async function parseResponse<T>(response: Response): Promise<{
  data: T;
  meta?: ApiSuccess<T>["meta"];
}> {
  const json = (await response.json()) as ApiSuccess<T> | ApiFailure;
  if (!response.ok || !json.success) {
    const failure = json as ApiFailure;
    throw new PatientsApiError(
      failure.message || "Request failed",
      failure.errors,
    );
  }
  return {
    data: (json as ApiSuccess<T>).data,
    meta: (json as ApiSuccess<T>).meta,
  };
}

async function adminRequest<T>(
  path: string,
  init?: RequestInit,
): Promise<{ data: T; meta?: ApiSuccess<T>["meta"] }> {
  try {
    const response = await adminApiFetch(`/api/admin/patients${path}`, init);
    return parseResponse<T>(response);
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw new PatientsApiError(error.message, error.errors);
    }
    throw error;
  }
}

const EXPORT_PAGE_SIZE = 100;

export async function fetchAdminPatients(
  params?: Partial<PatientListQuery>,
): Promise<PatientListResult> {
  const { data, meta } = await adminRequest<ConsolePatient[]>(
    toSearchParams(params),
  );
  return {
    items: data,
    meta: meta ?? {
      page: params?.page ?? 1,
      pageSize: params?.pageSize ?? data.length,
      total: data.length,
      totalPages: 1,
    },
  };
}

/** Loads every patient matching the list filters (respects backend page size cap). */
export async function fetchAllAdminPatients(
  params: Omit<Partial<PatientListQuery>, "page" | "pageSize">,
): Promise<ConsolePatient[]> {
  const first = await fetchAdminPatients({
    ...params,
    page: 1,
    pageSize: EXPORT_PAGE_SIZE,
  });
  const all = [...first.items];
  const totalPages = first.meta.totalPages;

  for (let page = 2; page <= totalPages; page += 1) {
    const next = await fetchAdminPatients({
      ...params,
      page,
      pageSize: EXPORT_PAGE_SIZE,
    });
    all.push(...next.items);
  }

  return all;
}

export async function fetchAdminPatientStats() {
  const { data } = await adminRequest<PatientStats>("/stats");
  return data;
}

export async function fetchAdminPatientById(id: string) {
  const { data } = await adminRequest<ConsolePatient>(`/${id}`);
  return data;
}

export async function fetchAdminPatientAppointments(id: string) {
  const { data } = await adminRequest<ConsoleAppointment[]>(
    `/${id}/appointments`,
  );
  return data;
}

export async function createAdminPatient(input: ConsolePatientInput) {
  const { data } = await adminRequest<ConsolePatient>("", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return data;
}

export async function updateAdminPatient(
  id: string,
  input: Partial<ConsolePatientInput>,
) {
  const { data } = await adminRequest<ConsolePatient>(`/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
  return data;
}

export async function archiveAdminPatient(id: string) {
  const { data } = await adminRequest<ConsolePatient>(`/${id}/archive`, {
    method: "PATCH",
  });
  return data;
}

export async function restoreAdminPatient(id: string) {
  const { data } = await adminRequest<ConsolePatient>(`/${id}/restore`, {
    method: "PATCH",
  });
  return data;
}

export async function deleteAdminPatient(id: string) {
  await adminRequest<{ deleted: boolean }>(`/${id}`, { method: "DELETE" });
}

export async function checkAdminPatientDuplicate(input: {
  phoneCountryCode?: string;
  phone?: string;
  email?: string;
  excludeId?: string;
}) {
  const query = new URLSearchParams();
  if (input.phoneCountryCode) query.set("phoneCountryCode", input.phoneCountryCode);
  if (input.phone) query.set("phone", input.phone);
  if (input.email) query.set("email", input.email);
  if (input.excludeId) query.set("excludeId", input.excludeId);
  const { data } = await adminRequest<{
    duplicate: boolean;
    existingId?: string;
    patientId?: string;
    fullName?: string;
    archived?: boolean;
  }>(`/check-duplicate?${query.toString()}`);
  return data;
}