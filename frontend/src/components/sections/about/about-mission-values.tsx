"use client";

import {
  Compass,
  Eye,
  HeartHandshake,
  MessagesSquare,
  ScanLine,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { Container } from "@/components/layout/container";
import { aboutMissionVision } from "@/data/about";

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

const valueIcons: Record<string, LucideIcon> = {
  clarity: MessagesSquare,
  comfort: HeartHandshake,
  precision: ScanLine,
  integrity: ShieldCheck,
};

export function AboutMissionValues() {
  const reduceMotion = useReducedMotion();
  const hoverState = reduceMotion ? undefined : "hover";

  return (
    <section
      className="section-y relative isolate overflow-hidden bg-[linear-gradient(180deg,#f7fbfe_0%,#ffffff_42%,#f5f9fd_100%)]"
      aria-labelledby="about-mission-heading"
    >
      <div
        className="pointer-events-none absolute top-[-12%] left-[-8%] size-[26rem] rounded-full bg-[radial-gradient(circle,rgb(14_165_233/0.14),transparent_68%)] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[-10%] bottom-[-8%] size-[24rem] rounded-full bg-[radial-gradient(circle,rgb(11_79_138/0.1),transparent_70%)] blur-3xl"
        aria-hidden
      />

      <Container className="relative z-10">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white/80 px-3.5 py-1.5 shadow-[0_10px_28px_rgb(15_39_66/0.05)] backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden />
            <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-primary uppercase">
              Purpose & principles
            </p>
          </div>
          <h2
            id="about-mission-heading"
            className="font-heading mt-5 text-[clamp(1.9rem,3.4vw,2.85rem)] leading-[1.08] font-bold tracking-[-0.035em] text-balance text-navy"
          >
            Clarity in care, comfort in every visit.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
            Our mission, vision and values guide every consultation — from first
            conversation through follow-up care.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-5 lg:mt-14 lg:grid-cols-2 lg:gap-6">
          <ScrollReveal>
            <motion.article
              className="group relative h-full overflow-hidden rounded-[1.75rem] bg-navy p-7 text-white shadow-[0_28px_60px_rgb(15_39_66/0.22)] md:p-9"
              initial="rest"
              animate="rest"
              whileHover={hoverState}
              variants={{
                rest: { y: 0, transition: softTween },
                hover: { y: -8, transition: hoverSpring },
              }}
            >
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgb(14_165_233/0.28),transparent_52%),linear-gradient(145deg,transparent_40%,rgb(11_79_138/0.45)_100%)]"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute -right-10 -bottom-12 size-44 rounded-full border border-white/10"
                aria-hidden
              />
              <div className="relative">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-sm">
                  <Compass className="size-5 text-sky-200" aria-hidden />
                </span>
                <p className="mt-6 text-[0.72rem] font-semibold tracking-[0.16em] text-sky-200/85 uppercase">
                  Guiding purpose
                </p>
                <h3 className="font-heading mt-3 text-[clamp(1.75rem,2.8vw,2.35rem)] font-bold tracking-[-0.03em]">
                  {aboutMissionVision.mission.title}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-white/75 md:text-lg">
                  {aboutMissionVision.mission.description}
                </p>
                <motion.div
                  className="mt-8 h-[2px] origin-left rounded-full bg-gradient-to-r from-sky-300 to-transparent"
                  variants={{
                    rest: { scaleX: 0.4, transition: softTween },
                    hover: { scaleX: 1, transition: softTween },
                  }}
                  aria-hidden
                />
              </div>
            </motion.article>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <motion.article
              className="group relative h-full overflow-hidden rounded-[1.75rem] border border-sky-100/90 bg-white/90 p-7 shadow-[0_22px_50px_rgb(15_39_66/0.08)] backdrop-blur-sm md:p-9"
              initial="rest"
              animate="rest"
              whileHover={hoverState}
              variants={{
                rest: { y: 0, transition: softTween },
                hover: { y: -8, transition: hoverSpring },
              }}
            >
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_90%_10%,rgb(14_165_233/0.1),transparent_50%)]"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute -top-8 -right-8 size-36 rounded-full border border-sky-100"
                aria-hidden
              />
              <div className="relative">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-sky-100 bg-sky-50 text-primary">
                  <Eye className="size-5" aria-hidden />
                </span>
                <p className="mt-6 text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
                  Looking ahead
                </p>
                <h3 className="font-heading mt-3 text-[clamp(1.75rem,2.8vw,2.35rem)] font-bold tracking-[-0.03em] text-navy">
                  {aboutMissionVision.vision.title}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600 md:text-lg">
                  {aboutMissionVision.vision.description}
                </p>
                <motion.div
                  className="mt-8 h-[2px] origin-left rounded-full bg-gradient-to-r from-primary to-sky-400"
                  variants={{
                    rest: { scaleX: 0.4, opacity: 0.55, transition: softTween },
                    hover: { scaleX: 1, opacity: 1, transition: softTween },
                  }}
                  aria-hidden
                />
              </div>
            </motion.article>
          </ScrollReveal>
        </div>

        <div className="mt-16 md:mt-20">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
              Core values
            </p>
            <h3 className="font-heading mt-3 text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold tracking-[-0.03em] text-navy">
              Principles that shape every consultation.
            </h3>
          </ScrollReveal>

          <StaggerContainer className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-5">
            {aboutMissionVision.values.map((value, index) => {
              const Icon = valueIcons[value.id] ?? ShieldCheck;

              return (
                <StaggerItem key={value.id} className="h-full">
                  <motion.article
                    className="group relative flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-sky-100/90 bg-white/90 p-5 shadow-[0_14px_36px_rgb(15_39_66/0.05)] backdrop-blur-sm md:p-6"
                    initial="rest"
                    animate="rest"
                    whileHover={hoverState}
                    variants={{
                      rest: { y: 0, transition: softTween },
                      hover: { y: -10, transition: hoverSpring },
                    }}
                  >
                    <motion.div
                      className="pointer-events-none absolute inset-0 rounded-[1.35rem] bg-[radial-gradient(circle_at_80%_0%,rgb(14_165_233/0.12),transparent_55%)]"
                      variants={{
                        rest: { opacity: 0, transition: softTween },
                        hover: { opacity: 1, transition: softTween },
                      }}
                      aria-hidden
                    />
                    <motion.div
                      className="pointer-events-none absolute inset-0 rounded-[1.35rem] shadow-[0_28px_56px_rgb(11_79_138/0.12)]"
                      variants={{
                        rest: { opacity: 0, transition: softTween },
                        hover: { opacity: 1, transition: softTween },
                      }}
                      aria-hidden
                    />

                    <div className="relative flex items-start justify-between gap-3">
                      <motion.span
                        className="inline-flex size-11 items-center justify-center rounded-xl bg-sky-50 text-primary ring-1 ring-sky-100"
                        variants={{
                          rest: {
                            backgroundColor: "#f0f9ff",
                            color: "#0b4f8a",
                            scale: 1,
                            transition: softTween,
                          },
                          hover: {
                            backgroundColor: "#0b4f8a",
                            color: "#ffffff",
                            scale: 1.05,
                            transition: softTween,
                          },
                        }}
                      >
                        <Icon className="size-[1.15rem]" aria-hidden />
                      </motion.span>
                      <p className="font-heading text-[1.65rem] leading-none font-bold tracking-[-0.04em] text-sky-200">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                    </div>

                    <h4 className="font-heading relative mt-5 text-lg font-bold tracking-tight text-navy md:text-xl">
                      {value.title}
                    </h4>
                    <p className="relative mt-2 flex-1 text-sm leading-relaxed text-slate-600 md:text-[0.95rem]">
                      {value.description}
                    </p>

                    <motion.div
                      className="relative mt-5 h-[2px] origin-left rounded-full bg-gradient-to-r from-primary to-sky-400"
                      variants={{
                        rest: {
                          scaleX: 0.35,
                          opacity: 0.55,
                          transition: softTween,
                        },
                        hover: { scaleX: 1, opacity: 1, transition: softTween },
                      }}
                      aria-hidden
                    />
                  </motion.article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </Container>
    </section>
  );
}
