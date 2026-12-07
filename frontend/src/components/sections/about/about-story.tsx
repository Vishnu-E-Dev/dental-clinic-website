"use client";

import { motion, useReducedMotion } from "motion/react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { Container } from "@/components/layout/container";
import { aboutStory } from "@/data/about";

const softTween = {
  type: "tween" as const,
  duration: 0.45,
  ease: [0.22, 1, 0.36, 1] as const,
};

const hoverSpring = {
  type: "spring" as const,
  stiffness: 260,
  damping: 22,
  mass: 0.7,
};

export function AboutStory() {
  const reduceMotion = useReducedMotion();
  const hoverState = reduceMotion ? undefined : "hover";

  return (
    <section
      className="section-y relative isolate overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f5f9fd_48%,#ffffff_100%)]"
      aria-labelledby="about-story-heading"
    >
      <div
        className="pointer-events-none absolute top-0 right-[-12%] size-[28rem] rounded-full bg-[radial-gradient(circle,rgb(14_165_233/0.16),transparent_68%)] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-[-10%] left-[-8%] size-[22rem] rounded-full bg-[radial-gradient(circle,rgb(11_79_138/0.1),transparent_70%)] blur-3xl"
        aria-hidden
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white/80 px-3.5 py-1.5 shadow-[0_10px_28px_rgb(15_39_66/0.05)] backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden />
              <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-primary uppercase">
                {aboutStory.eyebrow}
              </p>
            </div>

            <h2
              id="about-story-heading"
              className="font-heading mt-5 text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.08] font-bold tracking-[-0.035em] text-balance text-navy"
            >
              {aboutStory.title}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
              {aboutStory.lead}
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-500">
              {aboutStory.body}
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-12 md:mt-14">
          <ScrollReveal className="mb-8 text-center">
            <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
              Our chapters
            </p>
            <p className="font-heading mt-2 text-xl font-bold tracking-tight text-navy md:text-2xl">
              A measured path from first visit to lasting care.
            </p>
          </ScrollReveal>

          <StaggerContainer className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-5">
            {aboutStory.milestones.map((item) => (
              <StaggerItem key={item.year} className="h-full">
                <motion.article
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-sky-100/90 bg-white/85 p-5 shadow-[0_14px_36px_rgb(15_39_66/0.05)] backdrop-blur-sm md:p-6"
                  initial="rest"
                  animate="rest"
                  whileHover={hoverState}
                  variants={{
                    rest: { y: 0, transition: softTween },
                    hover: { y: -10, transition: hoverSpring },
                  }}
                >
                  <motion.div
                    className="pointer-events-none absolute inset-0 rounded-[1.35rem] bg-[radial-gradient(circle_at_80%_0%,rgb(14_165_233/0.14),transparent_55%)]"
                    variants={{
                      rest: { opacity: 0, transition: softTween },
                      hover: { opacity: 1, transition: softTween },
                    }}
                    aria-hidden
                  />
                  <motion.div
                    className="pointer-events-none absolute inset-0 rounded-[1.35rem] shadow-[0_28px_56px_rgb(11_79_138/0.14)]"
                    variants={{
                      rest: { opacity: 0, transition: softTween },
                      hover: { opacity: 1, transition: softTween },
                    }}
                    aria-hidden
                  />

                  <div className="relative flex items-start justify-between gap-3">
                    <motion.p
                      className="font-heading text-[2rem] leading-none font-bold tracking-[-0.04em] text-sky-200"
                      variants={{
                        rest: { color: "#bae6fd", scale: 1, transition: softTween },
                        hover: {
                          color: "#0ea5e9",
                          scale: 1.06,
                          transition: softTween,
                        },
                      }}
                    >
                      {item.year}
                    </motion.p>
                    <motion.span
                      className="mt-1 inline-flex rounded-full bg-sky-50 px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.12em] text-primary uppercase"
                      variants={{
                        rest: {
                          backgroundColor: "#f0f9ff",
                          transition: softTween,
                        },
                        hover: {
                          backgroundColor: "#e0f2fe",
                          transition: softTween,
                        },
                      }}
                    >
                      Chapter
                    </motion.span>
                  </div>

                  <h3 className="font-heading relative mt-4 text-lg font-bold tracking-tight text-navy md:text-xl">
                    {item.title}
                  </h3>
                  <p className="relative mt-2 flex-1 text-sm leading-relaxed text-slate-600 md:text-[0.95rem]">
                    {item.description}
                  </p>

                  <motion.div
                    className="relative mt-5 h-[2px] origin-left rounded-full bg-gradient-to-r from-primary to-sky-400"
                    variants={{
                      rest: { scaleX: 0.35, opacity: 0.55, transition: softTween },
                      hover: { scaleX: 1, opacity: 1, transition: softTween },
                    }}
                    aria-hidden
                  />
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </Container>
    </section>
  );
}
