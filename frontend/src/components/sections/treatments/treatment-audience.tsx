"use client";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionWrapper } from "@/components/common/section-wrapper";
import type { TreatmentDetail } from "@/types/treatment";
import { cn } from "@/lib/utils";

type TreatmentAudienceProps = {
  treatment: TreatmentDetail;
};

export function TreatmentAudience({ treatment }: TreatmentAudienceProps) {
  return (
    <SectionWrapper
      tone="muted"
      className="relative overflow-x-clip"
      aria-labelledby="treatment-audience-heading"
    >
      <ScrollReveal className="max-w-2xl">
        <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
          Candidacy
        </p>
        <h2
          id="treatment-audience-heading"
          className="font-heading mt-4 text-[clamp(1.7rem,3vw,2.45rem)] leading-[1.12] font-bold tracking-[-0.035em] text-navy"
        >
          {treatment.audienceTitle}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
          {treatment.audienceIntro}
        </p>
      </ScrollReveal>

      <StaggerContainer className="mt-10 grid gap-4 sm:grid-cols-2">
        {treatment.audience.map((item, index) => (
          <StaggerItem key={item}>
            <article
              className={cn(
                "group relative h-full overflow-hidden rounded-[1.25rem] border border-sky-200/70 bg-white p-5 shadow-[0_12px_30px_rgb(15_39_66/0.05)] transition-[transform,box-shadow] duration-400 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgb(11_79_138/0.12)]",
                index % 2 === 1 && "sm:mt-6",
              )}
            >
              <span className="font-heading text-3xl font-bold tracking-[-0.04em] text-sky-200 transition-colors group-hover:text-primary/35">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 text-base leading-relaxed font-medium text-navy">
                {item}
              </p>
            </article>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  );
}
