import { adminApiFetch, ApiClientError } from "@/lib/apiClient";
import type {
  AppointmentStats,
  ConsoleAppointment,
  ConsoleAppointmentInput,
} from "@/types/console-appointment";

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

export class AppointmentsApiError extends Error {
  errors?: Record<string, string[] | string>;

  constructor(message: string, errors?: Record<string, string[] | string>) {
    super(message);
    this.name = "AppointmentsApiError";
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
    throw new AppointmentsApiError(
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
    const response = await adminApiFetch(`/api/admin/appointments${path}`, init);
    return parseResponse<T>(response);
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw new AppointmentsApiError(error.message, error.errors);
    }
    throw error;
  }
}

export async function fetchAdminAppointments() {
  const { data } = await adminRequest<ConsoleAppointment[]>("?pageSize=100");
  return data;
}

export async function fetchAdminAppointmentStats() {
  const { data } = await adminRequest<AppointmentStats>("/stats");
  return data;
}

export async function fetchAdminAppointmentById(id: string) {
  const { data } = await adminRequest<ConsoleAppointment>(`/${id}`);
  return data;
}

export async function createAdminAppointment(input: ConsoleAppointmentInput) {
  const { data } = await adminRequest<ConsoleAppointment>("", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return data;
}

export async function updateAdminAppointment(
  id: string,
  input: Partial<ConsoleAppointmentInput>,
) {
  const { data } = await adminRequest<ConsoleAppointment>(`/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
  return data;
}

export async function setAdminAppointmentStatus(
  id: string,
  status: ConsoleAppointment["status"],
  note?: string,
) {
  const { data } = await adminRequest<ConsoleAppointment>(`/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status, note }),
  });
  return data;
}

export async function deleteAdminAppointment(id: string) {
  await adminRequest<{ id: string }>(`/${id}`, { method: "DELETE" });
  return id;
}

export async function deleteAdminAppointments(ids: string[]) {
  const { data } = await adminRequest<{ deleted: string[] }>("/bulk-delete", {
    method: "POST",
    body: JSON.stringify({ ids }),
  });
  return data.deleted;
}

export type AppointmentDashboardSnapshot = {
  stats: AppointmentStats;
  appointmentTrend: Array<{ label: string; appointments: number; date: string }>;
  statusDistribution: Array<{ name: string; value: number; color: string }>;
  treatmentPopularity: Array<{ name: string; value: number }>;
  upcomingAppointments: Array<{
    id: string;
    patient: string;
    doctor: string;
    treatment: string;
    time: string;
    status: string;
    appointmentDate: string;
    startTime: string;
  }>;
  calendarDays: Array<{ date: string; count: number }>;
};

export async function fetchAdminAppointmentDashboard() {
  const { data } = await adminRequest<AppointmentDashboardSnapshot>("/dashboard");
  return data;
}

export type AppointmentEmailNotification = {
  id: string;
  appointmentId: string;
  appointmentReference: string;
  type: string;
  toEmail: string;
  toName: string;
  subject: string;
  status: "queued" | "sending" | "sent" | "failed" | "skipped";
  attempts: number;
  maxAttempts: number;
  lastError: string;
  providerMessageId: string;
  scheduleFingerprint: string;
  sentAt: string | null;
  lastResentAt: string | null;
  nextRetryAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export async function fetchAppointmentEmails(appointmentId: string) {
  const { data } = await adminRequest<AppointmentEmailNotification[]>(
    `/${appointmentId}/emails`,
  );
  return data;
}

export async function resendAppointmentEmail(emailId: string) {
  const { data } = await adminRequest<AppointmentEmailNotification>(
    `/emails/${emailId}/resend`,
    { method: "POST" },
  );
  return data;
}
