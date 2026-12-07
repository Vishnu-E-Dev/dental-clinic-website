"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/components/auth/auth-provider";
import { fetchAdminDoctors } from "@/lib/doctors-admin-api";
import { writeDoctorsListCache } from "@/lib/doctors-cache";
import { queryKeys } from "@/lib/queryKeys";

/** Warm the doctors list cache as soon as the admin session is ready. */
export function DoctorsPrefetch() {
  const { isAuthenticated, loading } = useAuth();
  const client = useQueryClient();

  useEffect(() => {
    if (loading || !isAuthenticated) return;

    void client.prefetchQuery({
      queryKey: queryKeys.doctors.list(),
      queryFn: async () => {
        const data = await fetchAdminDoctors();
        writeDoctorsListCache(data);
        return data;
      },
      staleTime: 60_000,
    });
  }, [client, isAuthenticated, loading]);

  return null;
}
