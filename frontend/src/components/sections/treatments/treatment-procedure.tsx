"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionWrapper } from "@/components/common/section-wrapper";
import type { TreatmentDetail } from "@/types/treatment";
import { cn } from "@/lib/utils";

type TreatmentProcedureProps = {
  treatment: TreatmentDetail;
};

export function TreatmentProcedure({ treatment }: TreatmentProcedureProps) {
  const layout = treatment.layout.procedure;

  return (
    <SectionWrapper
      tone="blue"
      className="relative overflow-x-clip"
      aria-labelledby="treatment-procedure-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgb(14_165_233/0.12),transparent_45%)]"
        aria-hidden
      />

      <ScrollReveal className="relative max-w-2xl">
        <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
          Procedure
        </p>
        <h2
          id="treatment-procedure-heading"
          className="font-heading mt-4 text-[clamp(1.7rem,3vw,2.45rem)] leading-[1.12] font-bold tracking-[-0.035em] text-navy"
        >
          {treatment.procedureTitle}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
          {treatment.procedureIntro}
        </p>
      </ScrollReveal>

      {layout === "rail" ? (
        <StaggerContainer className="relative mt-12 space-y-8 before:absolute before:top-8 before:bottom-8 before:left-[1.55rem] before:w-px before:bg-sky-200/90 md:before:left-1/2 md:before:-translate-x-1/2">
          {treatment.procedureSteps.map((step, index) => {
            const reverse = index % 2 === 1;
            return (
              <StaggerItem key={step.id}>
                <article
                  className={cn(
                    "relative grid items-center gap-5 md:grid-cols-2 md:gap-10",
                    reverse && "md:[&>*:first-child]:order-2",
                  )}
                >
                  <div className="relative overflow-hidden rounded-[1.35rem] border border-white/80 shadow-[0_18px_40px_rgb(15_39_66/0.1)]">
                    <div className="relative aspect-[5/4]">
                      <Image
                        src={step.image.src}
                        alt={step.image.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 40vw"
                        className="object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                      />
                    </div>
                    <span className="absolute top-3 left-3 rounded-full bg-navy px-3 py-1 text-[0.7rem] font-bold tracking-[0.12em] text-white uppercase">
                      Step {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="md:px-2">
                    <h3 className="font-heading text-xl font-bold tracking-tight text-navy md:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 md:text-base">
                      {step.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      ) : layout === "zigzag" ? (
        <div className="relative mt-12 space-y-10">
          {treatment.procedureSteps.map((step, index) => {
            const reverse = index % 2 === 1;
            return (
              <ScrollReveal key={step.id} delay={index * 0.05}>
                <article
                  className={cn(
                    "grid items-stretch overflow-hidden rounded-[1.5rem] border border-sky-200/70 bg-white shadow-[0_16px_40px_rgb(15_39_66/0.07)] lg:grid-cols-[1.05fr_0.95fr]",
                    reverse && "lg:grid-cols-[0.95fr_1.05fr]",
                  )}
                >
                  <div
                    className={cn(
                      "relative min-h-[14rem]",
                      reverse && "lg:order-2",
                    )}
                  >
                    <Image
                      src={step.image.src}
                      alt={step.image.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                  <div
                    className={cn(
                      "flex flex-col justify-center px-6 py-7 sm:px-8",
                      reverse && "lg:order-1",
                    )}
                  >
                    <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-primary uppercase">
                      Step {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="font-heading mt-2 text-2xl font-bold text-navy">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">
                      {step.description}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      ) : (
        <StaggerContainer className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {treatment.procedureSteps.map((step, index) => (
            <StaggerItem key={step.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-sky-200/80 bg-white shadow-[0_14px_34px_rgb(15_39_66/0.06)] transition-transform duration-400 hover:-translate-y-1.5">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={step.image.src}
                    alt={step.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-navy/85 px-2.5 py-1 text-[0.65rem] font-bold tracking-[0.1em] text-white uppercase backdrop-blur-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-heading text-lg font-bold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}
    </SectionWrapper>
  );
}
