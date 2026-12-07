"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  DoctorListView,
  DoctorSortKey,
  DoctorStatusFilter,
} from "@/types/console-doctor";

type DoctorsListUiState = {
  search: string;
  debouncedSearch: string;
  specialty: string;
  status: DoctorStatusFilter;
  sort: DoctorSortKey;
  view: DoctorListView;
  page: number;
  selectedIds: string[];
  deleteTargetId: string | null;
  bulkDeleteOpen: boolean;
};

type AdminUIState = {
  sidebarCollapsed: boolean;
  mobileNavOpen: boolean;
  doctors: DoctorsListUiState;
  toggleSidebarCollapsed: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setMobileNavOpen: (open: boolean) => void;
  openMobileNav: () => void;
  setDoctorsSearch: (search: string) => void;
  setDoctorsDebouncedSearch: (search: string) => void;
  setDoctorsSpecialty: (specialty: string) => void;
  setDoctorsStatus: (status: DoctorStatusFilter) => void;
  setDoctorsSort: (sort: DoctorSortKey) => void;
  setDoctorsView: (view: DoctorListView) => void;
  setDoctorsPage: (page: number) => void;
  resetDoctorsPage: () => void;
  toggleDoctorSelected: (id: string) => void;
  toggleDoctorsSelectAll: (pageIds: string[]) => void;
  clearDoctorSelection: () => void;
  setDeleteTargetId: (id: string | null) => void;
  setBulkDeleteOpen: (open: boolean) => void;
  resetDoctorsListUi: () => void;
  reset: () => void;
};

const defaultDoctorsList: DoctorsListUiState = {
  search: "",
  debouncedSearch: "",
  specialty: "all",
  status: "all",
  sort: "created-desc",
  view: "table",
  page: 1,
  selectedIds: [],
  deleteTargetId: null,
  bulkDeleteOpen: false,
};

export const useAdminUIStore = create<AdminUIState>()(
  persist(
    (set, get) => ({
      sidebarCollapsed: false,
      mobileNavOpen: false,
      doctors: { ...defaultDoctorsList },

      toggleSidebarCollapsed: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),

      setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
      openMobileNav: () => set({ mobileNavOpen: true }),

      setDoctorsSearch: (search) =>
        set((state) => ({
          doctors: { ...state.doctors, search },
        })),

      setDoctorsDebouncedSearch: (debouncedSearch) =>
        set((state) => ({
          doctors: { ...state.doctors, debouncedSearch, page: 1 },
        })),

      setDoctorsSpecialty: (specialty) =>
        set((state) => ({
          doctors: { ...state.doctors, specialty, page: 1 },
        })),

      setDoctorsStatus: (status) =>
        set((state) => ({
          doctors: { ...state.doctors, status, page: 1 },
        })),

      setDoctorsSort: (sort) =>
        set((state) => ({
          doctors: { ...state.doctors, sort, page: 1 },
        })),

      setDoctorsView: (view) =>
        set((state) => ({
          doctors: { ...state.doctors, view },
        })),

      setDoctorsPage: (page) =>
        set((state) => ({
          doctors: { ...state.doctors, page },
        })),

      resetDoctorsPage: () =>
        set((state) => ({
          doctors: { ...state.doctors, page: 1 },
        })),

      toggleDoctorSelected: (id) =>
        set((state) => {
          const has = state.doctors.selectedIds.includes(id);
          return {
            doctors: {
              ...state.doctors,
              selectedIds: has
                ? state.doctors.selectedIds.filter((x) => x !== id)
                : [...state.doctors.selectedIds, id],
            },
          };
        }),

      toggleDoctorsSelectAll: (pageIds) => {
        const { selectedIds } = get().doctors;
        const allSelected = pageIds.every((id) => selectedIds.includes(id));
        set((state) => ({
          doctors: {
            ...state.doctors,
            selectedIds: allSelected
              ? state.doctors.selectedIds.filter((id) => !pageIds.includes(id))
              : Array.from(new Set([...state.doctors.selectedIds, ...pageIds])),
          },
        }));
      },

      clearDoctorSelection: () =>
        set((state) => ({
          doctors: { ...state.doctors, selectedIds: [] },
        })),

      setDeleteTargetId: (id) =>
        set((state) => ({
          doctors: { ...state.doctors, deleteTargetId: id },
        })),

      setBulkDeleteOpen: (open) =>
        set((state) => ({
          doctors: { ...state.doctors, bulkDeleteOpen: open },
        })),

      resetDoctorsListUi: () =>
        set((state) => ({
          doctors: {
            ...defaultDoctorsList,
            view: state.doctors.view,
          },
        })),

      reset: () =>
        set({
          sidebarCollapsed: false,
          mobileNavOpen: false,
          doctors: { ...defaultDoctorsList },
        }),
    }),
    {
      name: "dc-admin-ui",
      storage: createJSONStorage(() => localStorage),
      version: 2,
      migrate: (persisted) => {
        const state = (persisted ?? {}) as Partial<AdminUIState>;
        return {
          ...state,
          doctors: {
            ...(state.doctors ?? {}),
            sort: "created-desc",
          },
        };
      },
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed,
        doctors: {
          view: state.doctors.view,
          sort: state.doctors.sort,
          specialty: state.doctors.specialty,
          status: state.doctors.status,
        },
      }),
      merge: (persisted, current) => {
        const p = persisted as Partial<AdminUIState> | undefined;
        return {
          ...current,
          ...p,
          doctors: {
            ...current.doctors,
            ...(p?.doctors ?? {}),
            search: "",
            debouncedSearch: "",
            page: 1,
            selectedIds: [],
            deleteTargetId: null,
            bulkDeleteOpen: false,
          },
        };
      },
    },
  ),
);

/** Selective subscription helper for doctors list UI slice (atomic selectors). */
export function useDoctorsListUi() {
  const search = useAdminUIStore((s) => s.doctors.search);
  const debouncedSearch = useAdminUIStore((s) => s.doctors.debouncedSearch);
  const specialty = useAdminUIStore((s) => s.doctors.specialty);
  const status = useAdminUIStore((s) => s.doctors.status);
  const sort = useAdminUIStore((s) => s.doctors.sort);
  const view = useAdminUIStore((s) => s.doctors.view);
  const page = useAdminUIStore((s) => s.doctors.page);
  const selectedIds = useAdminUIStore((s) => s.doctors.selectedIds);
  const deleteTargetId = useAdminUIStore((s) => s.doctors.deleteTargetId);
  const bulkDeleteOpen = useAdminUIStore((s) => s.doctors.bulkDeleteOpen);
  const setDoctorsSearch = useAdminUIStore((s) => s.setDoctorsSearch);
  const setDoctorsDebouncedSearch = useAdminUIStore(
    (s) => s.setDoctorsDebouncedSearch,
  );
  const setDoctorsSpecialty = useAdminUIStore((s) => s.setDoctorsSpecialty);
  const setDoctorsStatus = useAdminUIStore((s) => s.setDoctorsStatus);
  const setDoctorsSort = useAdminUIStore((s) => s.setDoctorsSort);
  const setDoctorsView = useAdminUIStore((s) => s.setDoctorsView);
  const setDoctorsPage = useAdminUIStore((s) => s.setDoctorsPage);
  const toggleDoctorSelected = useAdminUIStore((s) => s.toggleDoctorSelected);
  const toggleDoctorsSelectAll = useAdminUIStore(
    (s) => s.toggleDoctorsSelectAll,
  );
  const clearDoctorSelection = useAdminUIStore((s) => s.clearDoctorSelection);
  const setDeleteTargetId = useAdminUIStore((s) => s.setDeleteTargetId);
  const setBulkDeleteOpen = useAdminUIStore((s) => s.setBulkDeleteOpen);

  return {
    search,
    debouncedSearch,
    specialty,
    status,
    sort,
    view,
    page,
    selectedIds,
    deleteTargetId,
    bulkDeleteOpen,
    setDoctorsSearch,
    setDoctorsDebouncedSearch,
    setDoctorsSpecialty,
    setDoctorsStatus,
    setDoctorsSort,
    setDoctorsView,
    setDoctorsPage,
    toggleDoctorSelected,
    toggleDoctorsSelectAll,
    clearDoctorSelection,
    setDeleteTargetId,
    setBulkDeleteOpen,
  };
}
