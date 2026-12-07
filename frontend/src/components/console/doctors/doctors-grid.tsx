"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Eye, Pencil, Star } from "lucide-react";
import { DoctorActionsMenu } from "@/components/console/doctors/doctor-actions-menu";
import { DoctorAvatar } from "@/components/console/doctors/doctor-avatar";
import {
  DoctorActiveBadge,
  DoctorAvailabilityBadge,
} from "@/components/console/doctors/doctor-status-badge";
import { Button } from "@/components/ui/button";
import { consoleRoutes } from "@/config/console-routes";
import { cn } from "@/lib/utils";
import type { ConsoleDoctor } from "@/types/console-doctor";

type DoctorsGridProps = {
  doctors: ConsoleDoctor[];
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
  onToggleActive: (doctor: ConsoleDoctor) => void;
  onDelete: (doctor: ConsoleDoctor) => void;
};

export function DoctorsGrid({
  doctors,
  selectedIds,
  onToggleSelect,
  onToggleActive,
  onDelete,
}: DoctorsGridProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {doctors.map((doctor, index) => {
        const selected = selectedIds.has(doctor.id);
        return (
          <motion.article
            key={doctor.id}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.35,
              delay: Math.min(index * 0.04, 0.24),
              ease: [0.16, 1, 0.3, 1],
            }}
            className={cn(
              "group relative overflow-hidden rounded-2xl border p-5 shadow-[0_10px_30px_rgb(15_39_66/0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgb(15_39_66/0.1)]",
              doctor.isActive
                ? "border-sky-100 bg-white"
                : "border-orange-200/80 bg-orange-50/90",
            )}
          >
            <div className="absolute top-4 left-4 z-10">
              <input
                type="checkbox"
                checked={selected}
                onChange={() => onToggleSelect(doctor.id)}
                aria-label={`Select ${doctor.name}`}
                className="size-4 rounded border-slate-300 accent-[#0b4f8a]"
              />
            </div>
            <div className="absolute top-3 right-3 z-10">
              <DoctorActionsMenu
                doctor={doctor}
                onToggleActive={onToggleActive}
                onDelete={onDelete}
              />
            </div>

            <div className="flex flex-col items-center pt-2 text-center">
              <div className="relative">
                <DoctorAvatar
                  name={doctor.name}
                  initials={doctor.initials}
                  imageSrc={doctor.imageSrc}
                  imageAlt={doctor.imageAlt}
                  size="xl"
                />
                {doctor.isFeatured ? (
                  <span
                    className="absolute -right-1 -bottom-1 flex size-7 items-center justify-center rounded-full bg-amber-400 text-white shadow"
                    title="Featured"
                  >
                    <Star className="size-3.5 fill-current" />
                  </span>
                ) : null}
              </div>
              <h3 className="font-heading mt-4 text-lg font-semibold text-navy">
                {doctor.name}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {doctor.designation}
              </p>
              <span className="mt-3 rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-800">
                {doctor.specialty}
              </span>
              <p className="mt-3 line-clamp-2 text-sm text-slate-600">
                {doctor.qualification}
              </p>
              <p className="mt-2 text-sm font-medium text-[#0b4f8a]">
                {doctor.yearsExperience} years experience
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                <DoctorAvailabilityBadge available={doctor.isAvailable} />
                <DoctorActiveBadge active={doctor.isActive} />
              </div>
            </div>

            <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="flex-1"
                render={<Link href={consoleRoutes.doctorDetail(doctor.id)} />}
              >
                <Eye className="size-3.5" />
                View
              </Button>
              <Button
                type="button"
                size="sm"
                className="flex-1"
                render={<Link href={consoleRoutes.doctorEdit(doctor.id)} />}
              >
                <Pencil className="size-3.5" />
                Edit
              </Button>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
