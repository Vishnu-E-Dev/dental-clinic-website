"use client";

import Link from "next/link";
import { PatientActionsMenu } from "@/components/console/patients/patient-actions-menu";
import { PatientAvatar } from "@/components/console/patients/patient-avatar";
import { consoleRoutes } from "@/config/console-routes";
import { formatPatientPhone } from "@/lib/console-patients";
import { cn } from "@/lib/utils";
import type { ConsolePatient } from "@/types/console-patient";

type PatientsTableProps = {
  patients: ConsolePatient[];
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  onArchive: (patient: ConsolePatient) => void;
  onRestore: (patient: ConsolePatient) => void;
  onDelete: (patient: ConsolePatient) => void;
};

export function PatientsTable({
  patients,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  onArchive,
  onRestore,
  onDelete,
}: PatientsTableProps) {
  const allSelected =
    patients.length > 0 && patients.every((p) => selectedIds.has(p.id));

  return (
    <div className="overflow-visible rounded-2xl border border-sky-100 bg-white shadow-[0_10px_30px_rgb(15_39_66/0.05)]">
      <div className="overflow-x-auto overflow-y-visible">
        <table className="w-full min-w-[1000px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-sky-100 bg-slate-50/80 text-[0.7rem] tracking-[0.08em] text-slate-500 uppercase">
              <th className="px-4 py-3.5">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={onToggleSelectAll}
                  className="size-4 accent-[#0b4f8a]"
                />
              </th>
              <th className="px-3 py-3.5">Patient ID</th>
              <th className="px-3 py-3.5">Patient</th>
              <th className="px-3 py-3.5">Phone</th>
              <th className="px-3 py-3.5">Email</th>
              <th className="px-3 py-3.5">Type</th>
              <th className="px-3 py-3.5">Appointments</th>
              <th className="px-3 py-3.5">Last visit</th>
              <th className="px-3 py-3.5">Upcoming</th>
              <th className="px-3 py-3.5">Last doctor</th>
              <th className="px-3 py-3.5">Registered</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.length === 0 ? (
              <tr>
                <td colSpan={12} className="px-6 py-14 text-center text-muted-foreground">
                  No patients match your filters.
                </td>
              </tr>
            ) : null}
            {patients.map((patient, rowIndex) => {
              const selected = selectedIds.has(patient.id);
              const menuOpensUp =
                patients.length >= 2 && rowIndex >= patients.length - 2;
              return (
                <tr
                  key={patient.id}
                  className={cn(
                    "border-b border-slate-100 transition-colors last:border-0",
                    patient.archived
                      ? "bg-orange-50/90 hover:bg-orange-50"
                      : "hover:bg-sky-50/50",
                    selected && !patient.archived && "bg-sky-50/70",
                    selected && patient.archived && "bg-orange-100/80",
                  )}
                >
                  <td className="px-4 py-3.5">
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => onToggleSelect(patient.id)}
                      className="size-4 accent-[#0b4f8a]"
                    />
                  </td>
                  <td className="px-3 py-3.5 font-mono text-xs text-muted-foreground">
                    {patient.patientId}
                  </td>
                  <td className="px-3 py-3.5">
                    <Link
                      href={consoleRoutes.patientDetail(patient.id)}
                      className="group flex min-w-0 items-center gap-3"
                    >
                      <PatientAvatar name={patient.fullName} size="sm" />
                      <span className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-2">
                        <span className="truncate font-medium text-navy group-hover:text-[#0b4f8a]">
                          {patient.fullName}
                        </span>
                        {patient.archived ? (
                          <span className="w-fit shrink-0 rounded-full bg-orange-100 px-2 py-0.5 text-[0.65rem] font-semibold text-orange-800 ring-1 ring-orange-200/80">
                            Archived
                          </span>
                        ) : null}
                      </span>
                    </Link>
                  </td>
                  <td className="px-3 py-3.5 text-muted-foreground">
                    {formatPatientPhone(patient)}
                  </td>
                  <td className="max-w-[10rem] truncate px-3 py-3.5 text-muted-foreground">
                    {patient.email || "—"}
                  </td>
                  <td className="px-3 py-3.5 capitalize">{patient.patientType}</td>
                  <td className="px-3 py-3.5 tabular-nums">{patient.stats.total}</td>
                  <td className="px-3 py-3.5 text-muted-foreground">
                    {patient.lastAppointmentDate ?? "—"}
                  </td>
                  <td className="px-3 py-3.5 text-muted-foreground">
                    {patient.nextAppointmentDate ?? "—"}
                  </td>
                  <td className="max-w-[8rem] truncate px-3 py-3.5">
                    {patient.lastVisitedDoctorName ?? "—"}
                  </td>
                  <td className="px-3 py-3.5 text-xs text-muted-foreground">
                    {patient.registeredAt.slice(0, 10)}
                  </td>
                  <td className="overflow-visible px-4 py-3.5 text-right">
                    <PatientActionsMenu
                      patient={patient}
                      menuOpensUp={menuOpensUp}
                      onArchive={onArchive}
                      onRestore={onRestore}
                      onDelete={onDelete}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}