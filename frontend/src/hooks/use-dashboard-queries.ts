"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchAdminDashboard } from "@/lib/dashboard-admin-api";
import { queryKeys } from "@/lib/queryKeys";
import type { DashboardRange } from "@/types/console-dashboard";

export function useDashboardQuery(range: DashboardRange = "7d") {
  return useQuery({
    queryKey: queryKeys.dashboard.overview(range),
    queryFn: () => fetchAdminDashboard(range),
    staleTime: 15_000,
    placeholderData: (prev) => prev,
    refetchOnWindowFocus: true,
  });
}

export function invalidateDashboardCaches(
  client: ReturnType<typeof useQueryClient>,
) {
  void client.invalidateQueries({ queryKey: queryKeys.dashboard.all });
  void client.invalidateQueries({ queryKey: queryKeys.appointments.dashboard() });
}
