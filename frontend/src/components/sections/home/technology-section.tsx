"use client";

import Image from "next/image";
import {
  ScanLine,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Container } from "@/components/layout/container";
import { homeTechnology } from "@/data/home";

const techIcons: Record<string, LucideIcon> = {
  imaging: ScanLine,
  scan: Sparkles,
  planning: Stethoscope,
  sterile: ShieldCheck,
};

const techVisuals: Record<string, { src: string; alt: string }> = {
  imaging: {
    src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1400&q=85",
    alt: "Demonstration photo of digital dental imaging in clinic",
  },
  scan: {
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",
    alt: "Demonstration photo of a modern dental treatment room",
  },
  planning: {
    src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=85",
    alt: "Demonstration photo of dental instruments and clinical tools",
  },
  sterile: {
    src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=85",
    alt: "Demonstration photo of a clean clinical facility environment",
  },
};

const softTween = {
  type: "tween" as const,
  duration: 0.7,
  ease: [0.16, 1, 0.3, 1] as const,
};

const leaveTween = {
  type: "tween" as const,
  duration: 0.55,
  ease: [0.33, 1, 0.68, 1] as const,
};

const hoverSpring = {
  type: "spring" as const,
  stiffness: 180,
  damping: 28,
  mass: 0.85,
};

export function TechnologySection() {
  const reduceMotion = useReducedMotion();
  const hoverState = reduceMotion ? undefined : "hover";

  const [featured, ...rest] = homeTechnology;
  if (!featured) return null;

  const FeaturedIcon = techIcons[featured.id] ?? ScanLine;
  const featuredVisual = techVisuals[featured.id] ?? {
    src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1400&q=85",
    alt: "Demonstration photo of digital dental imaging in clinic",
  };

  return (
    <SectionWrapper
      contained={false}
      className="relative overflow-hidden bg-white"
      aria-labelledby="home-tech-heading"
    >
      {/* Clean white background with very soft brand tint */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#ffffff_0%,#f9fcff_55%,#ffffff_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-0 right-0 size-[22rem] rounded-full bg-sky-100/40 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 size-[18rem] rounded-full bg-primary/[0.04] blur-3xl"
        aria-hidden
      />

      <Container className="relative z-10">
        <div className="grid items-end gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 xl:gap-16">
          <ScrollReveal className="max-w-xl">
            <p className="text-[0.75rem] font-semibold tracking-[0.18em] text-primary/80 uppercase">
              Advanced technology
            </p>
            <h2
              id="home-tech-heading"
              className="font-heading mt-4 text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.08] font-bold tracking-[-0.035em] text-balance text-navy"
            >
              Modern tools that support clearer conversations about care.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
              These facilities are listed as provisional demonstration content
              until the clinic confirms available equipment.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="lg:justify-self-end">
            <p className="max-w-md text-sm leading-relaxed text-slate-500 lg:text-right">
              Imaging, scanning and planning workflows designed for precise,
              patient-friendly dental care.
            </p>
          </ScrollReveal>
        </div>

        <StaggerContainer className="mt-10 grid gap-5 sm:mt-12 lg:mt-16 lg:grid-cols-12 lg:gap-6">
          <StaggerItem className="lg:col-span-7">
            <motion.article
              className="group relative h-full min-h-[18.5rem] overflow-hidden rounded-[1.5rem] border border-navy/20 bg-navy shadow-[0_24px_60px_rgb(15_39_66/0.22)] sm:min-h-[26rem] sm:rounded-[1.75rem]"
              initial="rest"
              animate="rest"
              whileHover={hoverState}
              variants={{
                rest: { y: 0, transition: leaveTween },
                hover: { y: -6, transition: hoverSpring },
              }}
            >
              <motion.div
                className="pointer-events-none absolute inset-0 rounded-[1.75rem]"
                variants={{
                  rest: {
                    boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)",
                    transition: leaveTween,
                  },
                  hover: {
                    boxShadow:
                      "inset 0 0 0 1px rgba(125,211,252,0.45), 0 0 40px rgba(14,165,233,0.22)",
                    transition: softTween,
                  },
                }}
                aria-hidden
              />

              <div className="absolute inset-0 overflow-hidden">
                <motion.div
                  className="absolute inset-0"
                  variants={{
                    rest: { scale: 1, transition: leaveTween },
                    hover: { scale: 1.06, transition: softTween },
                  }}
                >
                  <Image
                    src={featuredVisual.src}
                    alt={featuredVisual.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                    priority={false}
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/80 to-navy/25" />
                <div className="absolute inset-0 bg-[linear-gradient(120deg,rgb(14_165_233/0.18),transparent_50%)]" />
              </div>

              <div className="relative z-10 flex h-full min-h-[18.5rem] flex-col justify-end p-5 sm:min-h-[26rem] sm:p-8 lg:p-9">
                <span className="mb-3 inline-flex size-11 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-sky-200 backdrop-blur-sm sm:mb-4 sm:size-12">
                  <FeaturedIcon className="size-5" aria-hidden />
                </span>
                <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-sky-300 uppercase">
                  01 · Signature capability
                </p>
                <h3 className="font-heading mt-2 text-[1.35rem] font-semibold tracking-tight text-white sm:text-2xl lg:text-[1.75rem]">
                  {featured.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
                  {featured.description}
                </p>
              </div>
            </motion.article>
          </StaggerItem>

          <StaggerItem className="lg:col-span-5">
            <div className="flex h-full flex-col gap-5">
              {rest.map((item, index) => {
                const Icon = techIcons[item.id] ?? Sparkles;
                const visual = techVisuals[item.id] ?? {
                  src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",
                  alt: "Demonstration photo of a modern dental treatment room",
                };

                return (
                  <motion.article
                    key={item.id}
                    className="group relative overflow-hidden rounded-[1.5rem] border border-navy/15 bg-navy shadow-[0_16px_40px_rgb(15_39_66/0.18)]"
                    initial="rest"
                    animate="rest"
                    whileHover={hoverState}
                    variants={{
                      rest: { y: 0, transition: leaveTween },
                      hover: { y: -5, transition: hoverSpring },
                    }}
                  >
                    <motion.div
                      className="pointer-events-none absolute inset-0 rounded-[1.5rem]"
                      variants={{
                        rest: {
                          boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05)",
                          transition: leaveTween,
                        },
                        hover: {
                          boxShadow:
                            "inset 0 0 0 1px rgba(125,211,252,0.4), 0 0 28px rgba(14,165,233,0.18)",
                          transition: softTween,
                        },
                      }}
                      aria-hidden
                    />
                    <motion.div
                      className="pointer-events-none absolute inset-y-0 left-0 w-[2px] origin-top bg-gradient-to-b from-sky-300 via-sky-400 to-transparent"
                      variants={{
                        rest: {
                          scaleY: 0.4,
                          opacity: 0.45,
                          transition: leaveTween,
                        },
                        hover: { scaleY: 1, opacity: 1, transition: softTween },
                      }}
                      aria-hidden
                    />

                    <div className="relative grid sm:grid-cols-[0.85fr_1.15fr]">
                      <div className="relative aspect-[5/4] overflow-hidden sm:aspect-auto sm:min-h-[9.5rem]">
                        <motion.div
                          className="absolute inset-0"
                          variants={{
                            rest: { scale: 1, transition: leaveTween },
                            hover: { scale: 1.07, transition: softTween },
                          }}
                        >
                          <Image
                            src={visual.src}
                            alt={visual.alt}
                            fill
                            sizes="(max-width: 640px) 100vw, 20vw"
                            className="object-cover"
                          />
                        </motion.div>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-navy/50 sm:bg-gradient-to-l sm:from-navy/55 sm:to-transparent" />
                      </div>

                      <div className="relative flex flex-col justify-center bg-navy p-5 sm:p-6">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex size-10 items-center justify-center rounded-xl border border-white/20 bg-white/12 text-sky-200">
                            <Icon className="size-4" aria-hidden />
                          </span>
                          <span className="text-[0.68rem] font-semibold tracking-[0.14em] text-sky-300 uppercase">
                            {String(index + 2).padStart(2, "0")}
                          </span>
                        </div>
                        <h3 className="font-heading mt-3 text-lg font-semibold tracking-tight text-white">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-white/75">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </StaggerItem>
        </StaggerContainer>

        <p className="mt-10 text-xs text-slate-500">
          Capability statements are provisional until confirmed by the clinic.
        </p>
      </Container>
    </SectionWrapper>
  );
}
