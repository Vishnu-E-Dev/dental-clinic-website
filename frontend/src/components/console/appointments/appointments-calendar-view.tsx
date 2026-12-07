"use client";

import { useEffect, useMemo, useState } from "react";
import {
  addDays,
  addMonths,
  addWeeks,
  endOfWeek,
  format,
  getDay,
  isSameDay,
  isSameMonth,
  parseISO,
  startOfMonth,
  startOfWeek,
  subMonths,
  subWeeks,
} from "date-fns";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  LayoutList,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  RefreshCw,
} from "lucide-react";
import { AppointmentStatusBadge } from "@/components/console/appointments/appointment-status-badge";
import { DoctorAvatar } from "@/components/console/doctors/doctor-avatar";
import { Button } from "@/components/ui/button";
import { appointmentsForDate, parseDateKey, toDateKey } from "@/lib/console-appointments";
import { useAppointmentsListUi } from "@/stores/appointmentsUI.store";
import { cn } from "@/lib/utils";
import type {
  AppointmentCalendarView,
  AppointmentStatus,
  AppointmentStatusFilter,
  ConsoleAppointment,
} from "@/types/console-appointment";
import type { ConsoleDoctor } from "@/types/console-doctor";

const WORK_START_HOUR = 8;
const WORK_END_HOUR = 18;
const SLOT_MINUTES = 15;
const SLOT_HEIGHT_PX = 28;
const TIME_GRID_MAX_HEIGHT = "100%";
const MAX_MONTH_CHIPS = 3;

export const APPOINTMENT_STATUS_CHIP: Record<
  AppointmentStatus,
  { card: string; dot: string; label: string }
> = {
  pending: {
    card: "border-l-[3px] border-l-amber-400 bg-amber-50 text-amber-950 shadow-[0_4px_10px_rgb(245_158_11/0.12)]",
    dot: "bg-amber-400",
    label: "Pending",
  },
  confirmed: {
    card: "border-l-[3px] border-l-sky-500 bg-sky-50 text-sky-950 shadow-[0_4px_10px_rgb(14_165_233/0.12)]",
    dot: "bg-sky-500",
    label: "Confirmed",
  },
  completed: {
    card: "border-l-[3px] border-l-emerald-500 bg-emerald-50 text-emerald-950 shadow-[0_4px_10px_rgb(16_185_129/0.12)]",
    dot: "bg-emerald-500",
    label: "Completed",
  },
  cancelled: {
    card: "border-l-[3px] border-l-red-400 bg-red-50 text-red-950 shadow-[0_4px_10px_rgb(248_113_113/0.12)]",
    dot: "bg-red-400",
    label: "Cancelled",
  },
  rescheduled: {
    card: "border-l-[3px] border-l-violet-500 bg-violet-50 text-violet-950 shadow-[0_4px_10px_rgb(139_92_246/0.12)]",
    dot: "bg-violet-500",
    label: "Rescheduled",
  },
  no_show: {
    card: "border-l-[3px] border-l-slate-400 bg-slate-100 text-slate-800 shadow-[0_4px_10px_rgb(148_163_184/0.12)]",
    dot: "bg-slate-400",
    label: "No show",
  },
};

type AppointmentsCalendarViewProps = {
  appointments: ConsoleAppointment[];
  calendarView: AppointmentCalendarView;
  calendarDate: string;
  doctorFilter: string;
  statusFilter: AppointmentStatusFilter;
  doctors: ConsoleDoctor[];
  refreshing?: boolean;
  className?: string;
  onCalendarViewChange: (view: AppointmentCalendarView) => void;
  onCalendarDateChange: (dateKey: string) => void;
  onDoctorFilterChange: (doctorId: string) => void;
  onStatusFilterChange: (status: AppointmentStatusFilter) => void;
  onSelectAppointment: (apt: ConsoleAppointment) => void;
  onSlotClick: (dateKey: string, startTime?: string) => void;
  onRescheduleDrop: (appointmentId: string, newDate: string) => void;
  onRefresh: () => void;
  onAddAppointment: () => void;
  onShowTable?: () => void;
};

function timeToMinutes(t: string) {
  const [h, m] = t.split(":").map((x) => parseInt(x, 10));
  return (h || 0) * 60 + (m || 0);
}

function doctorInitials(name: string) {
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function AppointmentsCalendarView({
  appointments,
  calendarView,
  calendarDate,
  doctorFilter,
  statusFilter,
  doctors,
  refreshing,
  className,
  onCalendarViewChange,
  onCalendarDateChange,
  onDoctorFilterChange,
  onStatusFilterChange,
  onSelectAppointment,
  onSlotClick,
  onRescheduleDrop,
  onRefresh,
  onAddAppointment,
  onShowTable,
}: AppointmentsCalendarViewProps) {
  const reduceMotion = useReducedMotion();
  const { calendarSidebarCollapsed, setCalendarSidebarCollapsed } =
    useAppointmentsListUi();
  const focus = useMemo(() => parseDateKey(calendarDate), [calendarDate]);
  const todayKey = toDateKey(new Date());
  const [dragId, setDragId] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const t = window.setInterval(() => setNowMs(Date.now()), 60_000);
    return () => window.clearInterval(t);
  }, []);

  const filtered = useMemo(() => {
    return appointments.filter((a) => {
      if (doctorFilter !== "all" && doctorFilter !== "any") {
        if (a.doctorId !== doctorFilter) return false;
      }
      if (statusFilter !== "all" && a.status !== statusFilter) return false;
      return true;
    });
  }, [appointments, doctorFilter, statusFilter]);

  const todayCount = useMemo(
    () => filtered.filter((a) => a.appointmentDate === todayKey).length,
    [filtered, todayKey],
  );

  function goToday() {
    onCalendarDateChange(todayKey);
  }

  function navigate(delta: -1 | 1) {
    if (calendarView === "month") {
      onCalendarDateChange(toDateKey(delta === 1 ? addMonths(focus, 1) : subMonths(focus, 1)));
    } else if (calendarView === "week") {
      onCalendarDateChange(toDateKey(delta === 1 ? addWeeks(focus, 1) : subWeeks(focus, 1)));
    } else {
      onCalendarDateChange(toDateKey(addDays(focus, delta)));
    }
  }

  function handleMonthDaySelect(dateKey: string) {
    onCalendarDateChange(dateKey);
    onCalendarViewChange("day");
  }

  function handleDrop(dateKey: string) {
    if (!dragId) return;
    const apt = filtered.find((a) => a.id === dragId);
    if (!apt || apt.appointmentDate === dateKey) {
      setDragId(null);
      return;
    }
    if (
      window.confirm(
        `Reschedule ${apt.patientName} to ${dateKey}?`,
      )
    ) {
      onRescheduleDrop(dragId, dateKey);
    }
    setDragId(null);
  }

  const headerLabel = useMemo(() => {
    if (calendarView === "month") return format(focus, "MMMM yyyy");
    if (calendarView === "week") {
      const start = startOfWeek(focus, { weekStartsOn: 0 });
      const end = endOfWeek(focus, { weekStartsOn: 0 });
      return `${format(start, "MMM d")} – ${format(end, "MMM d, yyyy")}`;
    }
    if (calendarView === "day") return format(focus, "EEE, MMM d, yyyy");
    return "Agenda";
  }, [calendarView, focus]);

  const timeSlots = useMemo(() => {
    const slots: { label: string; minutes: number }[] = [];
    for (let m = WORK_START_HOUR * 60; m < WORK_END_HOUR * 60; m += SLOT_MINUTES) {
      const h = Math.floor(m / 60);
      const min = m % 60;
      slots.push({
        minutes: m,
        label: `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`,
      });
    }
    return slots;
  }, []);

  const nowLineTop = useMemo(() => {
    const d = new Date(nowMs);
    const mins = d.getHours() * 60 + d.getMinutes();
    const start = WORK_START_HOUR * 60;
    const end = WORK_END_HOUR * 60;
    if (mins < start || mins > end) return null;
    return ((mins - start) / SLOT_MINUTES) * SLOT_HEIGHT_PX;
  }, [nowMs]);

  return (
    <div
      className={cn(
        "flex h-full min-h-0 w-full overflow-hidden rounded-[1.5rem] border border-sky-100 bg-white shadow-[0_22px_60px_rgb(15_39_66/0.1)]",
        className,
      )}
    >
      <div className="flex min-h-0 w-full flex-1">
        {!calendarSidebarCollapsed ? (
          <aside className="hidden min-h-0 w-[17.5rem] shrink-0 overflow-y-auto border-r border-sky-100 bg-[linear-gradient(180deg,#f4f9ff_0%,#ffffff_38%)] lg:flex lg:flex-col">
            <MiniCalendar
              focus={focus}
              todayKey={todayKey}
              selectedKey={calendarDate}
              appointments={filtered}
              onSelectDate={onCalendarDateChange}
            />
            <div className="mx-4 mt-1 rounded-2xl border border-sky-100 bg-white p-4 shadow-[0_8px_20px_rgb(15_39_66/0.05)]">
              <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                Today
              </p>
              <p className="font-heading mt-1 text-3xl font-bold tracking-tight text-[#0b4f8a] tabular-nums">
                {todayCount}
                <span className="ml-1.5 text-sm font-medium text-slate-500">
                  appointments
                </span>
              </p>
            </div>
            <div className="mt-4 px-5 pb-5">
              <p className="mb-2.5 text-[0.68rem] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                Status
              </p>
              <StatusLegend />
            </div>
          </aside>
        ) : null}

        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-sky-100 bg-[linear-gradient(180deg,#f4f9ff_0%,#ffffff_100%)] px-3 py-2.5 md:px-4">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="hidden size-9 shrink-0 rounded-full text-slate-500 hover:bg-sky-50 lg:inline-flex"
              onClick={() => setCalendarSidebarCollapsed(!calendarSidebarCollapsed)}
              aria-label={calendarSidebarCollapsed ? "Show sidebar" : "Hide sidebar"}
            >
              {calendarSidebarCollapsed ? (
                <PanelLeftOpen className="size-4" />
              ) : (
                <PanelLeftClose className="size-4" />
              )}
            </Button>

            <div className="flex items-center gap-0.5 rounded-full border border-sky-100 bg-white p-0.5">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="size-8 rounded-full"
                onClick={() => navigate(-1)}
                aria-label="Previous"
              >
                <ChevronLeft className="size-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="size-8 rounded-full"
                onClick={() => navigate(1)}
                aria-label="Next"
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-9 rounded-full border-sky-200 px-3 text-sm font-semibold text-[#0b4f8a] hover:bg-sky-50"
              onClick={goToday}
            >
              Today
            </Button>

            <h2 className="font-heading min-w-0 text-[clamp(1.15rem,1.8vw,1.5rem)] font-bold tracking-[-0.03em] text-[#0f2742]">
              {headerLabel}
            </h2>

            <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
              {onShowTable ? (
                <div className="flex rounded-full border border-sky-100 bg-white p-0.5">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="size-8 rounded-full"
                    onClick={onShowTable}
                    aria-label="Table view"
                  >
                    <LayoutList className="size-4" />
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    className="size-8 rounded-full bg-[#0b4f8a] text-white hover:bg-[#0b4f8a]/90"
                    aria-label="Calendar view"
                    aria-pressed="true"
                  >
                    <LayoutGrid className="size-4" />
                  </Button>
                </div>
              ) : null}

              <ViewSwitcher value={calendarView} onChange={onCalendarViewChange} />

              <select
                value={doctorFilter}
                onChange={(e) => onDoctorFilterChange(e.target.value)}
                className="h-9 max-w-[10.5rem] truncate rounded-full border border-sky-100 bg-white px-3 text-sm text-slate-700 outline-none focus:border-sky-300"
                aria-label="Filter by doctor"
              >
                <option value="all">All doctors</option>
                {doctors.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) =>
                  onStatusFilterChange(e.target.value as AppointmentStatusFilter)
                }
                className="h-9 max-w-[8.5rem] rounded-full border border-sky-100 bg-white px-3 text-sm text-slate-700 outline-none focus:border-sky-300"
                aria-label="Filter by status"
              >
                <option value="all">All status</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="rescheduled">Rescheduled</option>
                <option value="cancelled">Cancelled</option>
                <option value="no_show">No show</option>
              </select>

              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                className="size-9 shrink-0 rounded-full"
                onClick={onRefresh}
                disabled={refreshing}
                aria-label="Refresh"
              >
                <RefreshCw className={cn("size-4", refreshing && "animate-spin")} />
              </Button>

              <Button
                type="button"
                size="sm"
                className="h-9 shrink-0 gap-1.5 rounded-full bg-[#0b4f8a] px-3.5 text-sm font-semibold text-white shadow-[0_8px_18px_rgb(11_79_138/0.22)] hover:bg-[#0b4f8a]/90"
                onClick={onAddAppointment}
              >
                <Plus className="size-4" />
                Add
              </Button>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={calendarView + calendarDate.slice(0, 7)}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex min-h-0 flex-1 flex-col"
            >
              {calendarView === "month" ? (
                <MonthGrid
                  focus={focus}
                  todayKey={todayKey}
                  appointments={filtered}
                  onSelectAppointment={onSelectAppointment}
                  onDayClick={handleMonthDaySelect}
                  onOverflowDay={(dateKey) => {
                    onCalendarDateChange(dateKey);
                    onCalendarViewChange("day");
                  }}
                  onDrop={handleDrop}
                  onDragStart={setDragId}
                />
              ) : null}
              {calendarView === "week" ? (
                <TimeGrid
                  days={
                    Array.from({ length: 7 }, (_, i) =>
                      addDays(startOfWeek(focus, { weekStartsOn: 0 }), i),
                    )
                  }
                  todayKey={todayKey}
                  appointments={filtered}
                  timeSlots={timeSlots}
                  nowLineTop={nowLineTop}
                  onSelectAppointment={onSelectAppointment}
                  onSlotClick={onSlotClick}
                />
              ) : null}
              {calendarView === "day" ? (
                <TimeGrid
                  days={[parseDateKey(calendarDate)]}
                  todayKey={todayKey}
                  appointments={filtered}
                  timeSlots={timeSlots}
                  nowLineTop={nowLineTop}
                  onSelectAppointment={onSelectAppointment}
                  onSlotClick={onSlotClick}
                  singleDay
                />
              ) : null}
              {calendarView === "agenda" ? (
                <AgendaList
                  appointments={filtered}
                  onSelectAppointment={onSelectAppointment}
                />
              ) : null}
            </motion.div>
          </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function ViewSwitcher({
  value,
  onChange,
}: {
  value: AppointmentCalendarView;
  onChange: (v: AppointmentCalendarView) => void;
}) {
  const views: AppointmentCalendarView[] = ["month", "week", "day", "agenda"];
  return (
    <div className="flex rounded-full border border-sky-100 bg-white p-1 shadow-[0_4px_12px_rgb(15_39_66/0.05)]">
      {views.map((v) => (
        <button
          key={v}
          type="button"
          onClick={() => onChange(v)}
          className={cn(
            "rounded-full px-2.5 py-1 text-[0.8rem] font-semibold capitalize transition-colors",
            value === v
              ? "bg-[#0b4f8a] text-white shadow-[0_6px_14px_rgb(11_79_138/0.22)]"
              : "text-slate-500 hover:bg-sky-50 hover:text-[#0b4f8a]",
          )}
        >
          {v}
        </button>
      ))}
    </div>
  );
}

function StatusLegend({ compact }: { compact?: boolean }) {
  const items = Object.entries(APPOINTMENT_STATUS_CHIP).slice(0, compact ? 6 : 6);
  return (
    <ul className={cn("space-y-2", compact && "space-y-1.5")}>
      {items.map(([key, style]) => (
        <li
          key={key}
          className="flex items-center gap-2 text-sm text-slate-600"
        >
          <span className={cn("size-2.5 rounded-full ring-2 ring-white", style.dot)} />
          {style.label}
        </li>
      ))}
    </ul>
  );
}

function MiniCalendar({
  focus,
  todayKey,
  selectedKey,
  appointments,
  onSelectDate,
}: {
  focus: Date;
  todayKey: string;
  selectedKey: string;
  appointments: ConsoleAppointment[];
  onSelectDate: (key: string) => void;
}) {
  const monthStart = startOfMonth(focus);
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const rawCells = Array.from({ length: 42 }, (_, i) => addDays(gridStart, i));
  let weekCount = 6;
  while (weekCount > 4) {
    const slice = rawCells.slice((weekCount - 1) * 7, weekCount * 7);
    if (slice.every((day) => !isSameMonth(day, focus))) weekCount -= 1;
    else break;
  }
  const cells = rawCells.slice(0, weekCount * 7);
  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const a of appointments) {
      map.set(a.appointmentDate, (map.get(a.appointmentDate) ?? 0) + 1);
    }
    return map;
  }, [appointments]);

  function shiftMonth(delta: number) {
    onSelectDate(toDateKey(addMonths(focus, delta)));
  }

  return (
    <div className="p-4">
      <div className="mb-3 flex items-center justify-between gap-1">
        <button
          type="button"
          className="rounded-full p-1.5 text-slate-500 hover:bg-white hover:text-[#0b4f8a]"
          onClick={() => shiftMonth(-1)}
          aria-label="Previous month"
        >
          <ChevronLeft className="size-4" />
        </button>
        <span className="font-heading text-sm font-bold text-[#0f2742]">
          {format(focus, "MMMM yyyy")}
        </span>
        <button
          type="button"
          className="rounded-full p-1.5 text-slate-500 hover:bg-white hover:text-[#0b4f8a]"
          onClick={() => shiftMonth(1)}
          aria-label="Next month"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
      <div className="grid grid-cols-7 text-center text-[0.7rem] font-semibold tracking-wide text-slate-400">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <span key={`${d}-${i}`} className="py-1">
            {d}
          </span>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((day) => {
          const key = toDateKey(day);
          const inMonth = isSameMonth(day, focus);
          const isToday = key === todayKey;
          const selected = key === selectedKey;
          const count = counts.get(key) ?? 0;
          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelectDate(key)}
              className={cn(
                "relative flex h-9 w-full items-center justify-center rounded-full text-xs font-semibold transition-colors",
                !inMonth && "text-slate-300",
                inMonth && "text-slate-700 hover:bg-white",
                isToday && "bg-[#0b4f8a] font-bold text-white shadow-[0_6px_14px_rgb(11_79_138/0.28)]",
                selected && !isToday && "bg-sky-100 text-[#0b4f8a]",
              )}
            >
              {format(day, "d")}
              {count > 0 && !isToday ? (
                <span className="absolute bottom-1 size-1 rounded-full bg-[#0b4f8a]" />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function AppointmentCard({
  apt,
  variant = "month",
  onSelect,
  draggable,
  onDragStart,
}: {
  apt: ConsoleAppointment;
  variant?: "month" | "week" | "day";
  onSelect: () => void;
  draggable?: boolean;
  onDragStart?: (id: string) => void;
}) {
  const style = APPOINTMENT_STATUS_CHIP[apt.status];
  const initials = doctorInitials(apt.doctorName);

  return (
    <AptTooltip apt={apt}>
      <button
        type="button"
        draggable={draggable}
        onDragStart={(e) => {
          e.dataTransfer.setData("text/plain", apt.id);
          onDragStart?.(apt.id);
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        className={cn(
          "group/card relative w-full rounded-lg text-left transition-all hover:z-20 hover:-translate-y-px hover:shadow-md",
          style.card,
          variant === "month" && "px-2 py-1.5 text-[0.75rem] leading-snug",
          variant !== "month" && "h-full px-2 py-1.5 text-xs leading-tight",
        )}
      >
        <span
          className={cn(
            "font-semibold",
            variant === "month" ? "flex flex-col gap-0.5" : "flex items-center gap-1.5 truncate",
          )}
        >
          {variant !== "month" ? (
            <DoctorAvatar
              name={apt.doctorName}
              initials={initials}
              imageSrc={apt.doctorImageSrc || undefined}
              size="sm"
              className="!size-5 !text-[0.55rem] ring-0"
            />
          ) : null}
          <span className="tabular-nums opacity-80">{apt.startTime}</span>
          <span className="line-clamp-2 font-medium">{apt.patientName}</span>
        </span>
        {variant !== "month" ? (
          <span className="mt-0.5 block truncate text-[0.7rem] opacity-75">
            {apt.treatmentName}
          </span>
        ) : null}
      </button>
    </AptTooltip>
  );
}

function AptTooltip({
  apt,
  children,
}: {
  apt: ConsoleAppointment;
  children: React.ReactNode;
}) {
  return (
    <div className="group/card relative">
      {children}
      <div
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-0 z-50 mb-1.5 hidden w-60 rounded-xl border border-sky-100 bg-white p-3 shadow-[0_16px_36px_rgb(15_39_66/0.16)] group-hover/card:block"
      >
        <p className="font-heading text-xs font-bold text-[#0f2742]">{apt.patientName}</p>
        <p className="mt-1 text-[0.65rem] text-slate-600">{apt.doctorName}</p>
        <p className="text-[0.65rem] text-slate-600">{apt.treatmentName}</p>
        <p className="mt-1 text-[0.65rem] tabular-nums text-slate-500">
          {apt.appointmentDate} · {apt.startTime}–{apt.endTime}
        </p>
        <div className="mt-1.5">
          <AppointmentStatusBadge status={apt.status} />
        </div>
      </div>
    </div>
  );
}

function MonthGrid({
  focus,
  todayKey,
  appointments,
  onSelectAppointment,
  onDayClick,
  onOverflowDay,
  onDrop,
  onDragStart,
}: {
  focus: Date;
  todayKey: string;
  appointments: ConsoleAppointment[];
  onSelectAppointment: (a: ConsoleAppointment) => void;
  onDayClick: (dateKey: string) => void;
  onOverflowDay: (dateKey: string) => void;
  onDrop: (dateKey: string) => void;
  onDragStart: (id: string) => void;
}) {
  const monthStart = startOfMonth(focus);
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const rawCells = Array.from({ length: 42 }, (_, i) => addDays(gridStart, i));
  let weekCount = 6;
  while (weekCount > 4) {
    const slice = rawCells.slice((weekCount - 1) * 7, weekCount * 7);
    if (slice.every((day) => !isSameMonth(day, focus))) weekCount -= 1;
    else break;
  }
  const cells = rawCells.slice(0, weekCount * 7);

  return (
    <div className="flex min-h-0 flex-1 flex-col p-3 pt-2 md:p-5">
      <div className="grid grid-cols-7 rounded-t-2xl border-b border-sky-100 bg-[#f4f9ff] text-center text-[0.72rem] font-semibold tracking-[0.16em] text-slate-500 uppercase">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="py-3">
            {d}
          </div>
        ))}
      </div>
      <div
        className="grid min-h-0 flex-1 grid-cols-7 gap-px overflow-hidden rounded-b-2xl bg-sky-100/80"
        style={{ gridTemplateRows: `repeat(${weekCount}, minmax(6.5rem, 1fr))` }}
      >
        {cells.map((day) => {
          const dateKey = toDateKey(day);
          const dayApts = appointmentsForDate(appointments, dateKey);
          const inMonth = isSameMonth(day, focus);
          const isToday = dateKey === todayKey;
          const weekend = getDay(day) === 0 || getDay(day) === 6;
          return (
            <div
              key={dateKey}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && onDayClick(dateKey)}
              onClick={() => onDayClick(dateKey)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                onDrop(dateKey);
              }}
              className={cn(
                "flex min-h-0 flex-col overflow-hidden bg-white p-2 text-left transition-colors hover:bg-sky-50/70",
                !inMonth && "bg-slate-50/90",
                weekend && inMonth && "bg-slate-50/40",
                isToday && "bg-sky-50 ring-2 ring-inset ring-[#0b4f8a]/35",
              )}
            >
              <div className="mb-1.5 flex items-center justify-between gap-1">
                <span
                  className={cn(
                    "inline-flex size-8 items-center justify-center rounded-full text-sm font-semibold",
                    isToday && "bg-[#0b4f8a] text-white shadow-[0_6px_14px_rgb(11_79_138/0.28)]",
                    !isToday && inMonth && "text-slate-700",
                    !inMonth && "text-slate-400",
                  )}
                >
                  {format(day, "d")}
                </span>
                {dayApts.length > 0 ? (
                  <span className="rounded-full bg-sky-100 px-1.5 py-0.5 text-[0.65rem] font-semibold text-[#0b4f8a] tabular-nums">
                    {dayApts.length}
                  </span>
                ) : null}
              </div>
              <div className="flex min-h-0 flex-1 flex-col gap-1 overflow-hidden">
                {dayApts.slice(0, MAX_MONTH_CHIPS).map((apt) => (
                  <AppointmentCard
                    key={apt.id}
                    apt={apt}
                    variant="month"
                    draggable
                    onDragStart={onDragStart}
                    onSelect={() => onSelectAppointment(apt)}
                  />
                ))}
                {dayApts.length > MAX_MONTH_CHIPS ? (
                  <button
                    type="button"
                    className="truncate px-1 text-left text-[0.7rem] font-semibold text-[#0b4f8a] hover:underline"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOverflowDay(dateKey);
                    }}
                  >
                    +{dayApts.length - MAX_MONTH_CHIPS} more
                  </button>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TimeGrid({
  days,
  todayKey,
  appointments,
  timeSlots,
  nowLineTop,
  onSelectAppointment,
  onSlotClick,
  singleDay,
}: {
  days: Date[];
  todayKey: string;
  appointments: ConsoleAppointment[];
  timeSlots: { label: string; minutes: number }[];
  nowLineTop: number | null;
  onSelectAppointment: (a: ConsoleAppointment) => void;
  onSlotClick: (dateKey: string, startTime: string) => void;
  singleDay?: boolean;
}) {
  const gridHeight = timeSlots.length * SLOT_HEIGHT_PX;

  const timeColumnClass = "w-16 shrink-0";

  return (
    <div className="min-h-0 flex-1 overflow-auto" style={{ maxHeight: TIME_GRID_MAX_HEIGHT }}>
      <div className="sticky top-0 z-20 flex border-b border-sky-100 bg-white">
        <div className={cn(timeColumnClass, "bg-slate-50/80")} />
        {days.map((day) => {
          const key = toDateKey(day);
          const isToday = key === todayKey;
          return (
            <div
              key={key}
              className={cn(
                "min-w-0 flex-1 border-l border-sky-100/80 py-2.5 text-center text-sm font-semibold",
                isToday ? "bg-sky-50 text-[#0b4f8a]" : "text-slate-600",
              )}
            >
              {format(day, singleDay ? "EEEE d" : "EEE d")}
            </div>
          );
        })}
      </div>

      <div className="flex" style={{ height: gridHeight }}>
        <div
          className={cn(
            timeColumnClass,
            "relative border-r border-sky-100/80 bg-slate-50/50",
          )}
          style={{ height: gridHeight }}
        >
          {timeSlots.map((slot, i) =>
            i % 2 === 0 ? (
              <div
                key={slot.label}
                className="absolute right-2 -translate-y-1/2 text-[0.7rem] font-medium tabular-nums text-slate-400"
                style={{ top: i * SLOT_HEIGHT_PX + SLOT_HEIGHT_PX / 2 }}
              >
                {slot.label}
              </div>
            ) : null,
          )}
        </div>

        {days.map((day) => {
          const dateKey = toDateKey(day);
          const dayApts = appointmentsForDate(appointments, dateKey);
          const isToday = dateKey === todayKey;
          const weekend = getDay(day) === 0 || getDay(day) === 6;

          return (
            <div
              key={dateKey}
              className={cn(
                "relative min-w-0 flex-1 border-l border-sky-100/60",
                weekend && "bg-slate-50/30",
                isToday && "bg-sky-50/20",
              )}
              style={{ height: gridHeight }}
            >
              {timeSlots.map((slot, i) => (
                <button
                  key={`${dateKey}-${slot.label}`}
                  type="button"
                  className="absolute z-[1] w-full border-t border-slate-100/80 hover:bg-sky-50/60 focus-visible:bg-sky-50/60 focus-visible:outline-none"
                  style={{
                    top: i * SLOT_HEIGHT_PX,
                    height: SLOT_HEIGHT_PX,
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSlotClick(dateKey, slot.label);
                  }}
                  aria-label={`${dateKey} ${slot.label}`}
                />
              ))}

              {dayApts.map((apt) => {
                const start = timeToMinutes(apt.startTime);
                const end = timeToMinutes(apt.endTime);
                const rangeStart = WORK_START_HOUR * 60;
                const top = ((start - rangeStart) / SLOT_MINUTES) * SLOT_HEIGHT_PX;
                const height = Math.max(
                  SLOT_HEIGHT_PX,
                  ((end - start) / SLOT_MINUTES) * SLOT_HEIGHT_PX,
                );
                if (start < rangeStart || start >= WORK_END_HOUR * 60) return null;
                return (
                  <div
                    key={apt.id}
                    className="pointer-events-none absolute z-10 px-0.5"
                    style={{
                      top,
                      height,
                      left: "2%",
                      width: "96%",
                    }}
                  >
                    <div className="pointer-events-auto h-full">
                      <AppointmentCard
                        apt={apt}
                        variant={singleDay ? "day" : "week"}
                        onSelect={() => onSelectAppointment(apt)}
                      />
                    </div>
                  </div>
                );
              })}

              {isToday && nowLineTop !== null ? (
                <motion.div
                  className="pointer-events-none absolute right-0 left-0 z-30 border-t-2 border-red-400"
                  style={{ top: nowLineTop }}
                  layout
                >
                  <span className="absolute -top-1 left-0 size-1.5 rounded-full bg-red-500" />
                </motion.div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AgendaList({
  appointments,
  onSelectAppointment,
}: {
  appointments: ConsoleAppointment[];
  onSelectAppointment: (a: ConsoleAppointment) => void;
}) {
  const sorted = useMemo(
    () =>
      [...appointments].sort(
        (a, b) =>
          a.appointmentDate.localeCompare(b.appointmentDate) ||
          a.startTime.localeCompare(b.startTime),
      ),
    [appointments],
  );

  const today = toDateKey(new Date());
  const upcoming = sorted.filter((a) => a.appointmentDate >= today);

  let lastDate = "";
  return (
    <motion.div
      className="min-h-0 flex-1 overflow-y-auto px-5 py-4"
      style={{ maxHeight: TIME_GRID_MAX_HEIGHT }}
    >
      {upcoming.length === 0 ? (
        <p className="py-16 text-center text-sm text-slate-500">
          No upcoming appointments in this filter set.
        </p>
      ) : null}
      {upcoming.map((apt) => {
        const showHeader = apt.appointmentDate !== lastDate;
        lastDate = apt.appointmentDate;
        const style = APPOINTMENT_STATUS_CHIP[apt.status];
        return (
          <motion.div key={apt.id} layout={false}>
            {showHeader ? (
              <p className="mt-5 mb-2 font-heading text-base font-bold text-[#0f2742] first:mt-0">
                {format(parseISO(apt.appointmentDate), "EEEE, MMM d")}
              </p>
            ) : null}
            <button
              type="button"
              onClick={() => onSelectAppointment(apt)}
              className={cn(
                "mb-2 flex w-full items-center gap-3 rounded-xl border border-sky-100 px-3 py-2.5 text-left transition hover:border-sky-200 hover:shadow-sm",
                style.card,
              )}
            >
              <span className="w-16 shrink-0 text-sm font-semibold tabular-nums">
                {apt.startTime}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm font-medium">
                {apt.patientName}
              </span>
              <span className="hidden truncate text-sm text-slate-600 sm:block">
                {apt.doctorName}
              </span>
              <AppointmentStatusBadge status={apt.status} />
            </button>
          </motion.div>
        );
      })}
    </motion.div>
  );
}