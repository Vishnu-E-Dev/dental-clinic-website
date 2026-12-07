"use client";

import Image from "next/image";
import {
  MonitorSmartphone,
  ScanLine,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ImageReveal } from "@/components/animations/image-reveal";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { Container } from "@/components/layout/container";
import { aboutTechnology } from "@/data/about";

const softTween = {
  type: "tween" as const,
  duration: 0.48,
  ease: [0.22, 1, 0.36, 1] as const,
};

const hoverSpring = {
  type: "spring" as const,
  stiffness: 260,
  damping: 22,
  mass: 0.7,
};

const techIcons: Record<string, LucideIcon> = {
  imaging: MonitorSmartphone,
  scanning: ScanLine,
  planning: Sparkles,
  sterilization: ShieldCheck,
};

export function AboutTechnology() {
  const reduceMotion = useReducedMotion();
  const hoverState = reduceMotion ? undefined : "hover";

  return (
    <section
      className="section-y relative isolate overflow-hidden bg-[linear-gradient(180deg,#f7fbfe_0%,#ffffff_45%,#f4f9fd_100%)]"
      aria-labelledby="about-technology-heading"
    >
      <div
        className="pointer-events-none absolute top-[-14%] left-[-8%] size-[26rem] rounded-full bg-[radial-gradient(circle,rgb(14_165_233/0.14),transparent_68%)] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[-10%] bottom-[-12%] size-[24rem] rounded-full bg-[radial-gradient(circle,rgb(11_79_138/0.1),transparent_70%)] blur-3xl"
        aria-hidden
      />

      <Container className="relative z-10">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white/80 px-3.5 py-1.5 shadow-[0_10px_28px_rgb(15_39_66/0.05)] backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden />
            <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-primary uppercase">
              {aboutTechnology.eyebrow}
            </p>
          </div>
          <h2
            id="about-technology-heading"
            className="font-heading mt-5 text-[clamp(1.9rem,3.4vw,2.85rem)] leading-[1.08] font-bold tracking-[-0.035em] text-balance text-navy"
          >
            {aboutTechnology.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
            {aboutTechnology.description}
          </p>
        </ScrollReveal>

        <div className="mt-12 grid items-stretch gap-5 lg:mt-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6">
          <ScrollReveal className="h-full">
            <motion.article
              className="group relative h-full overflow-hidden rounded-[1.85rem] border border-sky-100/80 bg-white shadow-[0_28px_70px_rgb(15_39_66/0.12)]"
              initial="rest"
              animate="rest"
              whileHover={hoverState}
              variants={{
                rest: { y: 0, transition: softTween },
                hover: { y: -6, transition: hoverSpring },
              }}
            >
              <ImageReveal className="relative aspect-[5/4] h-full min-h-[22rem] sm:aspect-[16/11] lg:min-h-[28rem]">
                <motion.div
                  className="absolute inset-0"
                  variants={{
                    rest: { scale: 1, transition: softTween },
                    hover: { scale: 1.035, transition: softTween },
                  }}
                >
                  <Image
                    src={aboutTechnology.image.src}
                    alt={aboutTechnology.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover object-[center_40%]"
                  />
                </motion.div>
                <div
                  className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgb(15_39_66/0.55)_100%)]"
                  aria-hidden
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 md:p-8">
                  <div className="max-w-md">
                    <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-sky-100 uppercase">
                      Chairside clarity
                    </p>
                    <h3 className="font-heading mt-2 text-[clamp(1.35rem,2.2vw,1.85rem)] font-bold tracking-tight text-white">
                      Digital scans that patients can see and understand.
                    </h3>
                  </div>
                </div>
              </ImageReveal>
            </motion.article>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="h-full">
            <motion.article
              className="group relative hidden h-full overflow-hidden rounded-[1.85rem] border border-sky-100/80 bg-navy shadow-[0_28px_70px_rgb(15_39_66/0.18)] lg:block"
              initial="rest"
              animate="rest"
              whileHover={hoverState}
              variants={{
                rest: { y: 0, transition: softTween },
                hover: { y: -6, transition: hoverSpring },
              }}
            >
              <div className="relative h-full min-h-[28rem]">
                <motion.div
                  className="absolute inset-0"
                  variants={{
                    rest: { scale: 1, transition: softTween },
                    hover: { scale: 1.04, transition: softTween },
                  }}
                >
                  <Image
                    src={aboutTechnology.secondaryImage.src}
                    alt={aboutTechnology.secondaryImage.alt}
                    fill
                    sizes="40vw"
                    className="object-cover object-center opacity-90"
                  />
                </motion.div>
                <div
                  className="absolute inset-0 bg-[linear-gradient(165deg,rgb(15_39_66/0.25)_0%,rgb(15_39_66/0.72)_100%)]"
                  aria-hidden
                />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-sky-200 uppercase">
                    Planning suite
                  </p>
                  <h3 className="font-heading mt-2 text-xl font-bold tracking-tight text-white">
                    Imaging and planning in one clear view.
                  </h3>
                  <motion.div
                    className="mt-5 h-[2px] origin-left rounded-full bg-gradient-to-r from-sky-300 to-transparent"
                    variants={{
                      rest: { scaleX: 0.4, transition: softTween },
                      hover: { scaleX: 1, transition: softTween },
                    }}
                    aria-hidden
                  />
                </div>
              </div>
            </motion.article>
          </ScrollReveal>
        </div>

        <ScrollReveal className="mt-8 md:mt-10">
          <div className="overflow-hidden rounded-[1.75rem] border border-sky-100/90 bg-white/80 shadow-[0_20px_50px_rgb(15_39_66/0.06)] backdrop-blur-sm">
            <StaggerContainer className="divide-y divide-sky-100/90">
              {aboutTechnology.items.map((item, index) => {
                const Icon = techIcons[item.id] ?? Sparkles;
                const isAccent = index % 2 === 1;

                return (
                  <StaggerItem key={item.id}>
                    <motion.article
                      className="group relative grid gap-4 px-5 py-6 sm:grid-cols-[5.5rem_1fr_auto] sm:items-center sm:gap-6 sm:px-7 md:px-8 md:py-7"
                      initial="rest"
                      animate="rest"
                      whileHover={hoverState}
                      variants={{
                        rest: {
                          backgroundColor: isAccent
                            ? "rgba(248,251,254,0.9)"
                            : "rgba(255,255,255,0)",
                          transition: softTween,
                        },
                        hover: {
                          backgroundColor: "rgba(240,249,255,0.95)",
                          transition: softTween,
                        },
                      }}
                    >
                      <motion.div
                        className="pointer-events-none absolute inset-y-3 left-0 w-[3px] rounded-full bg-gradient-to-b from-primary to-sky-400"
                        variants={{
                          rest: { opacity: 0, scaleY: 0.4, transition: softTween },
                          hover: { opacity: 1, scaleY: 1, transition: softTween },
                        }}
                        aria-hidden
                      />

                      <div className="flex items-center gap-3 sm:block">
                        <p className="font-heading text-[1.85rem] leading-none font-bold tracking-[-0.05em] text-sky-200/90 md:text-[2.1rem]">
                          {String(index + 1).padStart(2, "0")}
                        </p>
                        <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-primary uppercase sm:mt-2">
                          {item.note.split("·")[1]?.trim() ?? item.note}
                        </p>
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-heading text-lg font-bold tracking-tight text-navy md:text-xl">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 md:text-[0.95rem]">
                          {item.description}
                        </p>
                      </div>

                      <motion.span
                        className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-sky-100 bg-sky-50 text-primary"
                        variants={{
                          rest: {
                            backgroundColor: "#f0f9ff",
                            borderColor: "#e0f2fe",
                            color: "#0b4f8a",
                            x: 0,
                            transition: softTween,
                          },
                          hover: {
                            backgroundColor: "#0b4f8a",
                            borderColor: "#0b4f8a",
                            color: "#ffffff",
                            x: 4,
                            transition: hoverSpring,
                          },
                        }}
                      >
                        <Icon className="size-5" aria-hidden />
                      </motion.span>
                    </motion.article>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
