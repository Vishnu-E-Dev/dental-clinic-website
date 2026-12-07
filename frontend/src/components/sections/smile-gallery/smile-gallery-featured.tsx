"use client";

import { Expand } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { BeforeAfterSlider } from "@/components/common/before-after-slider";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Button } from "@/components/ui/button";
import { smileGalleryFeatured } from "@/data/smile-gallery";

type SmileGalleryFeaturedProps = {
  onOpenPreview: (caseId: string) => void;
};

export function SmileGalleryFeatured({
  onOpenPreview,
}: SmileGalleryFeaturedProps) {
  const featured = smileGalleryFeatured;
  if (!featured) return null;

  return (
    <SectionWrapper
      tone="muted"
      className="relative overflow-x-clip"
      aria-labelledby="smile-featured-heading"
    >
      <div
        className="pointer-events-none absolute -top-16 right-[-8%] size-[22rem] rounded-full bg-sky-200/30 blur-3xl"
        aria-hidden
      />

      <div className="relative grid items-end gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <ScrollReveal className="max-w-xl">
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
            Featured transformation
          </p>
          <h2
            id="smile-featured-heading"
            className="font-heading mt-4 text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance text-navy"
          >
            {featured.title}
          </h2>
          <p className="mt-2 text-sm font-semibold tracking-[0.08em] text-primary/80 uppercase">
            {featured.category}
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
            {featured.description}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-500">
            {featured.treatmentFocus}
          </p>
          <Button
            className="mt-7 rounded-full px-5"
            onClick={() => onOpenPreview(featured.id)}
          >
            <Expand className="size-4" aria-hidden />
            Open full preview
          </Button>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <BeforeAfterSlider
            beforeSrc={featured.beforeSrc}
            afterSrc={featured.afterSrc}
            beforeAlt={`Illustrative before image for ${featured.title}`}
            afterAlt={`Illustrative after image for ${featured.title}`}
            title={featured.title}
            description={featured.description}
            category={featured.category}
            showCaption={false}
            faceFramed
            enableHoverZoom
            iconHandle
            demonstrationLabel="Illustrative"
            aspectClassName="aspect-[5/4] sm:aspect-[4/3] lg:aspect-[5/4]"
            className="border-sky-200/70 shadow-[0_28px_60px_rgb(15_39_66/0.14)]"
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
          />
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}
