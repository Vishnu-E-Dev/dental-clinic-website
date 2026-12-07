"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { BlogCategory } from "@/types/blog";
import type { BlogSortKey, BlogStatus } from "@/types/console-blog";

type BlogsUiState = {
  search: string;
  debouncedSearch: string;
  status: BlogStatus | "all";
  category: BlogCategory | "all";
  sort: BlogSortKey;
  page: number;
  filtersOpen: boolean;
};

type BlogsUIStore = BlogsUiState & {
  setSearch: (v: string) => void;
  setDebouncedSearch: (v: string) => void;
  setStatus: (v: BlogStatus | "all") => void;
  setCategory: (v: BlogCategory | "all") => void;
  setSort: (v: BlogSortKey) => void;
  setPage: (v: number) => void;
  setFiltersOpen: (open: boolean) => void;
  resetFilters: () => void;
};

const defaultState: BlogsUiState = {
  search: "",
  debouncedSearch: "",
  status: "all",
  category: "all",
  sort: "newest",
  page: 1,
  filtersOpen: false,
};

export const useBlogsUIStore = create<BlogsUIStore>()(
  persist(
    (set) => ({
      ...defaultState,
      setSearch: (search) => set({ search }),
      setDebouncedSearch: (debouncedSearch) =>
        set({ debouncedSearch, page: 1 }),
      setStatus: (status) => set({ status, page: 1 }),
      setCategory: (category) => set({ category, page: 1 }),
      setSort: (sort) => set({ sort, page: 1 }),
      setPage: (page) => set({ page }),
      setFiltersOpen: (filtersOpen) => set({ filtersOpen }),
      resetFilters: () => set({ ...defaultState }),
    }),
    {
      name: "dc-admin-blogs-ui",
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        status: state.status,
        category: state.category,
        sort: state.sort,
        filtersOpen: state.filtersOpen,
      }),
    },
  ),
);
