"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  CalendarDays,
  CalendarRange,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  LayoutGrid,
  LayoutList,
  Plus,
  RefreshCw,
  Search,
  SlidersHorizontal,
  UserX,
  XCircle,
} from "lucide-react";
import { AppointmentDetailDrawer } from "@/components/console/appointments/appointment-detail-drawer";
import { AppointmentFormDialog } from "@/components/console/appointments/appointment-form-dialog";
import { AppointmentStatusConfirmDialog } from "@/components/console/appointments/appointment-status-confirm-dialog";
import { AppointmentsCalendarView } from "@/components/console/appointments/appointments-calendar-view";
import { AppointmentsTable } from "@/components/console/appointments/appointments-table";
import { KpiCard } from "@/components/console/dashboard/kpi-card";
import { adminToast } from "@/components/providers/admin-toaster";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getBookingTreatments } from "@/features/booking/data/booking-treatments";
import { useAppointmentsStore } from "@/hooks/use-appointments-queries";
import { useDoctorsListQuery } from "@/hooks/use-doctors-queries";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { appointmentToInput } from "@/lib/console-appointment-input";
import {
  filterAndSortAppointments,
  paginateAppointments,
} from "@/lib/console-appointments";
import { consoleRoutes } from "@/config/console-routes";
import { cn } from "@/lib/utils";
import { useAppointmentsListUi } from "@/stores/appointmentsUI.store";
import type { AppointmentColumnKey, ConsoleAppointment } from "@/types/console-appointment";
import type { AppointmentStatus } from "@/types/console-appointment";

const PAGE_SIZE = 10;

type PendingAction =
  | {
      type: "status";
      appointment: ConsoleAppointment;
      status: AppointmentStatus;
      label: string;
    }
  | { type: "delete"; appointment: ConsoleAppointment }
  | { type: "bulk-delete"; ids: string[] };

export function AppointmentsListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const reduceMotion = useReducedMotion();
  const {
    appointments,
    stats,
    loading,
    refreshing,
    error,
    refresh,
    setStatus,
    remove,
    removeMany,
    update,
  } = useAppointmentsStore();
  const { data: doctors = [] } = useDoctorsListQuery();
  const treatments = useMemo(() => getBookingTreatments(), []);

  const ui = useAppointmentsListUi();
  const {
    search,
    debouncedSearch,
    doctorId,
    treatmentSlug,
    status,
    dateFrom,
    dateTo,
    todayOnly,
    sort,
    view,
    calendarView,
    calendarDate,
    page,
    selectedIds,
    visibleColumns,
    filtersOpen,
    setSearch,
    setDebouncedSearch,
    setDoctorId,
    setTreatmentSlug,
    setStatus: setStatusFilter,
    setDateFrom,
    setDateTo,
    setTodayOnly,
    setSort,
    setView,
    setCalendarView,
    setCalendarDate,
    setPage,
    toggleSelected,
    toggleSelectAll,
    clearSelection,
    setDetailId,
    openEditForm,
    openRescheduleForm,
    toggleColumn,
    setFiltersOpen,
  } = ui;

  const delayedSearch = useDebouncedValue(search, 300);
  useEffect(() => {
    if (delayedSearch !== debouncedSearch) setDebouncedSearch(delayedSearch);
  }, [delayedSearch, debouncedSearch, setDebouncedSearch]);

  useEffect(() => {
    const bookPatient = searchParams.get("bookPatient");
    if (bookPatient) {
      router.replace(
        `${consoleRoutes.appointmentsAdd}?patientId=${encodeURIComponent(bookPatient)}`,
      );
    }
  }, [searchParams, router]);

  function navigateToAdd(seed?: {
    date?: string;
    startTime?: string;
    patientId?: string;
  }) {
    const q = new URLSearchParams();
    if (seed?.patientId) q.set("patientId", seed.patientId);
    if (seed?.date) q.set("date", seed.date);
    if (seed?.startTime) q.set("startTime", seed.startTime);
    const qs = q.toString();
    router.push(`${consoleRoutes.appointmentsAdd}${qs ? `?${qs}` : ""}`);
  }

  const [pending, setPending] = useState<PendingAction | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const selectedIdSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const filtered = useMemo(
    () =>
      filterAndSortAppointments(
        appointments,
        {
          search: debouncedSearch,
          doctorId,
          treatmentSlug,
          status,
          dateFrom: dateFrom || null,
          dateTo: dateTo || null,
          todayOnly,
        },
        sort,
      ),
    [
      appointments,
      debouncedSearch,
      doctorId,
      treatmentSlug,
      status,
      dateFrom,
      dateTo,
      todayOnly,
      sort,
    ],
  );

  const paged = useMemo(
    () => paginateAppointments(filtered, page, PAGE_SIZE),
    [filtered, page],
  );

  const kpi = stats ?? {
    total: appointments.length,
    today: 0,
    upcoming: 0,
    pending: 0,
    confirmed: 0,
    completed: 0,
    cancelled: 0,
    noShow: 0,
    rescheduled: 0,
  };

  async function runPending() {
    if (!pending) return;
    setActionLoading(true);
    try {
      if (pending.type === "status") {
        await setStatus.mutateAsync({
          id: pending.appointment.id,
          status: pending.status,
        });
        adminToast.success(`Marked as ${pending.label}`);
      } else if (pending.type === "delete") {
        await remove.mutateAsync(pending.appointment.id);
        adminToast.success("Appointment deleted");
      } else if (pending.type === "bulk-delete") {
        const n = pending.ids.length;
        await removeMany.mutateAsync(pending.ids);
        clearSelection();
        adminToast.success(`Deleted ${n} records`);
      }
      setPending(null);
    } catch (e) {
      adminToast.error(e instanceof Error ? e.message : "Action failed");
    } finally {
      setActionLoading(false);
    }
  }

  async function handleCalendarDrop(appointmentId: string, newDate: string) {
    const apt = appointments.find((a) => a.id === appointmentId);
    if (!apt) return;
    try {
      await update.mutateAsync({
        id: appointmentId,
        input: appointmentToInput(apt, {
          appointmentDate: newDate,
          status: "rescheduled",
          rescheduleReason: "Moved via calendar",
        }),
      });
      adminToast.success("Appointment rescheduled");
    } catch (e) {
      adminToast.error(e instanceof Error ? e.message : "Reschedule failed");
    }
  }

  function queueStatus(apt: ConsoleAppointment, status: AppointmentStatus, label: string) {
    setPending({ type: "status", appointment: apt, status, label });
  }

  const listCalendarToggle = (
    <div className="flex h-8 items-center rounded-full border border-input bg-white p-0.5">
      <Button
        type="button"
        variant={view === "table" ? "default" : "ghost"}
        size="sm"
        className="size-7 rounded-full p-0"
        onClick={() => setView("table")}
        aria-label="Table view"
        aria-pressed={view === "table"}
      >
        <LayoutList className="size-3.5" />
      </Button>
      <Button
        type="button"
        variant={view === "calendar" ? "default" : "ghost"}
        size="sm"
        className="size-7 rounded-full p-0"
        onClick={() => setView("calendar")}
        aria-label="Calendar view"
        aria-pressed={view === "calendar"}
      >
        <LayoutGrid className="size-3.5" />
      </Button>
    </div>
  );

  return (
    <div
      className={cn(
        view === "calendar"
          ? "flex h-[calc(100dvh-8.85rem)] min-h-0 flex-col overflow-hidden"
          : "space-y-6",
      )}
    >
      {view === "calendar" ? null : (
      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[1.5rem] border border-sky-100 bg-[linear-gradient(135deg,#0f2742_0%,#0b4f8a_48%,#176bce_100%)] p-6 text-white shadow-[0_20px_50px_rgb(15_39_66/0.18)] md:p-7"
      >
        <div className="relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-sky-100/85 uppercase">
              Clinic scheduling
            </p>
            <h1 className="font-heading mt-2 text-[clamp(1.7rem,3vw,2.2rem)] font-bold tracking-[-0.03em] text-white">
              Appointment Management
            </h1>
            <p className="mt-2 max-w-xl text-sm text-sky-50/90">
              Review website booking requests, confirm visits, and manage the
              calendar. All rows sync live from MongoDB.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => void refresh()}
              disabled={loading || refreshing}
              className="size-11 border-white/40 bg-white/10 text-white hover:bg-white/20"
              aria-label="Refresh"
            >
              <RefreshCw className={cn("size-4", refreshing && "animate-spin")} />
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-11 rounded-lg border-white/40 bg-white/10 text-white hover:bg-white/20"
              onClick={() => {
                setTodayOnly(true);
                setView("table");
                adminToast.message("Showing today’s appointments");
              }}
            >
              Today&apos;s appointments
            </Button>
            <Button
              type="button"
              onClick={() => navigateToAdd()}
              className="h-11 gap-1.5 rounded-lg border border-white/45 bg-white/12 px-3 text-sm font-semibold text-white"
            >
              <Plus className="size-3.5" />
              Add appointment
            </Button>
          </div>
        </div>
      </motion.section>
      )}

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          Failed to load appointments.{" "}
          <button type="button" className="font-semibold underline" onClick={() => void refresh()}>
            Retry
          </button>
        </div>
      ) : null}

      {view === "table" ? (
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Total" value={kpi.total} hint="All bookings" icon={CalendarDays} delay={0.02} />
        <KpiCard label="Today" value={kpi.today} hint="Scheduled for today" icon={Clock} accent="accent" delay={0.04} />
        <KpiCard label="Upcoming" value={kpi.upcoming} hint="Future dated visits" icon={CalendarRange} accent="primary" delay={0.06} />
        <KpiCard label="Pending" value={kpi.pending} hint="Awaiting confirmation" icon={SlidersHorizontal} accent="warning" delay={0.08} />
        <KpiCard label="Confirmed" value={kpi.confirmed} hint="Ready for visit" icon={CheckCircle2} accent="success" delay={0.1} />
        <KpiCard label="Completed" value={kpi.completed} hint="Closed successfully" icon={CheckCircle2} accent="success" delay={0.12} />
        <KpiCard label="Cancelled" value={kpi.cancelled} hint="Cancelled visits" icon={XCircle} accent="warning" delay={0.14} />
        <KpiCard label="No show" value={kpi.noShow} hint="Missed appointments" icon={UserX} accent="primary" delay={0.16} />
      </section>
      ) : null}

      {view === "table" ? (
      <section className="rounded-2xl border border-sky-100 bg-white/90 p-3 md:p-4">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-slate-400" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by patient, phone, or reference ID…"
              className="h-9 pl-8 text-xs md:text-sm"
            />
          </div>
          <motion.div className="flex flex-wrap items-center gap-1.5">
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
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 rounded-full gap-1 px-3 text-xs"
              onClick={() =>
                adminToast.message("Export will connect to reporting APIs later.")
              }
            >
              <Download className="size-3.5" />
              Export
            </Button>
            {listCalendarToggle}
          </motion.div>
        </div>

        {filtersOpen ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-3 grid gap-2 border-t border-sky-100 pt-3 sm:grid-cols-2 lg:grid-cols-5"
          >
            <select
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              className="h-9 rounded-md border border-input px-2.5 text-xs"
            >
              <option value="all">All doctors</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
            <select
              value={treatmentSlug}
              onChange={(e) => setTreatmentSlug(e.target.value)}
              className="h-9 rounded-md border border-input px-2.5 text-xs"
            >
              <option value="all">All treatments</option>
              {treatments.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.name}
                </option>
              ))}
            </select>
            <select
              value={status}
              onChange={(e) => setStatusFilter(e.target.value as typeof status)}
              className="h-9 rounded-md border border-input px-2.5 text-xs"
            >
              <option value="all">All statuses</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="rescheduled">Rescheduled</option>
              <option value="cancelled">Cancelled</option>
              <option value="no_show">No show</option>
            </select>
            <Input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="h-9 text-xs" />
            <Input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="h-9 text-xs" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="h-9 rounded-md border border-input px-2.5 text-xs lg:col-span-2"
            >
              <option value="created-desc">Sort: booked recently</option>
              <option value="date-desc">Sort: appointment date (newest)</option>
              <option value="date-asc">Sort: appointment date (oldest)</option>
              <option value="patient-asc">Sort: patient name</option>
              <option value="status-asc">Sort: status</option>
            </select>
            <ColumnPicker visibleColumns={visibleColumns} toggleColumn={toggleColumn} />
            {todayOnly ? (
              <Button type="button" variant="outline" size="sm" className="h-8 rounded-full px-3 text-xs" onClick={() => setTodayOnly(false)}>
                Clear today filter
              </Button>
            ) : null}
          </motion.div>
        ) : null}
      </section>
      ) : null}

      {selectedIds.length > 0 ? (
        <motion.div
          className="flex flex-wrap items-center gap-3 rounded-2xl border border-sky-200 bg-sky-50/80 px-4 py-3"
        >
          <span className="text-sm font-medium text-navy">{selectedIds.length} selected</span>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="rounded-full"
            onClick={() => {
              selectedIds.forEach((id) => {
                void setStatus.mutateAsync({ id, status: "confirmed" });
              });
              adminToast.success("Bulk confirm applied");
              clearSelection();
            }}
          >
            Confirm selected
          </Button>
          <Button
            type="button"
            size="sm"
            variant="destructive"
            className="rounded-full"
            onClick={() => setPending({ type: "bulk-delete", ids: [...selectedIds] })}
          >
            Delete selected
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={clearSelection}>
            Clear
          </Button>
        </motion.div>
      ) : null}

      {loading ? (
        <div className="space-y-3 rounded-2xl border border-sky-100 bg-white p-4" aria-busy="true">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-12 animate-pulse rounded-xl bg-slate-100" />
          ))}
        </div>
      ) : view === "calendar" ? (
        <AppointmentsCalendarView
          className="min-h-0 flex-1"
          appointments={filtered}
          calendarView={calendarView}
          calendarDate={calendarDate}
          doctorFilter={doctorId}
          statusFilter={status}
          doctors={doctors}
          refreshing={refreshing}
          onCalendarViewChange={setCalendarView}
          onCalendarDateChange={setCalendarDate}
          onDoctorFilterChange={setDoctorId}
          onStatusFilterChange={setStatusFilter}
          onSelectAppointment={(apt) => setDetailId(apt.id)}
          onSlotClick={(date, startTime) => navigateToAdd({ date, startTime })}
          onRescheduleDrop={handleCalendarDrop}
          onRefresh={() => void refresh()}
          onAddAppointment={() => navigateToAdd()}
          onShowTable={() => setView("table")}
        />
      ) : (
        <>
          <AppointmentsTable
            appointments={paged.items}
            visibleColumns={visibleColumns}
            selectedIds={selectedIdSet}
            onToggleSelect={toggleSelected}
            onToggleSelectAll={() => toggleSelectAll(paged.items.map((a) => a.id))}
            onView={(apt) => setDetailId(apt.id)}
            onEdit={(apt) => openEditForm(apt.id)}
            onConfirm={(apt) => queueStatus(apt, "confirmed", "confirmed")}
            onReschedule={(apt) => openRescheduleForm(apt.id)}
            onComplete={(apt) => queueStatus(apt, "completed", "completed")}
            onNoShow={(apt) => queueStatus(apt, "no_show", "no show")}
            onCancel={(apt) => queueStatus(apt, "cancelled", "cancelled")}
            onDelete={(apt) => setPending({ type: "delete", appointment: apt })}
          />
          <PaginationBar
            page={paged.page}
            totalPages={paged.totalPages}
            total={paged.total}
            onPage={setPage}
          />
        </>
      )}

      <AppointmentFormDialog />
      <AppointmentDetailDrawer />

      <AppointmentStatusConfirmDialog
        open={Boolean(pending)}
        onOpenChange={(open) => {
          if (!open) setPending(null);
        }}
        variant={
          pending?.type === "delete"
            ? "delete"
            : pending?.type === "bulk-delete"
              ? "bulk-delete"
              : pending?.type === "status" && pending.status === "cancelled"
                ? "cancel"
                : "status"
        }
        appointment={
          pending && pending.type !== "bulk-delete" ? pending.appointment : null
        }
        bulkCount={pending?.type === "bulk-delete" ? pending.ids.length : undefined}
        statusLabel={pending?.type === "status" ? pending.label : undefined}
        loading={actionLoading}
        onConfirm={() => void runPending()}
      />
    </div>
  );
}

function PaginationBar({
  page,
  totalPages,
  total,
  onPage,
}: {
  page: number;
  totalPages: number;
  total: number;
  onPage: (p: number) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
      <p>
        {total} appointment{total === 1 ? "" : "s"} · Page {page} of {totalPages}
      </p>
      <div className="flex gap-1">
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          disabled={page <= 1}
          onClick={() => onPage(page - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft className="size-4" />
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          disabled={page >= totalPages}
          onClick={() => onPage(page + 1)}
          aria-label="Next page"
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}

function ColumnPicker({
  visibleColumns,
  toggleColumn,
}: {
  visibleColumns: AppointmentColumnKey[];
  toggleColumn: (key: AppointmentColumnKey) => void;
}) {
  const cols: AppointmentColumnKey[] = [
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
  ];
  return (
    <details className="relative lg:col-span-2">
      <summary className="flex h-9 cursor-pointer list-none items-center rounded-md border border-input px-2.5 text-xs">
        Column visibility
      </summary>
      <div className="absolute top-full left-0 z-20 mt-1 w-56 rounded-xl border border-sky-100 bg-white p-2 shadow-lg">
        {cols.map((key) => (
          <label
            key={key}
            className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-sky-50"
          >
            <input
              type="checkbox"
              checked={visibleColumns.includes(key)}
              onChange={() => toggleColumn(key)}
              className="accent-[#0b4f8a]"
            />
            <span className="capitalize">{key.replace(/([A-Z])/g, " $1")}</span>
          </label>
        ))}
      </div>
    </details>
  );
}