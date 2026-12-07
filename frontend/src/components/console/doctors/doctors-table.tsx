"use client";

import Link from "next/link";
import { Pencil, Star } from "lucide-react";
import { DoctorActionsMenu } from "@/components/console/doctors/doctor-actions-menu";
import { DoctorAvatar } from "@/components/console/doctors/doctor-avatar";
import {
  DoctorActiveBadge,
  DoctorAvailabilityBadge,
} from "@/components/console/doctors/doctor-status-badge";
import { Button } from "@/components/ui/button";
import { consoleRoutes } from "@/config/console-routes";
import { formatDoctorDate } from "@/lib/console-doctors";
import { cn } from "@/lib/utils";
import type { ConsoleDoctor } from "@/types/console-doctor";

type DoctorsTableProps = {
  doctors: ConsoleDoctor[];
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  onToggleActive: (doctor: ConsoleDoctor) => void;
  onDelete: (doctor: ConsoleDoctor) => void;
};

export function DoctorsTable({
  doctors,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  onToggleActive,
  onDelete,
}: DoctorsTableProps) {
  const allSelected =
    doctors.length > 0 && doctors.every((doctor) => selectedIds.has(doctor.id));

  return (
    <div className="overflow-visible rounded-2xl border border-sky-100 bg-white shadow-[0_10px_30px_rgb(15_39_66/0.05)]">
      <div className="overflow-x-auto overflow-y-visible">
        <table className="w-full min-w-[1100px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-sky-100 bg-slate-50/80 text-[0.7rem] tracking-[0.08em] text-slate-500 uppercase">
              <th className="px-4 py-3.5">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={onToggleSelectAll}
                  aria-label="Select all doctors on this page"
                  className="size-4 rounded border-slate-300 accent-[#0b4f8a]"
                />
              </th>
              <th className="px-3 py-3.5 font-semibold">Doctor</th>
              <th className="px-3 py-3.5 font-semibold">Designation</th>
              <th className="px-3 py-3.5 font-semibold">Specialization</th>
              <th className="px-3 py-3.5 font-semibold">Qualifications</th>
              <th className="px-3 py-3.5 font-semibold">Experience</th>
              <th className="px-3 py-3.5 font-semibold">Availability</th>
              <th className="px-3 py-3.5 font-semibold">Featured</th>
              <th className="px-3 py-3.5 font-semibold">Order</th>
              <th className="px-3 py-3.5 font-semibold">Status</th>
              <th className="px-3 py-3.5 font-semibold">Updated</th>
              <th className="px-4 py-3.5 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doctor, rowIndex) => {
              const selected = selectedIds.has(doctor.id);
              const menuOpensUp =
                doctors.length >= 2 && rowIndex >= doctors.length - 2;
              return (
                <tr
                  key={doctor.id}
                  className={cn(
                    "border-b border-slate-100 transition-colors last:border-0",
                    doctor.isActive
                      ? "hover:bg-sky-50/50"
                      : "bg-orange-50/90 hover:bg-orange-50",
                    selected && doctor.isActive && "bg-sky-50/70",
                    selected && !doctor.isActive && "bg-orange-100/80",
                  )}
                >
                  <td className="px-4 py-3.5">
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => onToggleSelect(doctor.id)}
                      aria-label={`Select ${doctor.name}`}
                      className="size-4 rounded border-slate-300 accent-[#0b4f8a]"
                    />
                  </td>
                  <td className="px-3 py-3.5">
                    <Link
                      href={consoleRoutes.doctorDetail(doctor.id)}
                      className="group flex items-center gap-3"
                    >
                      <DoctorAvatar
                        name={doctor.name}
                        initials={doctor.initials}
                        imageSrc={doctor.imageSrc}
                        imageAlt={doctor.imageAlt}
                        size="sm"
                      />
                      <span className="font-medium text-navy group-hover:text-[#0b4f8a]">
                        {doctor.name}
                      </span>
                    </Link>
                  </td>
                  <td className="px-3 py-3.5 text-slate-600">
                    {doctor.designation}
                  </td>
                  <td className="px-3 py-3.5">
                    <span className="rounded-lg bg-sky-50 px-2 py-1 text-xs font-medium text-sky-800">
                      {doctor.specialty}
                    </span>
                  </td>
                  <td className="max-w-[180px] truncate px-3 py-3.5 text-slate-600">
                    {doctor.qualification}
                  </td>
                  <td className="px-3 py-3.5 tabular-nums text-slate-700">
                    {doctor.yearsExperience} yrs
                  </td>
                  <td className="px-3 py-3.5">
                    <DoctorAvailabilityBadge available={doctor.isAvailable} />
                  </td>
                  <td className="px-3 py-3.5">
                    {doctor.isFeatured ? (
                      <span
                        className="inline-flex items-center gap-1 text-amber-600"
                        title="Featured doctor"
                      >
                        <Star className="size-3.5 fill-current" />
                        Yes
                      </span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="px-3 py-3.5 tabular-nums text-slate-600">
                    {doctor.sortOrder}
                  </td>
                  <td className="px-3 py-3.5">
                    <DoctorActiveBadge active={doctor.isActive} />
                  </td>
                  <td className="px-3 py-3.5 whitespace-nowrap text-slate-500">
                    {formatDoctorDate(doctor.updatedAt)}
                  </td>
                  <td className="overflow-visible px-4 py-3.5">
                    <div className="relative flex items-center justify-end gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        className="text-muted-foreground"
                        aria-label={`Edit ${doctor.name}`}
                        title="Edit"
                        render={
                          <Link href={consoleRoutes.doctorEdit(doctor.id)} />
                        }
                      >
                        <Pencil className="size-3.5" />
                      </Button>
                      <DoctorActionsMenu
                        doctor={doctor}
                        menuOpensUp={menuOpensUp}
                        onToggleActive={onToggleActive}
                        onDelete={onDelete}
                      />
                    </div>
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
