"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getBookingTreatments } from "@/features/booking/data/booking-treatments";
import { publicBookingRequestSchema } from "@/features/booking/schema";
import type {
  BookingSuccessPayload,
  DayAvailability,
} from "@/features/booking/types";
import { queryKeys } from "@/lib/queryKeys";
import { publicApiFetch, ApiClientError } from "@/lib/apiClient";
import type { DoctorProfile } from "@/types/home";
import { doctorMatchesTreatment } from "@/features/booking/lib/doctor-match";
import { getBookingTreatmentBySlug } from "@/features/booking/data/booking-treatments";

type ApiSuccess<T> = { success: true; data: T };
type ApiFailure = { success: false; message?: string };

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await publicApiFetch(path, init);
  const json = (await response.json()) as ApiSuccess<T> | ApiFailure | T;
  if (!response.ok) {
    const message =
      json && typeof json === "object" && "message" in json
        ? String((json as ApiFailure).message || "Request failed")
        : "Request failed";
    throw new ApiClientError(message, response.status);
  }
  if (json && typeof json === "object" && "success" in json) {
    const envelope = json as ApiSuccess<T> | ApiFailure;
    if (!envelope.success) {
      throw new ApiClientError(envelope.message || "Request failed", response.status);
    }
    return envelope.data;
  }
  return json as T;
}

export function useBookingTreatmentsQuery() {
  return useQuery({
    queryKey: queryKeys.booking.treatments(),
    queryFn: async () => getBookingTreatments(),
    staleTime: 60_000,
  });
}

export function useBookingDoctorsQuery(
  doctors: DoctorProfile[],
  treatmentSlug: string,
) {
  return useQuery({
    queryKey: queryKeys.booking.doctors(treatmentSlug || "all"),
    queryFn: async () => {
      const treatment = treatmentSlug
        ? getBookingTreatmentBySlug(treatmentSlug)
        : undefined;
      return doctors.filter((doctor) =>
        doctorMatchesTreatment(doctor, treatment),
      );
    },
    staleTime: 30_000,
  });
}

export function useMonthAvailabilityQuery(input: {
  year: number;
  monthIndex: number;
  doctorSlug: string | null;
  durationMinutes: number;
  enabled?: boolean;
}) {
  return useQuery({
    queryKey: queryKeys.booking.monthAvailability({
      year: input.year,
      monthIndex: input.monthIndex,
      doctorSlug: input.doctorSlug,
      durationMinutes: input.durationMinutes,
    }),
    queryFn: async () => {
      const params = new URLSearchParams({
        year: String(input.year),
        monthIndex: String(input.monthIndex),
        durationMinutes: String(input.durationMinutes),
      });
      if (input.doctorSlug) params.set("doctorSlug", input.doctorSlug);
      return fetchJson<Record<string, DayAvailability>>(
        `/api/public/appointments/availability/month?${params}`,
      );
    },
    enabled: input.enabled !== false,
    staleTime: 15_000,
  });
}

function clinicTodayIso() {
  const now = new Date();
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  return ist.toISOString().slice(0, 10);
}

export function useDayAvailabilityQuery(input: {
  date: string | null;
  doctorSlug: string | null;
  durationMinutes: number;
  excludeAppointmentId?: string | null;
}) {
  const isToday = Boolean(input.date && input.date === clinicTodayIso());
  return useQuery({
    queryKey: queryKeys.booking.dayAvailability({
      date: input.date ?? "",
      doctorSlug: input.doctorSlug,
      durationMinutes: input.durationMinutes,
      excludeAppointmentId: input.excludeAppointmentId ?? null,
    }),
    queryFn: async () => {
      const params = new URLSearchParams({
        date: input.date!,
        durationMinutes: String(input.durationMinutes),
      });
      if (input.doctorSlug) params.set("doctorSlug", input.doctorSlug);
      if (input.excludeAppointmentId) {
        params.set("excludeAppointmentId", input.excludeAppointmentId);
      }
      return fetchJson<DayAvailability>(
        `/api/public/appointments/availability?${params}`,
      );
    },
    enabled: Boolean(input.date),
    staleTime: isToday ? 15_000 : 30_000,
    // Keep today's grid current so past slots disappear as clock advances.
    refetchInterval: isToday ? 60_000 : false,
    refetchOnWindowFocus: true,
  });
}

export type PublicBookingPayload = {
  treatmentSlug: string;
  doctorSlug: string | null;
  appointmentDate: string;
  startTime: string;
  endTime: string;
  durationMinutes?: number;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  phoneCountryCode?: string;
  patientType?: "new" | "existing";
  bookingFor?: "self" | "someone_else";
  reasonForVisit?: string;
  patientNotes?: string;
};

type PublicBookingResponse = {
  ok?: boolean;
  id?: string;
  reference?: string;
  appointment?: { referenceId?: string; createdAt?: string };
  message?: string;
};

export function useSubmitBookingRequestMutation() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: async (
      payload: PublicBookingPayload,
    ): Promise<BookingSuccessPayload> => {
      const parsed = publicBookingRequestSchema.safeParse(payload);
      if (!parsed.success) {
        const first = parsed.error.issues[0]?.message;
        throw new ApiClientError(
          first || "Please complete the required appointment fields.",
          400,
        );
      }

      const response = await publicApiFetch("/api/appointments", {
        method: "POST",
        body: JSON.stringify(parsed.data),
      });
      const json = (await response.json()) as
        | (PublicBookingResponse & { success?: boolean; data?: PublicBookingResponse })
        | ApiFailure;

      if (!response.ok) {
        const message =
          json && typeof json === "object" && "message" in json
            ? String(json.message || "Unable to submit appointment request.")
            : "Unable to submit appointment request.";
        throw new ApiClientError(message, response.status);
      }

      const data =
        json && typeof json === "object" && "success" in json && json.success
          ? ((json as { data: PublicBookingResponse }).data ?? json)
          : (json as PublicBookingResponse);

      const reference =
        data.reference ||
        data.appointment?.referenceId ||
        data.id ||
        "PENDING";

      return {
        reference,
        submittedAt:
          data.appointment?.createdAt || new Date().toISOString(),
        treatmentSlug: payload.treatmentSlug,
        doctorSlug: payload.doctorSlug,
        appointmentDate: payload.appointmentDate,
        startTime: payload.startTime,
        endTime: payload.endTime,
        patientName: payload.patientName,
        patientPhone: payload.patientPhone,
        patientEmail: payload.patientEmail,
        isSimulated: false,
      };
    },
    onSuccess: () => {
      void client.invalidateQueries({ queryKey: queryKeys.booking.all });
      void client.invalidateQueries({ queryKey: queryKeys.appointments.all });
      void client.invalidateQueries({ queryKey: queryKeys.patients.all });
    },
  });
}
