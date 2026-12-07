"use client";

import { useMemo, useState } from "react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { DoctorProfileCard } from "@/components/sections/doctors/doctor-profile-card";
import {
  buildDoctorSpecialtyFilters,
  doctorsPageContent,
  type DoctorSpecialtyFilter,
} from "@/data/doctors";
import type { DoctorProfile } from "@/types/home";
import { cn } from "@/lib/utils";

type DoctorsDirectoryProps = {
  doctors: DoctorProfile[];
};

export function DoctorsDirectory({ doctors }: DoctorsDirectoryProps) {
  const specialtyFilters = useMemo(
    () => buildDoctorSpecialtyFilters(doctors),
    [doctors],
  );
  const [specialty, setSpecialty] =
    useState<DoctorSpecialtyFilter>("All");

  const filtered = useMemo(() => {
    if (specialty === "All") return doctors;
    return doctors.filter((doctor) => doctor.specialty === specialty);
  }, [doctors, specialty]);

  return (
    <SectionWrapper
      id="doctors-directory"
      tone="blue"
      className="relative overflow-x-clip scroll-mt-28"
      aria-labelledby="doctors-directory-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgb(14_165_233/0.1),transparent_48%)]"
        aria-hidden
      />

      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <ScrollReveal className="max-w-2xl">
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
            {doctorsPageContent.directory.eyebrow}
          </p>
          <h2
            id="doctors-directory-heading"
            className="font-heading mt-3 text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance text-navy"
          >
            {doctorsPageContent.directory.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
            {doctorsPageContent.directory.description}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-semibold text-navy">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "specialist" : "specialists"}
          </p>
        </ScrollReveal>
      </div>

      <ScrollReveal delay={0.05} className="relative mt-8">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter doctors by specialty"
        >
          {specialtyFilters.map((item) => {
            const isActive = item === specialty;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSpecialty(item)}
                className={cn(
                  "rounded-full border px-3.5 py-2 text-sm font-medium transition-[color,background-color,border-color,box-shadow] duration-300",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-[0_10px_22px_rgb(11_79_138/0.22)]"
                    : "border-sky-200/90 bg-white/85 text-navy hover:border-primary/40 hover:text-primary",
                )}
              >
                {item}
              </button>
            );
          })}
        </div>
      </ScrollReveal>

      {doctors.length === 0 ? (
        <p className="mt-10 rounded-[1rem] border border-dashed border-sky-200 bg-white/70 px-6 py-10 text-center text-slate-600">
          No clinicians are published on the website yet.
        </p>
      ) : (
        <StaggerContainer className="relative mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {filtered.map((doctor) => (
            <StaggerItem key={doctor.slug}>
              <DoctorProfileCard doctor={doctor} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}

      {doctors.length > 0 && filtered.length === 0 ? (
        <p className="mt-10 rounded-[1rem] border border-dashed border-sky-200 bg-white/70 px-6 py-10 text-center text-slate-600">
          No published specialists match this filter yet.
        </p>
      ) : null}
    </SectionWrapper>
  );
}
