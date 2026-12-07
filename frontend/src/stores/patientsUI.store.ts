"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  PatientAppointmentFilter,
  PatientColumnKey,
  PatientSortKey,
  PatientTypeFilter,
  PatientsListView,
} from "@/types/console-patient";

type PatientsUiState = {
  search: string;
  debouncedSearch: string;
  patientType: PatientTypeFilter;
  appointmentFilter: PatientAppointmentFilter;
  registeredFrom: string;
  registeredTo: string;
  includeArchived: boolean;
  sort: PatientSortKey;
  view: PatientsListView;
  page: number;
  selectedIds: string[];
  filtersOpen: boolean;
  formOpen: boolean;
  editingId: string | null;
};

type PatientsUIStore = PatientsUiState & {
  setSearch: (v: string) => void;
  setDebouncedSearch: (v: string) => void;
  setPatientType: (v: PatientTypeFilter) => void;
  setAppointmentFilter: (v: PatientAppointmentFilter) => void;
  setRegisteredFrom: (v: string) => void;
  setRegisteredTo: (v: string) => void;
  setIncludeArchived: (v: boolean) => void;
  setSort: (v: PatientSortKey) => void;
  setView: (v: PatientsListView) => void;
  setPage: (v: number) => void;
  toggleSelected: (id: string) => void;
  toggleSelectAll: (pageIds: string[]) => void;
  clearSelection: () => void;
  setFiltersOpen: (open: boolean) => void;
  openEditForm: (id: string) => void;
  closeForm: () => void;
};

const defaultState: PatientsUiState = {
  search: "",
  debouncedSearch: "",
  patientType: "all",
  appointmentFilter: "all",
  registeredFrom: "",
  registeredTo: "",
  includeArchived: false,
  sort: "registered-desc",
  view: "table",
  page: 1,
  selectedIds: [],
  filtersOpen: false,
  formOpen: false,
  editingId: null,
};

export const usePatientsUIStore = create<PatientsUIStore>()(
  persist(
    (set, get) => ({
      ...defaultState,
      setSearch: (search) => set({ search }),
      setDebouncedSearch: (debouncedSearch) =>
        set({ debouncedSearch, page: 1 }),
      setPatientType: (patientType) => set({ patientType, page: 1 }),
      setAppointmentFilter: (appointmentFilter) =>
        set({ appointmentFilter, page: 1 }),
      setRegisteredFrom: (registeredFrom) => set({ registeredFrom, page: 1 }),
      setRegisteredTo: (registeredTo) => set({ registeredTo, page: 1 }),
      setIncludeArchived: (includeArchived) => set({ includeArchived, page: 1 }),
      setSort: (sort) => set({ sort, page: 1 }),
      setView: (view) => set({ view }),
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
      openEditForm: (id) => set({ formOpen: true, editingId: id }),
      closeForm: () => set({ formOpen: false, editingId: null }),
    }),
    {
      name: "dc-patients-ui",
      storage: createJSONStorage(() => localStorage),
      version: 2,
      migrate: (persisted) => {
        const state = (persisted ?? {}) as Partial<PatientsUIStore>;
        return { ...state, sort: "registered-desc" };
      },
      partialize: (s) => ({
        view: s.view,
        sort: s.sort,
        includeArchived: s.includeArchived,
      }),
      merge: (persisted, current) => ({
        ...current,
        ...(persisted as Partial<PatientsUIStore>),
        search: "",
        debouncedSearch: "",
        page: 1,
        selectedIds: [],
      }),
    },
  ),
);

export function usePatientsListUi() {
  const s = usePatientsUIStore;
  return {
    search: s((x) => x.search),
    debouncedSearch: s((x) => x.debouncedSearch),
    patientType: s((x) => x.patientType),
    appointmentFilter: s((x) => x.appointmentFilter),
    registeredFrom: s((x) => x.registeredFrom),
    registeredTo: s((x) => x.registeredTo),
    includeArchived: s((x) => x.includeArchived),
    sort: s((x) => x.sort),
    view: s((x) => x.view),
    page: s((x) => x.page),
    selectedIds: s((x) => x.selectedIds),
    filtersOpen: s((x) => x.filtersOpen),
    setSearch: s((x) => x.setSearch),
    setDebouncedSearch: s((x) => x.setDebouncedSearch),
    setPatientType: s((x) => x.setPatientType),
    setAppointmentFilter: s((x) => x.setAppointmentFilter),
    setRegisteredFrom: s((x) => x.setRegisteredFrom),
    setRegisteredTo: s((x) => x.setRegisteredTo),
    setIncludeArchived: s((x) => x.setIncludeArchived),
    setSort: s((x) => x.setSort),
    setView: s((x) => x.setView),
    setPage: s((x) => x.setPage),
    toggleSelected: s((x) => x.toggleSelected),
    toggleSelectAll: s((x) => x.toggleSelectAll),
    clearSelection: s((x) => x.clearSelection),
    setFiltersOpen: s((x) => x.setFiltersOpen),
    formOpen: s((x) => x.formOpen),
    editingId: s((x) => x.editingId),
    openEditForm: s((x) => x.openEditForm),
    closeForm: s((x) => x.closeForm),
  };
}