"use client";

import { Clock3, HeartPulse, ShieldAlert } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SectionWrapper } from "@/components/common/section-wrapper";
import type { TreatmentDetail } from "@/types/treatment";

type TreatmentRecoveryProps = {
  treatment: TreatmentDetail;
};

export function TreatmentRecovery({ treatment }: TreatmentRecoveryProps) {
  return (
    <SectionWrapper
      className="relative overflow-x-clip"
      aria-labelledby="treatment-recovery-heading"
    >
      <ScrollReveal className="max-w-2xl">
        <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
          Duration, risks & recovery
        </p>
        <h2
          id="treatment-recovery-heading"
          className="font-heading mt-4 text-[clamp(1.7rem,3vw,2.45rem)] leading-[1.12] font-bold tracking-[-0.035em] text-navy"
        >
          What to expect around your visit
        </h2>
      </ScrollReveal>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        <ScrollReveal>
          <article className="h-full rounded-[1.35rem] border border-sky-200/80 bg-[linear-gradient(165deg,#0b4f8a,#0a3d6b)] p-6 text-white shadow-[0_18px_40px_rgb(11_79_138/0.22)]">
            <Clock3 className="size-6 text-sky-200" aria-hidden />
            <h3 className="font-heading mt-4 text-xl font-bold">Duration</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              {treatment.duration}
            </p>
          </article>
        </ScrollReveal>

        <ScrollReveal delay={0.06}>
          <article className="h-full rounded-[1.35rem] border border-sky-200/80 bg-white p-6 shadow-[0_14px_34px_rgb(15_39_66/0.06)]">
            <ShieldAlert className="size-6 text-primary" aria-hidden />
            <h3 className="font-heading mt-4 text-xl font-bold text-navy">
              Considerations
            </h3>
            <ul className="mt-3 space-y-2.5">
              {treatment.risks.map((item) => (
                <li
                  key={item}
                  className="text-sm leading-relaxed text-slate-600 before:mr-2 before:text-primary before:content-['•']"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </ScrollReveal>

        <ScrollReveal delay={0.12}>
          <article className="h-full rounded-[1.35rem] border border-sky-200/80 bg-surface-blue p-6 shadow-[0_14px_34px_rgb(15_39_66/0.05)]">
            <HeartPulse className="size-6 text-primary" aria-hidden />
            <h3 className="font-heading mt-4 text-xl font-bold text-navy">
              Recovery notes
            </h3>
            <ul className="mt-3 space-y-2.5">
              {treatment.recovery.map((item) => (
                <li
                  key={item}
                  className="text-sm leading-relaxed text-slate-600 before:mr-2 before:text-primary before:content-['•']"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}
