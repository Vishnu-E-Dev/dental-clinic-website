"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  AppointmentCalendarView,
  AppointmentColumnKey,
  AppointmentSortKey,
  AppointmentStatusFilter,
  AppointmentsListView,
} from "@/types/console-appointment";

type AppointmentsUiState = {
  search: string;
  debouncedSearch: string;
  doctorId: string;
  treatmentSlug: string;
  status: AppointmentStatusFilter;
  dateFrom: string;
  dateTo: string;
  todayOnly: boolean;
  sort: AppointmentSortKey;
  view: AppointmentsListView;
  calendarView: AppointmentCalendarView;
  calendarDate: string;
  page: number;
  selectedIds: string[];
  visibleColumns: AppointmentColumnKey[];
  detailId: string | null;
  formOpen: boolean;
  formMode: "create" | "edit" | "reschedule";
  editingId: string | null;
  formSeedDate: string | null;
  formSeedStartTime: string | null;
  formSeedPatientId: string | null;
  filtersOpen: boolean;
  calendarSidebarCollapsed: boolean;
};

type AppointmentsUIStore = AppointmentsUiState & {
  setSearch: (v: string) => void;
  setDebouncedSearch: (v: string) => void;
  setDoctorId: (v: string) => void;
  setTreatmentSlug: (v: string) => void;
  setStatus: (v: AppointmentStatusFilter) => void;
  setDateFrom: (v: string) => void;
  setDateTo: (v: string) => void;
  setTodayOnly: (v: boolean) => void;
  setSort: (v: AppointmentSortKey) => void;
  setView: (v: AppointmentsListView) => void;
  setCalendarView: (v: AppointmentCalendarView) => void;
  setCalendarDate: (v: string) => void;
  setPage: (v: number) => void;
  toggleSelected: (id: string) => void;
  toggleSelectAll: (pageIds: string[]) => void;
  clearSelection: () => void;
  setDetailId: (id: string | null) => void;
  openCreateForm: (seed?: {
    date?: string;
    startTime?: string;
    patientId?: string;
  }) => void;
  openEditForm: (id: string) => void;
  openRescheduleForm: (id: string) => void;
  closeForm: () => void;
  setFiltersOpen: (open: boolean) => void;
  toggleColumn: (key: AppointmentColumnKey) => void;
  setCalendarSidebarCollapsed: (v: boolean) => void;
};

const defaultColumns: AppointmentColumnKey[] = [
  "reference",
  "patient",
  "phone",
  "treatment",
  "doctor",
  "date",
  "time",
  "patientType",
  "source",
  "status",
  "created",
  "actions",
];

const defaultState: AppointmentsUiState = {
  search: "",
  debouncedSearch: "",
  doctorId: "all",
  treatmentSlug: "all",
  status: "all",
  dateFrom: "",
  dateTo: "",
  todayOnly: false,
  sort: "created-desc",
  view: "table",
  calendarView: "month",
  calendarDate: new Date().toISOString().slice(0, 10),
  page: 1,
  selectedIds: [],
  visibleColumns: defaultColumns,
  detailId: null,
  formOpen: false,
  formMode: "create",
  editingId: null,
  formSeedDate: null,
  formSeedStartTime: null,
  formSeedPatientId: null,
  filtersOpen: false,
  calendarSidebarCollapsed: false,
};

export const useAppointmentsUIStore = create<AppointmentsUIStore>()(
  persist(
    (set, get) => ({
      ...defaultState,

      setSearch: (search) => set({ search }),
      setDebouncedSearch: (debouncedSearch) =>
        set({ debouncedSearch, page: 1 }),
      setDoctorId: (doctorId) => set({ doctorId, page: 1 }),
      setTreatmentSlug: (treatmentSlug) => set({ treatmentSlug, page: 1 }),
      setStatus: (status) => set({ status, page: 1 }),
      setDateFrom: (dateFrom) => set({ dateFrom, page: 1 }),
      setDateTo: (dateTo) => set({ dateTo, page: 1 }),
      setTodayOnly: (todayOnly) => set({ todayOnly, page: 1 }),
      setSort: (sort) => set({ sort, page: 1 }),
      setView: (view) => set({ view }),
      setCalendarView: (calendarView) => set({ calendarView }),
      setCalendarDate: (calendarDate) => set({ calendarDate }),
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

      setDetailId: (detailId) => set({ detailId }),

      openCreateForm: (seed) =>
        set({
          formOpen: true,
          formMode: "create",
          editingId: null,
          formSeedDate: seed?.date ?? null,
          formSeedStartTime: seed?.startTime ?? null,
          formSeedPatientId: seed?.patientId ?? null,
        }),

      openEditForm: (id) =>
        set({
          formOpen: true,
          formMode: "edit",
          editingId: id,
          formSeedDate: null,
          formSeedStartTime: null,
        }),

      openRescheduleForm: (id) =>
        set({
          formOpen: true,
          formMode: "reschedule",
          editingId: id,
          formSeedDate: null,
          formSeedStartTime: null,
        }),

      closeForm: () =>
        set({
          formOpen: false,
          editingId: null,
          formSeedDate: null,
          formSeedStartTime: null,
          formSeedPatientId: null,
        }),

      toggleColumn: (key) =>
        set((s) => {
          const has = s.visibleColumns.includes(key);
          if (has && s.visibleColumns.length <= 5) return s;
          return {
            visibleColumns: has
              ? s.visibleColumns.filter((c) => c !== key)
              : [...s.visibleColumns, key],
          };
        }),

      setCalendarSidebarCollapsed: (calendarSidebarCollapsed) =>
        set({ calendarSidebarCollapsed }),
    }),
    {
      name: "dc-appointments-ui",
      storage: createJSONStorage(() => localStorage),
      version: 2,
      migrate: (persisted) => {
        const state = (persisted ?? {}) as Partial<AppointmentsUIStore>;
        return { ...state, sort: "created-desc" };
      },
      partialize: (s) => ({
        view: s.view,
        calendarView: s.calendarView,
        sort: s.sort,
        visibleColumns: s.visibleColumns,
        calendarSidebarCollapsed: s.calendarSidebarCollapsed,
      }),
      merge: (persisted, current) => ({
        ...current,
        ...(persisted as Partial<AppointmentsUIStore>),
        search: "",
        debouncedSearch: "",
        page: 1,
        selectedIds: [],
        detailId: null,
        formOpen: false,
        editingId: null,
      }),
    },
  ),
);

export function useAppointmentsListUi() {
  const s = useAppointmentsUIStore;
  return {
    search: s((x) => x.search),
    debouncedSearch: s((x) => x.debouncedSearch),
    doctorId: s((x) => x.doctorId),
    treatmentSlug: s((x) => x.treatmentSlug),
    status: s((x) => x.status),
    dateFrom: s((x) => x.dateFrom),
    dateTo: s((x) => x.dateTo),
    todayOnly: s((x) => x.todayOnly),
    sort: s((x) => x.sort),
    view: s((x) => x.view),
    calendarView: s((x) => x.calendarView),
    calendarDate: s((x) => x.calendarDate),
    page: s((x) => x.page),
    selectedIds: s((x) => x.selectedIds),
    visibleColumns: s((x) => x.visibleColumns),
    detailId: s((x) => x.detailId),
    formOpen: s((x) => x.formOpen),
    formMode: s((x) => x.formMode),
    editingId: s((x) => x.editingId),
    formSeedDate: s((x) => x.formSeedDate),
    formSeedStartTime: s((x) => x.formSeedStartTime),
    formSeedPatientId: s((x) => x.formSeedPatientId),
    filtersOpen: s((x) => x.filtersOpen),
    setSearch: s((x) => x.setSearch),
    setDebouncedSearch: s((x) => x.setDebouncedSearch),
    setDoctorId: s((x) => x.setDoctorId),
    setTreatmentSlug: s((x) => x.setTreatmentSlug),
    setStatus: s((x) => x.setStatus),
    setDateFrom: s((x) => x.setDateFrom),
    setDateTo: s((x) => x.setDateTo),
    setTodayOnly: s((x) => x.setTodayOnly),
    setSort: s((x) => x.setSort),
    setView: s((x) => x.setView),
    setCalendarView: s((x) => x.setCalendarView),
    setCalendarDate: s((x) => x.setCalendarDate),
    setPage: s((x) => x.setPage),
    toggleSelected: s((x) => x.toggleSelected),
    toggleSelectAll: s((x) => x.toggleSelectAll),
    clearSelection: s((x) => x.clearSelection),
    setDetailId: s((x) => x.setDetailId),
    openCreateForm: s((x) => x.openCreateForm),
    openEditForm: s((x) => x.openEditForm),
    openRescheduleForm: s((x) => x.openRescheduleForm),
    closeForm: s((x) => x.closeForm),
    setFiltersOpen: s((x) => x.setFiltersOpen),
    toggleColumn: s((x) => x.toggleColumn),
    calendarSidebarCollapsed: s((x) => x.calendarSidebarCollapsed),
    setCalendarSidebarCollapsed: s((x) => x.setCalendarSidebarCollapsed),
  };
}