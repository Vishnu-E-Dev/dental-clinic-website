"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { InquiryType } from "@/lib/contact/schema";
import type {
  EnquirySortKey,
  EnquirySource,
  EnquiryStatus,
} from "@/types/console-enquiry";

type EnquiriesUiState = {
  search: string;
  debouncedSearch: string;
  status: EnquiryStatus | "all";
  inquiryType: InquiryType | "all";
  source: EnquirySource | "all";
  sort: EnquirySortKey;
  page: number;
  selectedIds: string[];
  filtersOpen: boolean;
};

type EnquiriesUIStore = EnquiriesUiState & {
  setSearch: (v: string) => void;
  setDebouncedSearch: (v: string) => void;
  setStatus: (v: EnquiryStatus | "all") => void;
  setInquiryType: (v: InquiryType | "all") => void;
  setSource: (v: EnquirySource | "all") => void;
  setSort: (v: EnquirySortKey) => void;
  setPage: (v: number) => void;
  toggleSelected: (id: string) => void;
  toggleSelectAll: (pageIds: string[]) => void;
  clearSelection: () => void;
  setFiltersOpen: (open: boolean) => void;
  resetFilters: () => void;
};

const defaultState: EnquiriesUiState = {
  search: "",
  debouncedSearch: "",
  status: "all",
  inquiryType: "all",
  source: "all",
  sort: "newest",
  page: 1,
  selectedIds: [],
  filtersOpen: false,
};

export const useEnquiriesUIStore = create<EnquiriesUIStore>()(
  persist(
    (set, get) => ({
      ...defaultState,
      setSearch: (search) => set({ search }),
      setDebouncedSearch: (debouncedSearch) =>
        set({ debouncedSearch, page: 1 }),
      setStatus: (status) => set({ status, page: 1 }),
      setInquiryType: (inquiryType) => set({ inquiryType, page: 1 }),
      setSource: (source) => set({ source, page: 1 }),
      setSort: (sort) => set({ sort, page: 1 }),
      setPage: (page) => set({ page }),
      setFiltersOpen: (filtersOpen) => set({ filtersOpen }),
      toggleSelected: (id) =>
        set((s) => ({
          selectedIds: s.selectedIds.includes(id)
            ? s.selectedIds.filter((x) => x !== id)
            : [...s.selectedIds, id],
        })),
      toggleSelectAll: (pageIds) => {
        const { selectedIds } = get();
        const all = pageIds.every((id) => selectedIds.includes(id));
        set({
          selectedIds: all
            ? selectedIds.filter((id) => !pageIds.includes(id))
            : Array.from(new Set([...selectedIds, ...pageIds])),
        });
      },
      clearSelection: () => set({ selectedIds: [] }),
      resetFilters: () =>
        set({
          search: "",
          debouncedSearch: "",
          status: "all",
          inquiryType: "all",
          source: "all",
          sort: "newest",
          page: 1,
        }),
    }),
    {
      name: "dc-enquiries-ui",
      storage: createJSONStorage(() => localStorage),
      version: 1,
      partialize: (s) => ({
        sort: s.sort,
        filtersOpen: s.filtersOpen,
      }),
      merge: (persisted, current) => ({
        ...current,
        ...(persisted as Partial<EnquiriesUIStore>),
        search: "",
        debouncedSearch: "",
        page: 1,
        selectedIds: [],
      }),
    },
  ),
);

export function useEnquiriesListUi() {
  const s = useEnquiriesUIStore;
  return {
    search: s((x) => x.search),
    debouncedSearch: s((x) => x.debouncedSearch),
    status: s((x) => x.status),
    inquiryType: s((x) => x.inquiryType),
    source: s((x) => x.source),
    sort: s((x) => x.sort),
    page: s((x) => x.page),
    selectedIds: s((x) => x.selectedIds),
    filtersOpen: s((x) => x.filtersOpen),
    setSearch: s((x) => x.setSearch),
    setDebouncedSearch: s((x) => x.setDebouncedSearch),
    setStatus: s((x) => x.setStatus),
    setInquiryType: s((x) => x.setInquiryType),
    setSource: s((x) => x.setSource),
    setSort: s((x) => x.setSort),
    setPage: s((x) => x.setPage),
    toggleSelected: s((x) => x.toggleSelected),
    toggleSelectAll: s((x) => x.toggleSelectAll),
    clearSelection: s((x) => x.clearSelection),
    setFiltersOpen: s((x) => x.setFiltersOpen),
    resetFilters: s((x) => x.resetFilters),
  };
}
