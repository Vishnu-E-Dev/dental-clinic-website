"use client";

import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/queryKeys";
import type { DoctorProfile } from "@/types/home";

type PublicDoctorsEnvelope = {
  success: boolean;
  data?: DoctorProfile[];
  message?: string;
};

type PublicDoctorEnvelope = {
  success: boolean;
  data?: DoctorProfile;
  message?: string;
};

async function fetchPublicDoctorsList(params?: {
  homepage?: boolean;
  limit?: number;
}) {
  const search = new URLSearchParams();
  if (params?.homepage) search.set("homepage", "true");
  if (params?.limit) search.set("limit", String(params.limit));
  const suffix = search.toString() ? `?${search}` : "";
  const response = await fetch(`/api/public/doctors${suffix}`, {
    credentials: "same-origin",
  });
  const body = (await response.json()) as PublicDoctorsEnvelope;
  if (!response.ok || !body.success || !body.data) {
    throw new Error(body.message || "Failed to load doctors");
  }
  return body.data;
}

async function fetchPublicDoctorBySlug(slug: string) {
  const response = await fetch(`/api/public/doctors/${encodeURIComponent(slug)}`, {
    credentials: "same-origin",
  });
  const body = (await response.json()) as PublicDoctorEnvelope;
  if (!response.ok || !body.success || !body.data) {
    throw new Error(body.message || "Doctor not found");
  }
  return body.data;
}

export function usePublicDoctorsQuery(params?: {
  homepage?: boolean;
  limit?: number;
  initialData?: DoctorProfile[];
}) {
  const { initialData, ...queryParams } = params ?? {};
  return useQuery({
    queryKey: queryKeys.publicDoctors.list(queryParams),
    queryFn: () => fetchPublicDoctorsList(queryParams),
    staleTime: 60_000,
    gcTime: 10 * 60_000,
    initialData,
  });
}

export function usePublicDoctorQuery(
  slug: string,
  options?: { initialData?: DoctorProfile; enabled?: boolean },
) {
  return useQuery({
    queryKey: queryKeys.publicDoctors.detail(slug),
    queryFn: () => fetchPublicDoctorBySlug(slug),
    enabled: Boolean(slug) && (options?.enabled ?? true),
    staleTime: 60_000,
    initialData: options?.initialData,
  });
}