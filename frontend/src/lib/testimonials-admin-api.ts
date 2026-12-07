import { adminApiFetch, ApiClientError } from "@/lib/apiClient";
import type {
  ConsoleTestimonial,
  TestimonialMediaType,
  TestimonialSortKey,
  TestimonialStats,
  TestimonialStatus,
} from "@/types/console-testimonial";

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

export class TestimonialsApiError extends Error {
  errors?: Record<string, string[] | string>;

  constructor(message: string, errors?: Record<string, string[] | string>) {
    super(message);
    this.name = "TestimonialsApiError";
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
    throw new TestimonialsApiError(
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
    const response = await adminApiFetch(
      `/api/admin/testimonials${path}`,
      init,
    );
    return parseResponse<T>(response);
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw new TestimonialsApiError(error.message, error.errors);
    }
    throw error;
  }
}

export type TestimonialListQuery = {
  search: string;
  status: TestimonialStatus | "all";
  featured: "all" | "featured" | "standard";
  sort: TestimonialSortKey;
  page: number;
  pageSize: number;
};

export type ConsoleTestimonialInput = {
  patientName: string;
  treatment: string;
  quote: string;
  rating: number;
  imageSrc?: string;
  imagePublicId?: string;
  mediaType?: TestimonialMediaType;
  videoUrl?: string;
  featured?: boolean;
  status?: TestimonialStatus;
  consentGiven?: boolean;
  sortOrder?: number;
};

export async function fetchAdminTestimonials(params: TestimonialListQuery) {
  const search = new URLSearchParams({
    search: params.search || "",
    status: params.status,
    featured: params.featured,
    sort: params.sort,
    page: String(params.page),
    pageSize: String(params.pageSize),
  });
  return adminRequest<ConsoleTestimonial[]>(`?${search.toString()}`);
}

export async function fetchAdminTestimonialStats() {
  const result = await adminRequest<TestimonialStats>("/stats");
  return result.data;
}

export async function fetchAdminTestimonialById(id: string) {
  const result = await adminRequest<ConsoleTestimonial>(`/${id}`);
  return result.data;
}

export async function createAdminTestimonial(input: ConsoleTestimonialInput) {
  const result = await adminRequest<ConsoleTestimonial>("", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return result.data;
}

export async function updateAdminTestimonial(
  id: string,
  input: Partial<ConsoleTestimonialInput>,
) {
  const result = await adminRequest<ConsoleTestimonial>(`/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
  return result.data;
}

export async function deleteAdminTestimonial(id: string) {
  await adminRequest<{ deleted: boolean }>(`/${id}`, { method: "DELETE" });
}

export async function setAdminTestimonialStatus(
  id: string,
  status: TestimonialStatus,
) {
  const result = await adminRequest<ConsoleTestimonial>(`/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
  return result.data;
}

export async function setAdminTestimonialFeatured(
  id: string,
  featured: boolean,
) {
  const result = await adminRequest<ConsoleTestimonial>(`/${id}/featured`, {
    method: "PATCH",
    body: JSON.stringify({ featured }),
  });
  return result.data;
}

export async function uploadAdminTestimonialImage(file: File) {
  const form = new FormData();
  form.append("image", file);
  const result = await adminRequest<{
    url: string;
    storageKey: string;
    publicId: string;
    width?: number;
    height?: number;
  }>("/upload-image", {
    method: "POST",
    body: form,
  });
  return result.data;
}
