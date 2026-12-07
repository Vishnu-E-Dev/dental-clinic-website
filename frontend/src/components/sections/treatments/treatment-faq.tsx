"use client";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { FaqAccordion } from "@/components/common/faq-accordion";
import { SectionWrapper } from "@/components/common/section-wrapper";
import type { TreatmentDetail } from "@/types/treatment";

type TreatmentFaqProps = {
  treatment: TreatmentDetail;
};

export function TreatmentFaq({ treatment }: TreatmentFaqProps) {
  return (
    <SectionWrapper
      className="relative overflow-x-clip"
      aria-labelledby="treatment-faq-heading"
    >
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <ScrollReveal>
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
            FAQs
          </p>
          <h2
            id="treatment-faq-heading"
            className="font-heading mt-4 text-[clamp(1.7rem,3vw,2.45rem)] leading-[1.12] font-bold tracking-[-0.035em] text-navy"
          >
            Common questions about {treatment.name.toLowerCase()}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Demonstration answers for interface development. Replace with
            clinic-approved guidance.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <FaqAccordion
            variant="premium"
            items={treatment.faqs.map((item) => ({
              id: item.id,
              question: item.question,
              answer: item.answer,
            }))}
          />
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}
