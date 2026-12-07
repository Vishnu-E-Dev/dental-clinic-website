"use client";

import Link from "next/link";
import { DoctorAvatar } from "@/components/console/doctors/doctor-avatar";
import { AppointmentActionsMenu } from "@/components/console/appointments/appointment-actions-menu";
import { AppointmentStatusBadge } from "@/components/console/appointments/appointment-status-badge";
import { consoleRoutes } from "@/config/console-routes";
import {
  formatAppointmentPhone,
  formatAppointmentTimeRange,
} from "@/lib/console-appointments";
import { cn } from "@/lib/utils";
import type {
  AppointmentColumnKey,
  ConsoleAppointment,
} from "@/types/console-appointment";

const columnLabels: Record<AppointmentColumnKey, string> = {
  reference: "Reference",
  patient: "Patient",
  phone: "Phone",
  treatment: "Treatment",
  doctor: "Doctor",
  date: "Date",
  time: "Time",
  patientType: "Patient type",
  source: "Source",
  status: "Status",
  created: "Booked",
  actions: "Actions",
};

type AppointmentsTableProps = {
  appointments: ConsoleAppointment[];
  visibleColumns: AppointmentColumnKey[];
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  onView: (apt: ConsoleAppointment) => void;
  onEdit: (apt: ConsoleAppointment) => void;
  onConfirm: (apt: ConsoleAppointment) => void;
  onReschedule: (apt: ConsoleAppointment) => void;
  onComplete: (apt: ConsoleAppointment) => void;
  onNoShow: (apt: ConsoleAppointment) => void;
  onCancel: (apt: ConsoleAppointment) => void;
  onDelete: (apt: ConsoleAppointment) => void;
};

export function AppointmentsTable({
  appointments,
  visibleColumns,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  onView,
  onEdit,
  onConfirm,
  onReschedule,
  onComplete,
  onNoShow,
  onCancel,
  onDelete,
}: AppointmentsTableProps) {
  const allSelected =
    appointments.length > 0 &&
    appointments.every((a) => selectedIds.has(a.id));

  const show = (key: AppointmentColumnKey) => visibleColumns.includes(key);

  return (
    <div className="overflow-visible rounded-2xl border border-sky-100 bg-white shadow-[0_10px_30px_rgb(15_39_66/0.05)]">
      <div className="overflow-x-auto overflow-y-visible">
        <table className="w-full min-w-[1200px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-sky-100 bg-slate-50/80 text-[0.7rem] tracking-[0.08em] text-slate-500 uppercase">
              <th className="px-4 py-3.5">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={onToggleSelectAll}
                  aria-label="Select all on this page"
                  className="size-4 rounded border-slate-300 accent-[#0b4f8a]"
                />
              </th>
              {visibleColumns
                .filter((c) => c !== "actions")
                .map((col) => (
                  <th key={col} className="px-3 py-3.5 font-semibold">
                    {columnLabels[col]}
                  </th>
                ))}
              {show("actions") ? (
                <th className="px-4 py-3.5 text-right font-semibold">Actions</th>
              ) : null}
            </tr>
          </thead>
          <tbody>
            {appointments.length === 0 ? (
              <tr>
                <td
                  colSpan={visibleColumns.length + 1}
                  className="px-6 py-14 text-center text-sm text-muted-foreground"
                >
                  No appointments match your filters. Adjust search or add a
                  booking.
                </td>
              </tr>
            ) : null}
            {appointments.map((apt, rowIndex) => {
              const selected = selectedIds.has(apt.id);
              const menuOpensUp =
                appointments.length >= 2 &&
                rowIndex >= appointments.length - 2;
              const doctorInitials = apt.doctorName
                .split(" ")
                .map((p) => p[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();

              return (
                <tr
                  key={apt.id}
                  className={cn(
                    "border-b border-slate-100 transition-colors last:border-0 hover:bg-sky-50/50",
                    selected && "bg-sky-50/70",
                  )}
                >
                  <td className="px-4 py-3.5">
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => onToggleSelect(apt.id)}
                      aria-label={`Select ${apt.patientName}`}
                      className="size-4 rounded border-slate-300 accent-[#0b4f8a]"
                    />
                  </td>
                  {show("reference") ? (
                    <td className="px-3 py-3.5">
                      <button
                        type="button"
                        className="font-mono text-xs font-semibold text-[#0b4f8a] hover:underline"
                        onClick={() => onView(apt)}
                      >
                        {apt.referenceId}
                      </button>
                    </td>
                  ) : null}
                  {show("patient") ? (
                    <td className="px-3 py-3.5">
                      <Link
                        href={consoleRoutes.patientDetail(apt.patientId)}
                        className="font-medium text-navy hover:text-[#0b4f8a]"
                      >
                        {apt.patientName}
                      </Link>
                    </td>
                  ) : null}
                  {show("phone") ? (
                    <td className="px-3 py-3.5 text-muted-foreground">
                      {formatAppointmentPhone(apt.phoneCountryCode, apt.patientPhone)}
                    </td>
                  ) : null}
                  {show("treatment") ? (
                    <td className="max-w-[10rem] truncate px-3 py-3.5">
                      {apt.treatmentName}
                    </td>
                  ) : null}
                  {show("doctor") ? (
                    <td className="px-3 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <DoctorAvatar
                          name={apt.doctorName}
                          initials={doctorInitials}
                          imageSrc={apt.doctorImageSrc || undefined}
                          size="sm"
                        />
                        <span className="max-w-[8rem] truncate">
                          {apt.doctorName}
                        </span>
                      </div>
                    </td>
                  ) : null}
                  {show("date") ? (
                    <td className="px-3 py-3.5 tabular-nums">{apt.appointmentDate}</td>
                  ) : null}
                  {show("time") ? (
                    <td className="px-3 py-3.5 tabular-nums text-muted-foreground">
                      {formatAppointmentTimeRange(apt.startTime, apt.endTime)}
                    </td>
                  ) : null}
                  {show("patientType") ? (
                    <td className="px-3 py-3.5 capitalize">{apt.patientType}</td>
                  ) : null}
                  {show("source") ? (
                    <td className="px-3 py-3.5 capitalize">{apt.bookingSource}</td>
                  ) : null}
                  {show("status") ? (
                    <td className="px-3 py-3.5">
                      <AppointmentStatusBadge status={apt.status} />
                    </td>
                  ) : null}
                  {show("created") ? (
                    <td className="px-3 py-3.5 text-xs text-muted-foreground">
                      {apt.createdAt.slice(0, 10)}
                    </td>
                  ) : null}
                  {show("actions") ? (
                    <td className="overflow-visible px-4 py-3.5 text-right">
                      <AppointmentActionsMenu
                        appointment={apt}
                        menuOpensUp={menuOpensUp}
                        onView={onView}
                        onEdit={onEdit}
                        onConfirm={onConfirm}
                        onReschedule={onReschedule}
                        onComplete={onComplete}
                        onNoShow={onNoShow}
                        onCancel={onCancel}
                        onDelete={onDelete}
                      />
                    </td>
                  ) : null}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}