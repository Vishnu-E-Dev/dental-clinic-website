import { adminApiFetch, ApiClientError } from "@/lib/apiClient";
import type {
  ConsoleEnquiry,
  EnquiryListFilters,
  EnquiryStats,
  EnquiryStatus,
} from "@/types/console-enquiry";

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

export class EnquiriesApiError extends Error {
  errors?: Record<string, string[] | string>;

  constructor(message: string, errors?: Record<string, string[] | string>) {
    super(message);
    this.name = "EnquiriesApiError";
    this.errors = errors;
  }
}

async function parseResponse<T>(response: Response): Promise<{
  data: T;
  meta?: ApiSuccess<T>["meta"];
}> {
  const json = (await response.json()) as ApiSuccess<T> | ApiFailure;
  if (!response.ok || !json.success) {
    const failure = json as ApiFailure;
    throw new EnquiriesApiError(
      failure.message || "Request failed",
      failure.errors,
    );
  }
  return {
    data: (json as ApiSuccess<T>).data,
    meta: (json as ApiSuccess<T>).meta,
  };
}

async function adminRequest<T>(path: string, init?: RequestInit) {
  try {
    const response = await adminApiFetch(`/api/admin/enquiries${path}`, init);
    return parseResponse<T>(response);
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw new EnquiriesApiError(error.message, error.errors);
    }
    throw error;
  }
}

export type EnquiryListQuery = EnquiryListFilters & {
  page: number;
  pageSize: number;
};

export async function fetchAdminEnquiries(params: EnquiryListQuery) {
  const search = new URLSearchParams({
    search: params.search || "",
    status: params.status,
    inquiryType: params.inquiryType,
    source: params.source,
    sort: params.sort,
    page: String(params.page),
    pageSize: String(params.pageSize),
  });
  return adminRequest<ConsoleEnquiry[]>(`?${search.toString()}`);
}

export async function fetchAdminEnquiryStats() {
  const { data } = await adminRequest<EnquiryStats>("/stats");
  return data;
}

export async function fetchAdminEnquiryById(id: string) {
  const { data } = await adminRequest<ConsoleEnquiry>(`/${id}`);
  return data;
}

export async function updateAdminEnquiry(
  id: string,
  input: {
    status?: EnquiryStatus;
    internalNotes?: string;
    treatmentInterest?: string;
  },
) {
  const { data } = await adminRequest<ConsoleEnquiry>(`/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
  return data;
}

export async function setAdminEnquiryStatus(
  id: string,
  status: EnquiryStatus,
  note?: string,
) {
  const { data } = await adminRequest<ConsoleEnquiry>(`/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status, note }),
  });
  return data;
}

export async function replyAdminEnquiry(
  id: string,
  body: string,
  sendEmail = true,
) {
  const { data } = await adminRequest<ConsoleEnquiry>(`/${id}/reply`, {
    method: "POST",
    body: JSON.stringify({ body, sendEmail }),
  });
  return data;
}

export async function deleteAdminEnquiry(id: string) {
  await adminRequest<{ id: string }>(`/${id}`, { method: "DELETE" });
  return id;
}

export async function deleteAdminEnquiries(ids: string[]) {
  const { data } = await adminRequest<{ deleted: string[] }>("/bulk-delete", {
    method: "POST",
    body: JSON.stringify({ ids }),
  });
  return data.deleted;
}
