"use client";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { Container } from "@/components/layout/container";
import {
  patientFirstVisit,
  patientInfoSectionIds,
} from "@/data/patient-information";

export function PatientFirstVisit() {
  return (
    <section
      id={patientInfoSectionIds.firstVisit}
      className="section-y relative isolate scroll-mt-[7.5rem] overflow-hidden bg-white lg:scroll-mt-[9.5rem]"
      aria-labelledby="first-visit-heading"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[linear-gradient(180deg,#eef6fb_0%,rgba(255,255,255,0)_100%)]"
        aria-hidden
      />

      <Container className="relative z-10">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
            {patientFirstVisit.eyebrow}
          </p>
          <h2
            id="first-visit-heading"
            className="font-heading mt-4 text-[clamp(1.85rem,3.2vw,2.65rem)] leading-[1.08] font-bold tracking-[-0.035em] text-balance text-navy"
          >
            {patientFirstVisit.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600">
            {patientFirstVisit.description}
          </p>
        </ScrollReveal>

        <StaggerContainer className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {patientFirstVisit.steps.map((step) => (
            <StaggerItem key={step.id} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.45rem] border border-sky-100/90 bg-white p-5 shadow-[0_14px_36px_rgb(15_39_66/0.05)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgb(11_79_138/0.12)] md:p-6">
                <p className="font-heading text-[2rem] leading-none font-bold tracking-[-0.05em] text-sky-100 transition-colors group-hover:text-sky-200">
                  {String(step.step).padStart(2, "0")}
                </p>
                <h3 className="font-heading mt-5 text-lg font-bold tracking-tight text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
                <div
                  className="mt-5 h-[2px] w-10 rounded-full bg-gradient-to-r from-primary to-sky-400 transition-all duration-500 group-hover:w-16"
                  aria-hidden
                />
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <p className="mt-6 text-center text-xs text-slate-500">
          {patientFirstVisit.disclaimer}
        </p>
      </Container>
    </section>
  );
}
