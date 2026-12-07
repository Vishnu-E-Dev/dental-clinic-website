"use client";

import Image from "next/image";
import { Check, Users } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  demoAvailableDaysLabel,
  demoWorkingWeekdays,
} from "@/features/booking/lib/doctor-match";
import { getDoctorCardImageUrl } from "@/lib/public-doctors/image-url";
import { ANY_DOCTOR_SLUG } from "@/features/booking/types";
import type { DoctorProfile } from "@/types/home";
import { cn } from "@/lib/utils";

type DoctorStepProps = {
  doctors: DoctorProfile[];
  selectedSlug: string;
  onSelect: (slug: string) => void;
  isLoading?: boolean;
};

export function DoctorStep({
  doctors,
  selectedSlug,
  onSelect,
  isLoading,
}: DoctorStepProps) {
  const reduceMotion = useReducedMotion();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Header />
        <div className="h-16 animate-pulse rounded-xl border border-sky-100 bg-sky-50/70" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-44 animate-pulse rounded-2xl border border-sky-100 bg-sky-50/70"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Header />

      <motion.button
        type="button"
        onClick={() => onSelect(ANY_DOCTOR_SLUG)}
        whileTap={reduceMotion ? undefined : { scale: 0.99 }}
        className={cn(
          "flex w-full items-center gap-3 rounded-xl border bg-white px-3.5 py-3 text-left transition-colors",
          selectedSlug === ANY_DOCTOR_SLUG
            ? "border-[#0b4f8a] bg-[#0b4f8a]/[0.05] ring-2 ring-[#0b4f8a]/20"
            : "border-sky-200/90 hover:border-[#0b4f8a]/40 hover:bg-sky-50/50",
        )}
        aria-pressed={selectedSlug === ANY_DOCTOR_SLUG}
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#0b4f8a]">
          <Users className="size-5" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="font-heading block text-[0.95rem] font-bold text-navy">
            Any available doctor
          </span>
          <span className="mt-0.5 block text-[0.72rem] text-slate-500">
            We’ll assign a suitable clinician for your slot
          </span>
        </span>
        <span
          className={cn(
            "flex size-5 shrink-0 items-center justify-center rounded-full border",
            selectedSlug === ANY_DOCTOR_SLUG
              ? "border-[#0b4f8a] bg-[#0b4f8a] text-white"
              : "border-sky-200 text-transparent",
          )}
        >
          <Check className="size-3" aria-hidden />
        </span>
      </motion.button>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {doctors.map((doctor) => {
          const selected = selectedSlug === doctor.slug;
          const weekdays = demoWorkingWeekdays(doctor.workingDays);
          const imageSrc = getDoctorCardImageUrl(doctor);
          return (
            <motion.button
              key={doctor.slug}
              type="button"
              onClick={() => onSelect(doctor.slug)}
              whileTap={reduceMotion ? undefined : { scale: 0.985 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              className={cn(
                "overflow-hidden rounded-2xl border bg-white text-left transition-colors",
                selected
                  ? "border-[#0b4f8a] ring-2 ring-[#0b4f8a]/20"
                  : "border-sky-200/90 hover:border-[#0b4f8a]/40",
              )}
              aria-pressed={selected}
            >
              <div className="relative aspect-[4/3] bg-sky-50">
                {imageSrc ? (
                  <Image
                    src={imageSrc}
                    alt={doctor.imageAlt}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 640px) 50vw, 200px"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center font-heading text-2xl font-bold text-navy">
                    {doctor.initials}
                  </div>
                )}
                <span
                  className={cn(
                    "absolute top-2.5 right-2.5 flex size-6 items-center justify-center rounded-full border bg-white/95 shadow-sm",
                    selected
                      ? "border-[#0b4f8a] bg-[#0b4f8a] text-white"
                      : "border-sky-200 text-transparent",
                  )}
                >
                  <Check className="size-3.5" aria-hidden />
                </span>
              </div>

              <div className="space-y-1 p-3">
                <p className="text-[0.62rem] font-semibold tracking-[0.12em] text-[#0b4f8a] uppercase">
                  {doctor.specialty}
                </p>
                <h3 className="font-heading truncate text-[0.98rem] font-bold text-navy">
                  {doctor.name}
                </h3>
                <p className="truncate text-[0.72rem] text-slate-500">
                  {doctor.experienceLabel}
                  <span aria-hidden> · </span>
                  {demoAvailableDaysLabel(weekdays)}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {doctors.length === 0 ? (
        <p className="rounded-xl border border-dashed border-sky-200 bg-sky-50/60 px-4 py-8 text-center text-sm text-slate-600">
          No matching clinicians for this treatment yet. Choose another treatment
          or pick “Any available doctor”.
        </p>
      ) : null}
    </div>
  );
}

function Header() {
  return (
    <div>
      <h2 className="font-heading text-xl font-bold tracking-tight text-navy sm:text-2xl">
        Choose your clinician
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Pick a doctor, or let us assign anyone available.
      </p>
    </div>
  );
}
