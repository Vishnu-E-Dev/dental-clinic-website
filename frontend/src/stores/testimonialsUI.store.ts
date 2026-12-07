"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  TestimonialSortKey,
  TestimonialStatus,
} from "@/types/console-testimonial";

type TestimonialsUiState = {
  search: string;
  debouncedSearch: string;
  status: TestimonialStatus | "all";
  featured: "all" | "featured" | "standard";
  sort: TestimonialSortKey;
  page: number;
  filtersOpen: boolean;
};

type TestimonialsUIStore = TestimonialsUiState & {
  setSearch: (v: string) => void;
  setDebouncedSearch: (v: string) => void;
  setStatus: (v: TestimonialStatus | "all") => void;
  setFeatured: (v: "all" | "featured" | "standard") => void;
  setSort: (v: TestimonialSortKey) => void;
  setPage: (v: number) => void;
  setFiltersOpen: (open: boolean) => void;
  resetFilters: () => void;
};

const defaultState: TestimonialsUiState = {
  search: "",
  debouncedSearch: "",
  status: "all",
  featured: "all",
  sort: "newest",
  page: 1,
  filtersOpen: false,
};

export const useTestimonialsUIStore = create<TestimonialsUIStore>()(
  persist(
    (set) => ({
      ...defaultState,
      setSearch: (search) => set({ search }),
      setDebouncedSearch: (debouncedSearch) =>
        set({ debouncedSearch, page: 1 }),
      setStatus: (status) => set({ status, page: 1 }),
      setFeatured: (featured) => set({ featured, page: 1 }),
      setSort: (sort) => set({ sort, page: 1 }),
      setPage: (page) => set({ page }),
      setFiltersOpen: (filtersOpen) => set({ filtersOpen }),
      resetFilters: () => set({ ...defaultState }),
    }),
    {
      name: "dc-admin-testimonials-ui",
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        status: state.status,
        featured: state.featured,
        sort: state.sort,
        filtersOpen: state.filtersOpen,
      }),
    },
  ),
);
