"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Plus,
  RefreshCw,
  Search,
  SlidersHorizontal,
  UserCheck,
  UserPlus,
  Users,
} from "lucide-react";
import {
  PatientStatusConfirmDialog,
  type PatientConfirmAction,
} from "@/components/console/patients/patient-archive-dialog";
import { PatientFormDialog } from "@/components/console/patients/patient-form-dialog";
import { PatientsTable } from "@/components/console/patients/patients-table";
import { KpiCard } from "@/components/console/dashboard/kpi-card";
import { adminToast } from "@/components/providers/admin-toaster";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { consoleRoutes } from "@/config/console-routes";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import {
  usePatientMutations,
  usePatientStatsQuery,
  usePatientsListQuery,
} from "@/hooks/use-patients-queries";
import { exportPatientsData } from "@/lib/console-patients";
import { downloadTextFile, exportFilename } from "@/lib/download-export";
import {
  PATIENT_EXPORT_FORMATS,
  type PatientExportFormat,
} from "@/lib/patient-export-formats";
import {
  fetchAdminPatientById,
  fetchAllAdminPatients,
} from "@/lib/patients-admin-api";
import { cn } from "@/lib/utils";
import { usePatientsListUi } from "@/stores/patientsUI.store";
import type { ConsolePatient } from "@/types/console-patient";

const PAGE_SIZE = 10;

export function PatientsListPage() {
  const reduceMotion = useReducedMotion();
  const {
    search,
    debouncedSearch,
    patientType,
    appointmentFilter,
    registeredFrom,
    registeredTo,
    includeArchived,
    sort,
    page,
    selectedIds,
    filtersOpen,
    setSearch,
    setDebouncedSearch,
    setPatientType,
    setAppointmentFilter,
    setRegisteredFrom,
    setRegisteredTo,
    setIncludeArchived,
    setSort,
    setPage,
    toggleSelected,
    toggleSelectAll,
    setFiltersOpen,
  } = usePatientsListUi();

  const delayedSearch = useDebouncedValue(search, 300);
  useEffect(() => {
    if (delayedSearch !== debouncedSearch) setDebouncedSearch(delayedSearch);
  }, [delayedSearch, debouncedSearch, setDebouncedSearch]);

  const listParams = useMemo(
    () => ({
      search: debouncedSearch,
      patientType,
      appointmentFilter,
      registeredFrom: registeredFrom || null,
      registeredTo: registeredTo || null,
      includeArchived,
      sort,
      page,
      pageSize: PAGE_SIZE,
    }),
    [
      debouncedSearch,
      patientType,
      appointmentFilter,
      registeredFrom,
      registeredTo,
      includeArchived,
      sort,
      page,
    ],
  );

  const listQuery = usePatientsListQuery(listParams);
  const statsQuery = usePatientStatsQuery();
  const { archive, restore, remove } = usePatientMutations();
  const patients = listQuery.data?.items ?? [];
  const meta = listQuery.data?.meta;
  const stats = statsQuery.data;
  const loading = listQuery.isPending && !listQuery.data;
  const refreshing = listQuery.isFetching && Boolean(listQuery.data);
  const error = listQuery.error;

  const refresh = () => {
    void listQuery.refetch();
    void statsQuery.refetch();
  };

  const [confirmTarget, setConfirmTarget] = useState<{
    patient: ConsolePatient;
    action: PatientConfirmAction;
  } | null>(null);
  const [exporting, setExporting] = useState(false);
  const [exportFormat, setExportFormat] = useState<PatientExportFormat>("csv");

  const selectedIdSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  useEffect(() => {
    if (meta && page > meta.totalPages) setPage(meta.totalPages);
  }, [meta, page, setPage]);

  const kpi = stats ?? {
    total: 0,
    newPatients: 0,
    returning: 0,
    withUpcoming: 0,
    withCompleted: 0,
    archived: 0,
  };

  async function confirmStatusChange() {
    if (!confirmTarget) return;
    const { patient, action } = confirmTarget;
    try {
      if (action === "archive") {
        await archive.mutateAsync(patient.id);
        adminToast.success(`${patient.fullName} archived`);
      } else if (action === "restore") {
        await restore.mutateAsync(patient.id);
        adminToast.success(`${patient.fullName} restored`);
      } else {
        await remove.mutateAsync(patient.id);
        adminToast.success(`${patient.fullName} deleted`);
      }
      setConfirmTarget(null);
    } catch (e) {
      adminToast.error(e instanceof Error ? e.message : "Action failed");
    }
  }

  async function exportPatients() {
    try {
      setExporting(true);
      const exportingSelection = selectedIds.length > 0;
      const { content, mimeType, extension, useBom, count, scope } =
        await exportPatientsData({
          format: exportFormat,
          filters: {
            search: listParams.search,
            patientType: listParams.patientType,
            appointmentFilter: listParams.appointmentFilter,
            registeredFrom: listParams.registeredFrom,
            registeredTo: listParams.registeredTo,
            includeArchived: listParams.includeArchived,
            sort: listParams.sort,
          },
          selectedIds: exportingSelection ? selectedIds : undefined,
          fetchAll: fetchAllAdminPatients,
          fetchById: fetchAdminPatientById,
        });
      if (count === 0) {
        adminToast.message(
          exportingSelection
            ? "No selected patients match the current export."
            : "No patients match the current filters.",
        );
        return;
      }
      const baseName = scope === "selected" ? "patients-selected" : "patients";
      const filename = exportFilename(baseName, extension);
      downloadTextFile(content, filename, mimeType, { bom: useBom });
      const formatLabel =
        PATIENT_EXPORT_FORMATS.find((f) => f.value === exportFormat)?.label ??
        "file";
      adminToast.success(
        scope === "selected"
          ? `Exported ${count} selected patient${count === 1 ? "" : "s"} (${formatLabel})`
          : `Exported ${count} patient${count === 1 ? "" : "s"} (${formatLabel})`,
      );
    } catch (e) {
      adminToast.error(e instanceof Error ? e.message : "Export failed");
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="space-y-6">
      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[1.5rem] border border-sky-100 bg-[linear-gradient(135deg,#0f2742_0%,#0b4f8a_48%,#176bce_100%)] p-6 text-white shadow-[0_20px_50px_rgb(15_39_66/0.18)] md:p-7"
      >
        <div className="relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-sky-100/85 uppercase">
              Patient registry
            </p>
            <h1 className="font-heading mt-2 text-[clamp(1.7rem,3vw,2.2rem)] font-bold tracking-[-0.03em] text-white">
              Patient Management
            </h1>
            <p className="mt-2 max-w-xl text-sm text-sky-50/90">
              Track patients collected from website bookings and admin scheduling.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => void refresh()}
              disabled={loading || refreshing}
              className="size-11 border-white/40 bg-white/10 text-white hover:bg-white/20"
            >
              <RefreshCw className={cn("size-4", refreshing && "animate-spin")} />
            </Button>
            <Button
              className="h-11 gap-1.5 rounded-lg border border-white/45 bg-white/12 px-3 text-sm font-semibold text-white hover:bg-white/20"
              render={<Link href={consoleRoutes.patientsAdd} />}
            >
              <Plus className="size-3.5" />
              Add patient
            </Button>
          </div>
        </div>
      </motion.section>

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error instanceof Error ? error.message : "Failed to load patients."}{" "}
          <button type="button" className="underline" onClick={() => void refresh()}>
            Retry
          </button>
        </div>
      ) : null}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <KpiCard label="Total patients" value={kpi.total} hint="Active + archived" icon={Users} />
        <KpiCard label="New patients" value={kpi.newPatients} hint="Marked as new" icon={UserPlus} accent="accent" delay={0.05} />
        <KpiCard label="Returning" value={kpi.returning} hint="Existing patient type" icon={UserCheck} accent="success" delay={0.1} />
        <KpiCard label="Upcoming visits" value={kpi.withUpcoming} hint="Has future appointment" icon={Users} accent="primary" delay={0.15} />
        <KpiCard label="Completed care" value={kpi.withCompleted} hint="Finished visits" icon={UserCheck} accent="success" delay={0.2} />
      </section>

      <section className="rounded-2xl border border-sky-100 bg-white/90 p-3 md:p-4">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-slate-400" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone, email, patient ID…"
              className="h-9 pl-8 text-xs md:text-sm"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 rounded-full gap-1 px-3 text-xs"
              onClick={() => setFiltersOpen(!filtersOpen)}
            >
              <SlidersHorizontal className="size-3.5" />
              Filters
            </Button>
            <div className="flex h-8 items-center rounded-full border border-input bg-white px-0.5 shadow-[0_2px_8px_rgb(15_39_66/0.04)]">
              <label htmlFor="patient-export-format" className="sr-only">
                Export format
              </label>
              <select
                id="patient-export-format"
                value={exportFormat}
                onChange={(e) =>
                  setExportFormat(e.target.value as PatientExportFormat)
                }
                disabled={exporting}
                className="h-7 max-w-[7.25rem] truncate rounded-full border-0 bg-transparent pl-2.5 pr-6 text-xs font-medium text-slate-600 outline-none focus-visible:ring-2 focus-visible:ring-sky-200 sm:max-w-[8.5rem]"
              >
                {PATIENT_EXPORT_FORMATS.map((format) => (
                  <option key={format.value} value={format.value}>
                    {format.label}
                  </option>
                ))}
              </select>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 rounded-full gap-1 px-3 text-xs"
              disabled={exporting}
              onClick={() => void exportPatients()}
            >
              <Download className={cn("size-3.5", exporting && "animate-pulse")} />
              {exporting
                ? "…"
                : selectedIds.length > 0
                  ? `Download (${selectedIds.length})`
                  : "Download"}
            </Button>
          </div>
        </div>
        {filtersOpen ? (
          <div className="mt-3 grid gap-2 border-t border-sky-100 pt-3 sm:grid-cols-2 lg:grid-cols-4">
            <select
              value={patientType}
              onChange={(e) => setPatientType(e.target.value as typeof patientType)}
              className="h-9 rounded-md border border-input px-2.5 text-xs"
            >
              <option value="all">All patient types</option>
              <option value="new">New</option>
              <option value="existing">Existing</option>
            </select>
            <select
              value={appointmentFilter}
              onChange={(e) =>
                setAppointmentFilter(e.target.value as typeof appointmentFilter)
              }
              className="h-9 rounded-md border border-input px-2.5 text-xs"
            >
              <option value="all">All appointment states</option>
              <option value="upcoming">Has upcoming</option>
              <option value="completed">Has completed</option>
              <option value="none">No appointments</option>
            </select>
            <Input
              type="date"
              value={registeredFrom}
              onChange={(e) => setRegisteredFrom(e.target.value)}
              className="h-9 text-xs"
            />
            <Input
              type="date"
              value={registeredTo}
              onChange={(e) => setRegisteredTo(e.target.value)}
              className="h-9 text-xs"
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="h-9 rounded-md border border-input px-2.5 text-xs"
            >
              <option value="registered-desc">Newest registered</option>
              <option value="name-asc">Name A–Z</option>
              <option value="name-desc">Name Z–A</option>
              <option value="appointments-desc">Most appointments</option>
            </select>
            <label className="flex h-9 items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={includeArchived}
                onChange={(e) => setIncludeArchived(e.target.checked)}
                className="accent-[#0b4f8a]"
              />
              Show archived
            </label>
          </div>
        ) : null}
      </section>

      {loading ? (
        <div className="space-y-3 rounded-2xl border border-sky-100 bg-white p-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-12 animate-pulse rounded-xl bg-slate-100" />
          ))}
        </div>
      ) : (
        <>
          <PatientsTable
            patients={patients}
            selectedIds={selectedIdSet}
            onToggleSelect={toggleSelected}
            onToggleSelectAll={() => toggleSelectAll(patients.map((p) => p.id))}
            onArchive={(patient) => setConfirmTarget({ patient, action: "archive" })}
            onRestore={(patient) => setConfirmTarget({ patient, action: "restore" })}
            onDelete={(patient) => setConfirmTarget({ patient, action: "delete" })}
          />
          <motion.div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
            <p>
              {meta?.total ?? 0} patient{(meta?.total ?? 0) === 1 ? "" : "s"} · Page{" "}
              {meta?.page ?? page} of {meta?.totalPages ?? 1}
            </p>
            <motion.div className="flex gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                disabled={(meta?.page ?? page) <= 1}
                onClick={() => setPage(page - 1)}
              >
                <ChevronLeft className="size-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                disabled={(meta?.page ?? page) >= (meta?.totalPages ?? 1)}
                onClick={() => setPage(page + 1)}
              >
                <ChevronRight className="size-4" />
              </Button>
            </motion.div>
          </motion.div>
        </>
      )}

      <PatientStatusConfirmDialog
        patient={confirmTarget?.patient ?? null}
        action={confirmTarget?.action ?? "archive"}
        open={Boolean(confirmTarget)}
        onOpenChange={(open) => !open && setConfirmTarget(null)}
        loading={archive.isPending || restore.isPending || remove.isPending}
        onConfirm={() => void confirmStatusChange()}
      />

      <PatientFormDialog />
    </div>
  );
}