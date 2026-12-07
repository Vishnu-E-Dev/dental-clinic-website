"use client";

import Image from "next/image";
import { useState } from "react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { SectionWrapper } from "@/components/common/section-wrapper";
import {
  patientInfoSectionIds,
  patientPreTreatment,
} from "@/data/patient-information";
import { cn } from "@/lib/utils";

export function PatientPreTreatment() {
  const [activeId, setActiveId] = useState<string>(
    patientPreTreatment.treatments[0]?.id ?? "general-dentistry",
  );
  const active =
    patientPreTreatment.treatments.find((item) => item.id === activeId) ??
    patientPreTreatment.treatments[0];

  return (
    <SectionWrapper
      id={patientInfoSectionIds.preTreatment}
      tone="muted"
      className="scroll-mt-[7.5rem] lg:scroll-mt-[9.5rem]"
      aria-labelledby="pre-treatment-heading"
    >
      <ScrollReveal>
        <SectionHeading
          eyebrow={patientPreTreatment.eyebrow}
          title={patientPreTreatment.title}
          titleId="pre-treatment-heading"
          description={patientPreTreatment.description}
        />
        <p className="mt-4 max-w-2xl rounded-xl border border-sky-200/80 bg-white/80 px-4 py-3 text-sm text-slate-600">
          {patientPreTreatment.clinicalReviewNote}
        </p>
      </ScrollReveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
        <ScrollReveal>
          <div
            role="tablist"
            aria-label="Pre-treatment topics"
            className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible"
          >
            {patientPreTreatment.treatments.map((treatment) => {
              const selected = treatment.id === activeId;
              return (
                <button
                  key={treatment.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(treatment.id)}
                  className={cn(
                    "min-w-[12.5rem] rounded-[1.1rem] border px-4 py-3.5 text-left transition-[transform,background-color,border-color,box-shadow] duration-300 lg:min-w-0",
                    selected
                      ? "border-primary/30 bg-navy text-white shadow-[0_14px_30px_rgb(15_39_66/0.18)]"
                      : "border-sky-200/80 bg-white text-navy hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-md",
                  )}
                >
                  <span className="font-heading block text-sm font-bold tracking-tight sm:text-[0.95rem]">
                    {treatment.label}
                  </span>
                  <span
                    className={cn(
                      "mt-1 block text-xs leading-relaxed",
                      selected ? "text-white/70" : "text-slate-500",
                    )}
                  >
                    {treatment.summary}
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div
            role="tabpanel"
            className="overflow-hidden rounded-[1.6rem] border border-sky-200/80 bg-white shadow-[0_20px_48px_rgb(15_39_66/0.08)]"
          >
            <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[21/9]">
              <Image
                key={active.id}
                src={active.imageSrc}
                alt={active.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(15_39_66/0.55)_0%,transparent_65%)]" />
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6">
                <p className="font-heading text-2xl font-bold text-white">
                  {active.label}
                </p>
                <p className="mt-1 max-w-xl text-sm text-white/80">
                  {active.summary}
                </p>
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <ol className="grid gap-3 sm:grid-cols-2">
                {active.instructions.map((instruction, index) => (
                  <li
                    key={instruction}
                    className="rounded-2xl border border-sky-100 bg-[linear-gradient(165deg,#f8fbff_0%,#ffffff_100%)] p-4"
                  >
                    <span className="font-heading text-xs font-bold tracking-[0.12em] text-primary uppercase">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {instruction}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}
