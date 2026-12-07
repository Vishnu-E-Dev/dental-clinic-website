import { adminApiFetch, ApiClientError } from "@/lib/apiClient";
import type {
  DashboardRange,
  DashboardSnapshot,
} from "@/types/console-dashboard";

type ApiSuccess<T> = {
  success: true;
  data: T;
};

type ApiFailure = {
  success: false;
  message: string;
  errors?: Record<string, string[] | string>;
};

export class DashboardApiError extends Error {
  errors?: Record<string, string[] | string>;

  constructor(message: string, errors?: Record<string, string[] | string>) {
    super(message);
    this.name = "DashboardApiError";
    this.errors = errors;
  }
}

async function parseResponse<T>(response: Response): Promise<T> {
  const json = (await response.json()) as ApiSuccess<T> | ApiFailure;
  if (!response.ok || !json.success) {
    const failure = json as ApiFailure;
    throw new DashboardApiError(
      failure.message || "Request failed",
      failure.errors,
    );
  }
  return (json as ApiSuccess<T>).data;
}

export async function fetchAdminDashboard(range: DashboardRange = "7d") {
  try {
    const response = await adminApiFetch(
      `/api/admin/dashboard?range=${encodeURIComponent(range)}`,
    );
    return parseResponse<DashboardSnapshot>(response);
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw new DashboardApiError(error.message, error.errors);
    }
    throw error;
  }
}
