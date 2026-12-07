"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { DashboardRange } from "@/types/console-dashboard";

type DashboardUIStore = {
  range: DashboardRange;
  setRange: (range: DashboardRange) => void;
};

export const useDashboardUIStore = create<DashboardUIStore>()(
  persist(
    (set) => ({
      range: "7d",
      setRange: (range) => set({ range }),
    }),
    {
      name: "dc-admin-dashboard-ui",
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({ range: state.range }),
    },
  ),
);
