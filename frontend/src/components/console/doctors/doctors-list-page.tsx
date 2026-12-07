"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  LayoutList,
  Plus,
  RefreshCw,
  Search,
  Stethoscope,
  UserCheck,
  UserX,
  Layers,
  Trash2,
} from "lucide-react";
import { DoctorDeleteDialog } from "@/components/console/doctors/doctor-delete-dialog";
import { DoctorStatusConfirmDialog } from "@/components/console/doctors/doctor-status-dialog";
import { DoctorsGrid } from "@/components/console/doctors/doctors-grid";
import { DoctorsTable } from "@/components/console/doctors/doctors-table";
import { useDoctorsStore } from "@/components/console/doctors/doctors-store";
import { KpiCard } from "@/components/console/dashboard/kpi-card";
import { adminToast } from "@/components/providers/admin-toaster";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { consoleRoutes } from "@/config/console-routes";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import {
  computeDoctorStats,
  filterAndSortDoctors,
  paginateDoctors,
} from "@/lib/console-doctors";
import { cn } from "@/lib/utils";
import { useDoctorsListUi } from "@/stores/adminUI.store";
import type {
  ConsoleDoctor,
  DoctorSortKey,
  DoctorStatusFilter,
} from "@/types/console-doctor";

const PAGE_SIZE = 8; // grid: 4 cards per row × 2 rows on xl

export function DoctorsListPage() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const {
    doctors,
    stats: remoteStats,
    loading,
    refreshing,
    error,
    refresh,
    deleteDoctor,
    deleteMany,
    toggleActive,
    setActiveMany,
  } = useDoctorsStore();

  const {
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
  } = useDoctorsListUi();

  const delayedSearch = useDebouncedValue(search, 300);

  useEffect(() => {
    if (delayedSearch !== debouncedSearch) {
      setDoctorsDebouncedSearch(delayedSearch);
    }
  }, [delayedSearch, debouncedSearch, setDoctorsDebouncedSearch]);

  const selectedIdSet = useMemo(() => new Set(selectedIds), [selectedIds]);
  const [statusTarget, setStatusTarget] = useState<ConsoleDoctor | null>(null);
  const [statusLoading, setStatusLoading] = useState(false);

  const deleteTarget = useMemo(
    () =>
      deleteTargetId
        ? (doctors.find((doctor) => doctor.id === deleteTargetId) ?? null)
        : null,
    [deleteTargetId, doctors],
  );

  const stats = useMemo(
    () => remoteStats ?? computeDoctorStats(doctors),
    [remoteStats, doctors],
  );

  const specialtyOptions = useMemo(
    () =>
      Array.from(new Set(doctors.map((doctor) => doctor.specialty))).sort(),
    [doctors],
  );

  const filtered = useMemo(
    () =>
      filterAndSortDoctors(doctors, {
        search: debouncedSearch,
        specialty,
        status,
        sort,
      }),
    [doctors, debouncedSearch, specialty, status, sort],
  );

  const paged = useMemo(
    () => paginateDoctors(filtered, page, PAGE_SIZE),
    [filtered, page],
  );

  async function confirmToggleActive() {
    if (!statusTarget) return;
    setStatusLoading(true);
    try {
      const updated = await toggleActive(statusTarget.id);
      if (updated) {
        adminToast.success(
          updated.isActive
            ? `${updated.name} activated`
            : `${updated.name} deactivated`,
        );
      }
      setStatusTarget(null);
    } catch (err) {
      adminToast.error(err instanceof Error ? err.message : "Update failed");
    } finally {
      setStatusLoading(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      const deletedId = deleteTarget.id;
      await deleteDoctor(deletedId);
      if (selectedIds.includes(deletedId)) {
        toggleDoctorSelected(deletedId);
      }
      adminToast.success(`${deleteTarget.name} deleted`);
      setDeleteTargetId(null);
    } catch (err) {
      adminToast.error(err instanceof Error ? err.message : "Delete failed");
    }
  }

  async function confirmBulkDelete() {
    const ids = [...selectedIds];
    try {
      const count = await deleteMany(ids);
      clearDoctorSelection();
      setBulkDeleteOpen(false);
      adminToast.success(`Deleted ${count} doctor${count === 1 ? "" : "s"}`);
    } catch (err) {
      adminToast.error(err instanceof Error ? err.message : "Bulk delete failed");
    }
  }

  return (
    <div className="space-y-6">
      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-[1.5rem] border border-sky-100 bg-[linear-gradient(135deg,#0f2742_0%,#0b4f8a_48%,#176bce_100%)] p-6 text-white shadow-[0_20px_50px_rgb(15_39_66/0.18)] md:p-7"
      >
        <div
          className="pointer-events-none absolute -top-16 right-0 size-56 rounded-full bg-sky-300/20 blur-3xl"
          aria-hidden
        />
        <div className="relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-sky-100/85 uppercase">
              Clinic roster
            </p>
            <h1 className="font-heading mt-2 text-[clamp(1.7rem,3vw,2.2rem)] font-bold tracking-[-0.03em] text-white">
              Doctors Management
            </h1>
            <p className="mt-2 max-w-xl text-sm text-sky-50/90">
              Manage specialist profiles, availability, featured placement, and
              website display settings backed by MongoDB and Cloudinary.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => void refresh()}
              disabled={loading || refreshing}
              aria-label="Refresh doctors"
              title="Refresh"
              className="size-11 shrink-0 border-white/40 bg-white/10 text-white hover:bg-white/20 disabled:opacity-60"
            >
              <RefreshCw
                className={cn("size-4", refreshing && "animate-spin")}
                aria-hidden
              />
            </Button>
            <Button
              type="button"
              onClick={() => router.push(consoleRoutes.doctorsNew)}
              className="h-11 w-auto shrink-0 gap-1.5 rounded-lg border border-white/45 bg-white/12 px-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_8px_22px_rgb(0_0_0/0.12)] backdrop-blur-sm transition-all hover:border-white/70 hover:bg-white/22"
            >
              <Plus className="size-3.5 stroke-[2.5]" />
              Add Doctor
            </Button>
          </div>
        </div>
      </motion.section>

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}{" "}
          <button
            type="button"
            className="font-semibold underline"
            onClick={() => void refresh()}
          >
            Retry
          </button>
        </div>
      ) : null}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Total doctors"
          value={stats.total}
          hint="All profiles in console"
          icon={Stethoscope}
          accent="primary"
          delay={0.05}
        />
        <KpiCard
          label="Active doctors"
          value={stats.active}
          hint="Visible when published"
          icon={UserCheck}
          accent="success"
          delay={0.1}
        />
        <KpiCard
          label="Inactive doctors"
          value={stats.inactive}
          hint="Hidden from public feed"
          icon={UserX}
          accent="warning"
          delay={0.15}
        />
        <KpiCard
          label="Specializations"
          value={stats.specializations}
          hint="Unique clinical focuses"
          icon={Layers}
          accent="accent"
          delay={0.2}
        />
      </section>

      {loading ? (
        <div
          className="space-y-3 rounded-2xl border border-sky-100 bg-white/90 p-4 shadow-[0_10px_30px_rgb(15_39_66/0.04)]"
          aria-busy="true"
          aria-label="Loading doctors"
        >
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex animate-pulse items-center gap-3 rounded-xl bg-slate-50/80 px-3 py-3"
            >
              <div className="size-10 shrink-0 rounded-full bg-slate-200/80" />
              <div className="min-w-0 flex-1 space-y-2">
                <div className="h-3.5 w-1/3 rounded bg-slate-200/80" />
                <div className="h-3 w-1/2 rounded bg-slate-200/60" />
              </div>
              <div className="hidden h-3 w-16 rounded bg-slate-200/70 sm:block" />
            </div>
          ))}
        </div>
      ) : null}

      <section className="rounded-2xl border border-sky-100 bg-white/90 p-4 shadow-[0_10px_30px_rgb(15_39_66/0.04)] backdrop-blur-sm md:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
            <Input
              value={search}
              onChange={(event) => setDoctorsSearch(event.target.value)}
              placeholder="Search by name, specialty, qualification…"
              className="h-11 pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <select
              value={specialty}
              onChange={(event) => setDoctorsSpecialty(event.target.value)}
              className="h-11 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
            >
              <option value="all">All specializations</option>
              {specialtyOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <select
              value={status}
              onChange={(event) =>
                setDoctorsStatus(event.target.value as DoctorStatusFilter)
              }
              className="h-11 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
            >
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <select
              value={sort}
              onChange={(event) =>
                setDoctorsSort(event.target.value as DoctorSortKey)
              }
              className="h-11 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
            >
              <option value="created-desc">Newest added</option>
              <option value="updated-desc">Recently updated</option>
              <option value="updated-asc">Oldest updated</option>
              <option value="order-asc">Display order ↑</option>
              <option value="order-desc">Display order ↓</option>
              <option value="name-asc">Name A–Z</option>
              <option value="name-desc">Name Z–A</option>
              <option value="experience-desc">Experience ↓</option>
              <option value="experience-asc">Experience ↑</option>
            </select>
            <div className="inline-flex rounded-md border border-input p-1">
              <button
                type="button"
                onClick={() => setDoctorsView("table")}
                className={cn(
                  "inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-sm transition-colors",
                  view === "table"
                    ? "bg-[#0b4f8a] text-white"
                    : "text-slate-600 hover:bg-sky-50",
                )}
                aria-pressed={view === "table"}
              >
                <LayoutList className="size-3.5" />
                Table
              </button>
              <button
                type="button"
                onClick={() => setDoctorsView("grid")}
                className={cn(
                  "inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-sm transition-colors",
                  view === "grid"
                    ? "bg-[#0b4f8a] text-white"
                    : "text-slate-600 hover:bg-sky-50",
                )}
                aria-pressed={view === "grid"}
              >
                <Grid3X3 className="size-3.5" />
                Grid
              </button>
            </div>
          </div>
        </div>

        {selectedIds.length > 0 ? (
          <div className="mt-4 flex flex-col gap-3 rounded-xl border border-[#dbe7f5] bg-[linear-gradient(135deg,#eff6ff_0%,#f8fbff_55%,#ffffff_100%)] px-4 py-3 shadow-[0_10px_28px_rgb(37_99_235/0.08)] ring-1 ring-white/90 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-semibold text-[#0f2742]">
              <span className="font-bold text-[#176bce]">{selectedIds.length}</span>{" "}
              selected
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  void (async () => {
                    try {
                      const count = await setActiveMany(selectedIds, true);
                      adminToast.success(
                        `Activated ${count} doctor${count === 1 ? "" : "s"}`,
                      );
                    } catch (err) {
                      adminToast.error(
                        err instanceof Error ? err.message : "Update failed",
                      );
                    }
                  })();
                }}
                className="h-9 rounded-lg border-[#93c5fd] bg-white px-3.5 text-[#0b4f8a] shadow-[0_4px_14px_rgb(37_99_235/0.08)] hover:bg-[#eff6ff] hover:text-[#0b4f8a]"
              >
                <UserCheck className="size-3.5" />
                Activate
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  void (async () => {
                    try {
                      const count = await setActiveMany(selectedIds, false);
                      adminToast.success(
                        `Deactivated ${count} doctor${count === 1 ? "" : "s"}`,
                      );
                    } catch (err) {
                      adminToast.error(
                        err instanceof Error ? err.message : "Update failed",
                      );
                    }
                  })();
                }}
                className="h-9 rounded-lg border-[#cbd5e1] bg-white px-3.5 text-slate-700 shadow-[0_4px_14px_rgb(15_39_66/0.06)] hover:bg-slate-50"
              >
                <UserX className="size-3.5" />
                Deactivate
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={() => setBulkDeleteOpen(true)}
                className="h-9 rounded-lg border-0 bg-[linear-gradient(135deg,#ef4444_0%,#dc2626_55%,#b91c1c_100%)] px-3.5 text-white shadow-[0_6px_16px_rgb(220_38_38/0.28)] hover:brightness-105"
              >
                <Trash2 className="size-3.5" />
                Delete
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => clearDoctorSelection()}
                className="h-9 rounded-lg px-3 text-sm font-medium text-[#64748b] hover:bg-white/80 hover:text-[#0f2742]"
              >
                Clear
              </Button>
            </div>
          </div>
        ) : null}
      </section>

      {!loading && paged.items.length === 0 ? (
        <EmptyState
          hasFilters={Boolean(
            debouncedSearch || specialty !== "all" || status !== "all",
          )}
        />
      ) : null}

      {!loading && paged.items.length > 0 && view === "table" ? (
        <DoctorsTable
          doctors={paged.items}
          selectedIds={selectedIdSet}
          onToggleSelect={toggleDoctorSelected}
          onToggleSelectAll={() =>
            toggleDoctorsSelectAll(paged.items.map((doctor) => doctor.id))
          }
          onToggleActive={setStatusTarget}
          onDelete={(doctor) => setDeleteTargetId(doctor.id)}
        />
      ) : null}

      {!loading && paged.items.length > 0 && view === "grid" ? (
        <DoctorsGrid
          doctors={paged.items}
          selectedIds={selectedIdSet}
          onToggleSelect={toggleDoctorSelected}
          onToggleActive={setStatusTarget}
          onDelete={(doctor) => setDeleteTargetId(doctor.id)}
        />
      ) : null}

      {!loading && paged.totalPages > 1 ? (
        <div className="flex flex-col gap-3 rounded-xl border border-[#dbe7f5] bg-[linear-gradient(135deg,#ffffff_0%,#f8fbff_55%,#eff6ff_100%)] px-4 py-3 shadow-[0_8px_24px_rgb(37_99_235/0.07)] ring-1 ring-white/90 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#64748b]">
            Showing{" "}
            <span className="font-semibold tabular-nums text-[#0f2742]">
              {(paged.page - 1) * PAGE_SIZE + 1}–
              {Math.min(paged.page * PAGE_SIZE, paged.totalItems)}
            </span>{" "}
            of{" "}
            <span className="font-semibold tabular-nums text-[#0f2742]">
              {paged.totalItems}
            </span>
          </p>
          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={paged.page <= 1}
              onClick={() => setDoctorsPage(page - 1)}
              className="h-9 rounded-lg border-[#93c5fd] bg-white px-3 text-[#0b4f8a] shadow-[0_4px_12px_rgb(37_99_235/0.07)] hover:bg-[#eff6ff] hover:text-[#0b4f8a] disabled:border-[#e2ebf7] disabled:bg-[#f8fafc] disabled:text-[#94a3b8] disabled:opacity-100"
            >
              <ChevronLeft className="size-4" />
              Previous
            </Button>
            <span className="min-w-[4.75rem] rounded-lg border border-[#dbe7f5] bg-white px-3 py-1.5 text-center text-sm font-semibold tabular-nums text-[#176bce] shadow-sm">
              {paged.page} / {paged.totalPages}
            </span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={paged.page >= paged.totalPages}
              onClick={() => setDoctorsPage(page + 1)}
              className="h-9 rounded-lg border-[#93c5fd] bg-white px-3 text-[#0b4f8a] shadow-[0_4px_12px_rgb(37_99_235/0.07)] hover:bg-[#eff6ff] hover:text-[#0b4f8a] disabled:border-[#e2ebf7] disabled:bg-[#f8fafc] disabled:text-[#94a3b8] disabled:opacity-100"
            >
              Next
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      ) : null}

      <DoctorStatusConfirmDialog
        doctor={statusTarget}
        action={statusTarget?.isActive ? "deactivate" : "activate"}
        open={Boolean(statusTarget)}
        loading={statusLoading}
        onOpenChange={(open) => {
          if (!open) setStatusTarget(null);
        }}
        onConfirm={() => void confirmToggleActive()}
      />

      <DoctorDeleteDialog
        doctor={deleteTarget}
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTargetId(null);
        }}
        onConfirm={confirmDelete}
      />

      <DoctorDeleteDialog
        doctor={
          selectedIds.length > 0
            ? {
                id: "bulk",
                slug: "bulk",
                name: `${selectedIds.length} selected doctors`,
                designation: "Bulk action",
                qualification: "These profiles will be removed from the console list",
                specialty: "Multiple",
                experienceLabel: "",
                yearsExperience: 0,
                initials: String(selectedIds.length),
                shortBio: "",
                bio: "",
                philosophy: "",
                focusAreas: [],
                education: [],
                clinicalExpertise: [],
                certifications: [],
                achievements: [],
                languages: [],
                memberships: [],
                workingDays: [],
                consultationHours: "",
                availabilityNote: "",
                isAvailable: false,
                isFeatured: false,
                showOnHomepage: false,
                sortOrder: 0,
                isActive: true,
                publishStatus: "draft",
                metaTitle: "",
                metaDescription: "",
                ogImageSrc: "",
                imageSrc: "",
                imageAlt: "",
                additionalImages: [],
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
              }
            : null
        }
        open={bulkDeleteOpen}
        onOpenChange={setBulkDeleteOpen}
        onConfirm={confirmBulkDelete}
      />
    </div>
  );
}

function EmptyState({ hasFilters }: { hasFilters: boolean }) {
  return (
    <div className="rounded-2xl border border-dashed border-sky-200 bg-white px-6 py-16 text-center shadow-sm">
      <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-sky-50 text-[#0b4f8a]">
        <Stethoscope className="size-6" />
      </div>
      <h2 className="font-heading mt-4 text-xl font-semibold text-navy">
        {hasFilters ? "No doctors match your filters" : "No doctors yet"}
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        {hasFilters
          ? "Try clearing search or filters to see the full roster."
          : "Add your first specialist profile to start managing the clinic roster."}
      </p>
      {!hasFilters ? (
        <Button
          type="button"
          className="mt-5"
          render={<Link href={consoleRoutes.doctorsNew} />}
        >
          <Plus className="size-4" />
          Add Doctor
        </Button>
      ) : null}
    </div>
  );
}
