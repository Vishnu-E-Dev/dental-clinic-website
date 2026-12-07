"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { smileGalleryStories } from "@/data/smile-gallery";
import { cn } from "@/lib/utils";

export function SmileGalleryStories() {
  return (
    <SectionWrapper
      tone="blue"
      className="relative overflow-x-clip"
      aria-labelledby="smile-stories-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgb(14_165_233/0.12),transparent_45%)]"
        aria-hidden
      />

      <ScrollReveal className="relative mx-auto max-w-2xl text-center">
        <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
          Patient success stories
        </p>
        <h2
          id="smile-stories-heading"
          className="font-heading mt-4 text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance text-navy"
        >
          Confidence moments from demonstration journeys.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
          Placeholder narratives for interface development. Replace with
          verified patient stories and consent-approved portraits before launch.
        </p>
      </ScrollReveal>

      <StaggerContainer className="relative mt-12 space-y-8 lg:space-y-0">
        {smileGalleryStories.map((story, index) => {
          const reverse = index % 2 === 1;
          return (
            <StaggerItem key={story.id}>
              <article
                className={cn(
                  "grid items-center gap-6 border-t border-sky-200/70 pt-8 first:border-t-0 first:pt-0 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:border-t-0 lg:pt-0",
                  index > 0 && "lg:mt-14 lg:border-t lg:border-sky-200/70 lg:pt-14",
                  reverse && "lg:grid-cols-[1.15fr_0.85fr]",
                )}
              >
                <div
                  className={cn(
                    "relative mx-auto aspect-[4/5] w-full max-w-[16rem] overflow-hidden rounded-[1.5rem] shadow-[0_18px_40px_rgb(15_39_66/0.12)] sm:max-w-[18rem]",
                    reverse && "lg:order-2 lg:ml-auto lg:mr-0",
                  )}
                >
                  <Image
                    src={story.imageSrc}
                    alt={story.imageAlt}
                    fill
                    sizes="288px"
                    className="object-cover object-[center_18%] transition-transform duration-700 ease-out hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(15_39_66/0.35)_100%)]" />
                </div>

                <div className={cn(reverse && "lg:order-1")}>
                  <p className="font-heading text-[clamp(1.35rem,2.4vw,1.85rem)] leading-snug font-semibold tracking-[-0.02em] text-navy">
                    “{story.quote}”
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <div className="size-2.5 rounded-full bg-primary" aria-hidden />
                    <div>
                      <p className="font-heading text-base font-bold text-navy">
                        {story.name}
                      </p>
                      <p className="text-sm text-slate-500">{story.detail}</p>
                    </div>
                  </div>
                </div>
              </article>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </SectionWrapper>
  );
}
