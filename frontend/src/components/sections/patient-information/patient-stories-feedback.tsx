"use client";

import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { Container } from "@/components/layout/container";
import { patientInfoSectionIds } from "@/data/patient-information";
import type { TestimonialProfile } from "@/types/home";

type PatientStoriesFeedbackProps = {
  testimonials?: TestimonialProfile[];
};

export function PatientStoriesFeedback({
  testimonials = [],
}: PatientStoriesFeedbackProps) {
  const stories = testimonials.slice(0, 3);
  if (!stories.length) return null;

  return (
    <section
      id={patientInfoSectionIds.storiesFeedback}
      className="section-y relative isolate scroll-mt-[7.5rem] overflow-hidden bg-[linear-gradient(180deg,#f7fbfe_0%,#ffffff_100%)] lg:scroll-mt-[9.5rem]"
      aria-labelledby="stories-feedback-heading"
    >
      <Container className="relative z-10">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
            Stories & feedback
          </p>
          <h2
            id="stories-feedback-heading"
            className="font-heading mt-4 text-[clamp(1.85rem,3.2vw,2.65rem)] leading-[1.08] font-bold tracking-[-0.035em] text-balance text-navy"
          >
            Notes from calm clinical visits.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600">
            Approved patient feedback shared with consent from recent clinical
            visits.
          </p>
        </ScrollReveal>

        <StaggerContainer className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
          {stories.map((story) => (
            <StaggerItem key={story.id} className="h-full">
              <article className="relative flex h-full flex-col rounded-[1.45rem] border border-sky-100/90 bg-white/90 p-5 shadow-[0_14px_36px_rgb(15_39_66/0.05)] backdrop-blur-sm md:p-6">
                <Quote
                  className="absolute top-5 right-5 size-8 text-sky-100"
                  aria-hidden
                />
                <div className="flex items-center gap-1 text-primary">
                  {Array.from({ length: story.rating }).map((_, index) => (
                    <Star
                      key={index}
                      className="size-3.5 fill-current"
                      aria-hidden
                    />
                  ))}
                </div>
                <blockquote className="font-heading mt-4 flex-1 text-base leading-snug font-semibold tracking-tight text-navy">
                  “{story.quote}”
                </blockquote>
                <div className="mt-5 flex items-center gap-3 border-t border-sky-100 pt-4">
                  {story.imageSrc ? (
                    <span className="relative size-10 overflow-hidden rounded-full ring-2 ring-sky-100">
                      <Image
                        src={story.imageSrc}
                        alt=""
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </span>
                  ) : null}
                  <div>
                    <p className="font-heading text-sm font-bold text-navy">
                      {story.name}
                    </p>
                    <p className="text-xs text-slate-500">{story.treatment}</p>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
