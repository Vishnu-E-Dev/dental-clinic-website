"use client";

/**
 * Compatibility re-export.
 * Doctors server-state now lives in TanStack Query (`use-doctors-queries`).
 * UI preferences live in Zustand (`adminUI.store`).
 */
export { useDoctorsStore } from "@/hooks/use-doctors-queries";
