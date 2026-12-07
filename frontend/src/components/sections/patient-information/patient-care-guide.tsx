"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { Container } from "@/components/layout/container";
import {
  patientCareGuide,
  patientInfoSectionIds,
} from "@/data/patient-information";
import { cn } from "@/lib/utils";

const softTween = {
  type: "tween" as const,
  duration: 0.35,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function PatientCareGuide() {
  const reduceMotion = useReducedMotion();
  type ModeId = (typeof patientCareGuide.modes)[number]["id"];
  const [modeId, setModeId] = useState<ModeId>(
    patientCareGuide.modes[0]?.id ?? "pre",
  );
  const activeMode =
    patientCareGuide.modes.find((mode) => mode.id === modeId) ??
    patientCareGuide.modes[0];

  return (
    <section
      id={patientInfoSectionIds.careGuide}
      className="section-y relative isolate scroll-mt-[7.5rem] overflow-hidden bg-[linear-gradient(180deg,#f7fbfe_0%,#ffffff_48%,#f5f9fd_100%)] lg:scroll-mt-[9.5rem]"
      aria-labelledby="care-guide-heading"
    >
      <div
        className="pointer-events-none absolute top-[-10%] right-[-8%] size-[22rem] rounded-full bg-[radial-gradient(circle,rgb(14_165_233/0.12),transparent_70%)] blur-3xl"
        aria-hidden
      />

      <Container className="relative z-10">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white/80 px-3.5 py-1.5 shadow-[0_10px_28px_rgb(15_39_66/0.05)] backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden />
            <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-primary uppercase">
              {patientCareGuide.eyebrow}
            </p>
          </div>
          <h2
            id="care-guide-heading"
            className="font-heading mt-5 text-[clamp(1.85rem,3.2vw,2.65rem)] leading-[1.08] font-bold tracking-[-0.035em] text-balance text-navy"
          >
            {patientCareGuide.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600">
            {patientCareGuide.description}
          </p>
        </ScrollReveal>

        <div
          className="mx-auto mt-8 flex w-fit gap-1 rounded-full border border-sky-100 bg-white/90 p-1.5 shadow-[0_12px_30px_rgb(15_39_66/0.06)]"
          role="tablist"
          aria-label="Care guide mode"
        >
          {patientCareGuide.modes.map((mode) => {
            const active = mode.id === modeId;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setModeId(mode.id)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  active ? "text-white" : "text-slate-600 hover:text-primary",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId={reduceMotion ? undefined : "care-guide-pill"}
                    className="absolute inset-0 rounded-full bg-navy"
                    transition={softTween}
                    aria-hidden
                  />
                ) : null}
                <span className="relative z-10">{mode.label}</span>
              </button>
            );
          })}
        </div>

        <StaggerContainer className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
          {activeMode?.items.map((item, index) => (
            <StaggerItem key={`${activeMode.id}-${item.id}`} className="h-full">
              <article className="flex h-full flex-col rounded-[1.45rem] border border-sky-100/90 bg-white/90 p-5 shadow-[0_14px_36px_rgb(15_39_66/0.05)] backdrop-blur-sm md:p-6">
                <p className="font-heading text-[1.5rem] leading-none font-bold tracking-[-0.04em] text-sky-200">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-heading mt-4 text-lg font-bold tracking-tight text-navy">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-500">{item.summary}</p>
                <ul className="mt-4 space-y-2.5">
                  {item.instructions.map((line) => (
                    <li
                      key={line}
                      className="relative pl-3.5 text-sm leading-relaxed text-slate-600 before:absolute before:top-2 before:left-0 before:size-1.5 before:rounded-full before:bg-primary/70"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
