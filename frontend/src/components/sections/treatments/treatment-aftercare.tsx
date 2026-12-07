"use client";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionWrapper } from "@/components/common/section-wrapper";
import type { TreatmentDetail } from "@/types/treatment";

type TreatmentAftercareProps = {
  treatment: TreatmentDetail;
};

export function TreatmentAftercare({ treatment }: TreatmentAftercareProps) {
  return (
    <SectionWrapper
      tone="blue"
      className="relative overflow-x-clip"
      aria-labelledby="treatment-aftercare-heading"
    >
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <ScrollReveal>
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
            Aftercare
          </p>
          <h2
            id="treatment-aftercare-heading"
            className="font-heading mt-4 text-[clamp(1.7rem,3vw,2.45rem)] leading-[1.12] font-bold tracking-[-0.035em] text-navy"
          >
            {treatment.aftercareTitle}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Placeholder guidance for interface development. Confirm all
            instructions with the clinic before publishing.
          </p>
        </ScrollReveal>

        <StaggerContainer className="grid gap-3 sm:grid-cols-2">
          {treatment.aftercare.map((item, index) => (
            <StaggerItem key={item}>
              <article className="h-full rounded-[1.2rem] border border-sky-200/80 bg-white p-5 shadow-[0_10px_28px_rgb(15_39_66/0.05)] transition-transform duration-300 hover:-translate-y-0.5">
                <p className="font-heading text-sm font-bold tracking-[0.12em] text-primary/75 uppercase">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 text-sm leading-relaxed font-medium text-navy md:text-[0.95rem]">
                  {item}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SectionWrapper>
  );
}
