import { adminApiFetch, ApiClientError } from "@/lib/apiClient";
import type {
  ConsoleDoctor,
  ConsoleDoctorInput,
  DoctorStats,
} from "@/types/console-doctor";

type ApiSuccess<T> = {
  success: true;
  data: T;
  meta?: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
};

type ApiFailure = {
  success: false;
  message: string;
  errors?: Record<string, string[] | string>;
};

export class DoctorsApiError extends Error {
  errors?: Record<string, string[] | string>;

  constructor(message: string, errors?: Record<string, string[] | string>) {
    super(message);
    this.name = "DoctorsApiError";
    this.errors = errors;
  }
}

/** Always enabled — admin BFF proxies to Express. */
export function isDoctorsApiEnabled() {
  return true;
}

async function parseResponse<T>(response: Response): Promise<{
  data: T;
  meta?: ApiSuccess<T>["meta"];
}> {
  const json = (await response.json()) as ApiSuccess<T> | ApiFailure;
  if (!response.ok || !json.success) {
    const failure = json as ApiFailure;
    throw new DoctorsApiError(
      failure.message || "Request failed",
      failure.errors,
    );
  }
  return {
    data: (json as ApiSuccess<T>).data,
    meta: (json as ApiSuccess<T>).meta,
  };
}

async function adminRequest<T>(path: string, init?: RequestInit): Promise<T> {
  try {
    const response = await adminApiFetch(`/api/admin/doctors${path}`, init);
    const parsed = await parseResponse<T>(response);
    return parsed.data;
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw new DoctorsApiError(error.message, error.errors);
    }
    throw error;
  }
}

export async function fetchAdminDoctors() {
  return adminRequest<ConsoleDoctor[]>("?pageSize=100&sort=created-desc");
}

export async function fetchAdminDoctorStats() {
  return adminRequest<DoctorStats>("/stats");
}

export async function fetchAdminDoctorById(id: string) {
  return adminRequest<ConsoleDoctor>(`/${id}`);
}

export async function createAdminDoctor(input: ConsoleDoctorInput) {
  return adminRequest<ConsoleDoctor>("", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function updateAdminDoctor(id: string, input: ConsoleDoctorInput) {
  return adminRequest<ConsoleDoctor>(`/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export async function deleteAdminDoctor(id: string) {
  await adminRequest<{ deleted: boolean }>(`/${id}`, { method: "DELETE" });
}

export async function bulkDeleteAdminDoctors(ids: string[]) {
  return adminRequest<{ deleted: number }>("/bulk-delete", {
    method: "POST",
    body: JSON.stringify({ ids }),
  });
}

export async function toggleAdminDoctorActive(id: string, isActive: boolean) {
  return adminRequest<ConsoleDoctor>(`/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ isActive }),
  });
}

export async function setAdminDoctorsActive(ids: string[], isActive: boolean) {
  return adminRequest<{ updated: number }>("/bulk-status", {
    method: "POST",
    body: JSON.stringify({ ids, isActive }),
  });
}

export async function duplicateAdminDoctor(id: string) {
  return adminRequest<ConsoleDoctor>(`/${id}/duplicate`, { method: "POST" });
}

export async function publishAdminDoctor(
  id: string,
  publishStatus: "draft" | "published",
) {
  return adminRequest<ConsoleDoctor>(`/${id}/publish`, {
    method: "PATCH",
    body: JSON.stringify({ publishStatus }),
  });
}

export async function featureAdminDoctor(id: string, isFeatured: boolean) {
  return adminRequest<ConsoleDoctor>(`/${id}/featured`, {
    method: "PATCH",
    body: JSON.stringify({ isFeatured }),
  });
}

export async function uploadAdminDoctorImage(file: File) {
  const form = new FormData();
  form.append("image", file);
  return adminRequest<{
    url: string;
    storageKey: string;
    publicId: string;
    width?: number;
    height?: number;
  }>("/upload-image", {
    method: "POST",
    body: form,
  });
}