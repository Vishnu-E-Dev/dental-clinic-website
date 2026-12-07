"use client";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionWrapper } from "@/components/common/section-wrapper";
import type { TreatmentDetail } from "@/types/treatment";
import { cn } from "@/lib/utils";

type TreatmentBenefitsProps = {
  treatment: TreatmentDetail;
};

export function TreatmentBenefits({ treatment }: TreatmentBenefitsProps) {
  const layout = treatment.layout.benefits;

  return (
    <SectionWrapper
      className="relative overflow-x-clip"
      aria-labelledby="treatment-benefits-heading"
    >
      <ScrollReveal className="max-w-2xl">
        <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
          Benefits
        </p>
        <h2
          id="treatment-benefits-heading"
          className="font-heading mt-4 text-[clamp(1.7rem,3vw,2.45rem)] leading-[1.12] font-bold tracking-[-0.035em] text-navy"
        >
          {treatment.benefitsTitle}
        </h2>
      </ScrollReveal>

      {layout === "list-panel" ? (
        <div className="mt-10 grid overflow-hidden rounded-[1.5rem] border border-sky-200/80 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="bg-navy px-6 py-8 text-white sm:px-8">
            <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-sky-200/80 uppercase">
              Why patients choose this pathway
            </p>
            <p className="font-heading mt-4 text-2xl font-bold tracking-tight">
              Clear advantages, explained without pressure.
            </p>
          </div>
          <StaggerContainer className="divide-y divide-sky-100 bg-white">
            {treatment.benefits.map((benefit) => (
              <StaggerItem key={benefit.title} className="px-6 py-5 sm:px-8">
                <h3 className="font-heading text-lg font-bold text-navy">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {benefit.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      ) : layout === "chips" ? (
        <StaggerContainer className="mt-10 flex flex-wrap gap-4">
          {treatment.benefits.map((benefit) => (
            <StaggerItem key={benefit.title} className="max-w-sm flex-1 basis-[16rem]">
              <article className="h-full rounded-[1.35rem] border border-sky-200/80 bg-[linear-gradient(160deg,#ffffff,#f3f9fd)] p-5 shadow-[0_12px_30px_rgb(15_39_66/0.05)] transition-transform duration-300 hover:-translate-y-1">
                <div className="mb-3 h-1.5 w-10 rounded-full bg-primary/70" aria-hidden />
                <h3 className="font-heading text-lg font-bold text-navy">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {benefit.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      ) : (
        <StaggerContainer className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {treatment.benefits.map((benefit, index) => (
            <StaggerItem key={benefit.title}>
              <article
                className={cn(
                  "group h-full rounded-[1.25rem] border border-sky-100 bg-white p-5 shadow-[0_12px_28px_rgb(15_39_66/0.05)] transition-[transform,box-shadow] duration-400 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgb(11_79_138/0.12)]",
                )}
              >
                <p className="font-heading text-2xl font-bold tracking-[-0.04em] text-sky-200 group-hover:text-primary/40">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-heading mt-3 text-lg font-bold text-navy">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {benefit.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}
    </SectionWrapper>
  );
}
