"use client";

import { CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionWrapper } from "@/components/common/section-wrapper";
import type { TreatmentDetail } from "@/types/treatment";

type TreatmentOverviewProps = {
  treatment: TreatmentDetail;
};

export function TreatmentOverview({ treatment }: TreatmentOverviewProps) {
  return (
    <SectionWrapper
      id="treatment-overview"
      className="relative scroll-mt-28 overflow-x-clip"
      aria-labelledby="treatment-overview-heading"
    >
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <ScrollReveal>
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
            Treatment overview
          </p>
          <h2
            id="treatment-overview-heading"
            className="font-heading mt-4 text-[clamp(1.7rem,3vw,2.45rem)] leading-[1.12] font-bold tracking-[-0.035em] text-navy"
          >
            {treatment.name} at a glance
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 md:text-lg">
            {treatment.overview}
          </p>
        </ScrollReveal>

        <StaggerContainer className="space-y-3">
          {treatment.overviewPoints.map((point) => (
            <StaggerItem key={point}>
              <div className="flex gap-3 rounded-[1.1rem] border border-sky-100 bg-[linear-gradient(160deg,#ffffff_0%,#f5faff_100%)] p-4 shadow-[0_10px_28px_rgb(15_39_66/0.04)] transition-transform duration-300 hover:-translate-y-0.5">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                <p className="text-sm leading-relaxed text-slate-600 md:text-[0.95rem]">
                  {point}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SectionWrapper>
  );
}
