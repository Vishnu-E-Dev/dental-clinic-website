"use client";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { BeforeAfterSlider } from "@/components/common/before-after-slider";
import { SectionWrapper } from "@/components/common/section-wrapper";
import type { TreatmentDetail } from "@/types/treatment";

type TreatmentBeforeAfterProps = {
  treatment: TreatmentDetail;
};

export function TreatmentBeforeAfter({ treatment }: TreatmentBeforeAfterProps) {
  if (!treatment.beforeAfter) return null;

  const pair = treatment.beforeAfter;

  return (
    <SectionWrapper
      tone="muted"
      className="relative overflow-x-clip"
      aria-labelledby="treatment-before-after-heading"
    >
      <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <ScrollReveal>
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
            Smile comparison
          </p>
          <h2
            id="treatment-before-after-heading"
            className="font-heading mt-4 text-[clamp(1.7rem,3vw,2.45rem)] leading-[1.12] font-bold tracking-[-0.035em] text-navy"
          >
            {pair.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
            {pair.description}
          </p>
          <p className="mt-4 text-xs font-medium tracking-wide text-slate-500 uppercase">
            Illustrative demonstration imagery only
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <BeforeAfterSlider
            beforeSrc={pair.beforeSrc}
            afterSrc={pair.afterSrc}
            beforeAlt={`Illustrative before image for ${treatment.name}`}
            afterAlt={`Illustrative after image for ${treatment.name}`}
            title={pair.title}
            description={pair.description}
            category={treatment.name}
            showCaption={false}
            faceFramed
            enableHoverZoom
            iconHandle
            demonstrationLabel="Illustrative"
            aspectClassName="aspect-[5/4] sm:aspect-[4/3]"
            className="border-sky-200/80 shadow-[0_24px_50px_rgb(15_39_66/0.12)]"
            sizes="(max-width: 1024px) 100vw, 55vw"
          />
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}
