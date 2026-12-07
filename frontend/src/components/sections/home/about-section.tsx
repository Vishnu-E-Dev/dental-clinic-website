"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  HeartHandshake,
  MessageCircle,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { ImageReveal } from "@/components/animations/image-reveal";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { AnimatedCounter } from "@/components/common/animated-counter";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Button } from "@/components/ui/button";
import { homeAbout, homeClinicHighlights } from "@/data/home";

const highlightVisuals: Record<
  string,
  { icon: LucideIcon; accent: string; note: string }
> = {
  consult: {
    icon: MessageCircle,
    accent: "Consult",
    note: "Patient-first approach",
  },
  planning: {
    icon: ClipboardList,
    accent: "Plan",
    note: "Clear next steps",
  },
  comfort: {
    icon: HeartHandshake,
    accent: "Comfort",
    note: "Gentle by design",
  },
};

const hoverSpring = {
  type: "spring" as const,
  stiffness: 280,
  damping: 26,
  mass: 0.7,
};

const softTween = {
  type: "tween" as const,
  duration: 0.55,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function AboutSection() {
  const reduceMotion = useReducedMotion();
  const hoverState = reduceMotion ? undefined : "hover";

  return (
    <SectionWrapper
      tone="muted"
      className="relative overflow-x-clip"
      aria-labelledby="home-about-heading"
    >
      <div
        className="pointer-events-none absolute -top-24 -left-20 size-[28rem] rounded-full bg-[radial-gradient(circle,rgb(14_165_233/0.12),transparent_68%)] blur-2xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[-8%] bottom-[-12%] size-[22rem] rounded-full bg-[radial-gradient(circle,rgb(11_79_138/0.1),transparent_70%)] blur-2xl"
        aria-hidden
      />

      <div className="relative grid items-center gap-10 sm:gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:gap-14 xl:gap-16">
        <div className="relative mx-auto w-full max-w-[18.5rem] pb-8 min-[400px]:max-w-sm sm:max-w-md lg:mx-0 lg:max-w-[28rem] lg:pb-9 xl:max-w-[30rem]">
          <div
            className="pointer-events-none absolute top-6 -left-2 hidden h-[70%] w-[70%] rounded-[1.75rem] border border-primary/15 md:block"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute right-3 bottom-20 size-20 rounded-full border border-sky-300/40 md:size-28"
            aria-hidden
          />

          <ImageReveal className="relative z-10 aspect-[4/5] overflow-hidden rounded-[1.5rem] shadow-[0_22px_48px_rgb(15_39_66/0.14)] sm:aspect-[5/6]">
            <Image
              src={homeAbout.image.src}
              alt={homeAbout.image.alt}
              fill
              sizes="(max-width: 1024px) 75vw, 30rem"
              className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent" />
          </ImageReveal>

          <motion.div
            className="absolute -bottom-1 left-2 z-20 w-[44%] overflow-hidden rounded-xl border border-white/70 shadow-[0_14px_32px_rgb(15_39_66/0.16)] sm:left-4 sm:w-[40%] md:bottom-0"
            initial={reduceMotion ? false : { opacity: 0, y: 40, rotate: -2.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: -2.5 }}
            viewport={{ once: true, amount: 0.25, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={homeAbout.secondaryImages[0].src}
                alt={homeAbout.secondaryImages[0].alt}
                fill
                sizes="(max-width: 1024px) 30vw, 11rem"
                className="object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            className="absolute top-8 right-0 z-20 w-[36%] overflow-hidden rounded-xl border border-white/80 shadow-[0_14px_32px_rgb(15_39_66/0.14)] sm:top-12 sm:w-[32%] md:top-14"
            initial={reduceMotion ? false : { opacity: 0, y: -18, rotate: 3.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 3.5 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          >
            <div className="relative aspect-square">
              <Image
                src={homeAbout.secondaryImages[1].src}
                alt={homeAbout.secondaryImages[1].alt}
                fill
                sizes="(max-width: 1024px) 26vw, 9rem"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>

        <ScrollReveal className="relative z-10 lg:pt-2">
          <p className="text-[0.75rem] font-semibold tracking-[0.16em] text-primary/80 uppercase">
            {homeAbout.eyebrow}
          </p>
          <h2
            id="home-about-heading"
            className="font-heading mt-4 max-w-xl text-[clamp(1.85rem,3.4vw,2.85rem)] leading-[1.08] font-bold tracking-[-0.035em] text-balance text-navy"
          >
            {homeAbout.title}
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 md:text-lg">
            {homeAbout.introduction}
          </p>
          <p className="mt-4 max-w-lg text-muted-foreground">
            {homeAbout.body}
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-2 border-y border-primary/10 py-5 min-[400px]:gap-3 sm:gap-5">
            {homeAbout.trustIndicators.map((item) => (
              <div key={item.id} className="min-w-0">
                <dt className="sr-only">{item.label}</dt>
                <dd className="font-heading text-[1.35rem] font-bold tracking-tight text-navy min-[400px]:text-2xl sm:text-[1.75rem]">
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </dd>
                <p className="mt-1 text-[0.62rem] leading-snug font-medium tracking-wide text-slate-500 uppercase min-[400px]:text-[0.7rem] sm:text-xs">
                  {item.label}
                </p>
              </div>
            ))}
          </dl>

          <div className="mt-8">
            <Button
              size="lg"
              className="min-h-11 w-full rounded-full px-7 shadow-md sm:w-auto"
              render={<Link href={homeAbout.cta.href} />}
            >
              {homeAbout.cta.label}
              <ArrowRight />
            </Button>
          </div>
        </ScrollReveal>
      </div>

      <StaggerContainer className="relative z-10 mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-5">
        {homeClinicHighlights.map((item, index) => {
          const visual = highlightVisuals[item.id] ?? {
            icon: MessageCircle,
            accent: "Care",
            note: "Thoughtful care",
          };
          const Icon = visual.icon;
          const spanClass =
            index === 0
              ? "sm:col-span-2 lg:col-span-5"
              : index === 1
                ? "lg:col-span-3"
                : "sm:col-span-2 lg:col-span-4";

          if (index === 0) {
            return (
              <StaggerItem key={item.id} className={spanClass}>
                <motion.article
                  className="relative flex h-full min-h-[13.5rem] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-primary/10 bg-navy p-6 text-white shadow-[0_20px_44px_rgb(15_39_66/0.18)] sm:min-h-[15rem] sm:p-8"
                  initial="rest"
                  animate="rest"
                  whileHover={hoverState}
                  variants={{
                    rest: { y: 0 },
                    hover: { y: -6, transition: hoverSpring },
                  }}
                >
                  <motion.div
                    className="pointer-events-none absolute inset-0 rounded-[1.75rem] shadow-[0_30px_60px_rgb(15_39_66/0.3)]"
                    variants={{
                      rest: { opacity: 0 },
                      hover: { opacity: 1, transition: softTween },
                    }}
                    aria-hidden
                  />
                  <motion.div
                    className="pointer-events-none absolute -top-16 -right-10 size-48 rounded-full bg-sky-400/25 blur-3xl"
                    variants={{
                      rest: { x: 0, y: 0, scale: 1 },
                      hover: {
                        x: -18,
                        y: 22,
                        scale: 1.08,
                        transition: softTween,
                      },
                    }}
                    aria-hidden
                  />
                  <motion.div
                    className="pointer-events-none absolute bottom-0 left-0 h-1 w-full origin-left bg-gradient-to-r from-sky-300 to-primary"
                    variants={{
                      rest: { scaleX: 0 },
                      hover: { scaleX: 1, transition: softTween },
                    }}
                    aria-hidden
                  />
                  <div className="relative flex items-start justify-between gap-4">
                    <motion.span
                      className="inline-flex size-12 items-center justify-center rounded-2xl bg-white/10 text-sky-200 ring-1 ring-white/15"
                      variants={{
                        rest: { scale: 1, backgroundColor: "rgba(255,255,255,0.1)" },
                        hover: {
                          scale: 1.05,
                          backgroundColor: "rgba(255,255,255,0.16)",
                          transition: hoverSpring,
                        },
                      }}
                    >
                      <Icon className="size-5" aria-hidden />
                    </motion.span>
                    <span className="text-[0.68rem] font-semibold tracking-[0.18em] text-sky-200/80 uppercase">
                      {visual.accent}
                    </span>
                  </div>
                  <div className="relative mt-8">
                    <h3 className="font-heading text-xl font-semibold tracking-tight text-white sm:text-[1.35rem]">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-white/72 sm:text-[0.95rem]">
                      {item.description}
                    </p>
                    <motion.span
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-sky-200"
                      variants={{
                        rest: { opacity: 0.55, x: 0 },
                        hover: { opacity: 1, x: 4, transition: softTween },
                      }}
                    >
                      {visual.note}
                      <ArrowRight className="size-3.5" aria-hidden />
                    </motion.span>
                  </div>
                </motion.article>
              </StaggerItem>
            );
          }

          if (index === 1) {
            return (
              <StaggerItem key={item.id} className={spanClass}>
                <motion.article
                  className="relative flex h-full min-h-[13.5rem] flex-col overflow-hidden rounded-[1.75rem] border border-primary/12 bg-white p-6 shadow-[0_14px_36px_rgb(15_39_66/0.06)] sm:min-h-[15rem] sm:p-7"
                  initial="rest"
                  animate="rest"
                  whileHover={hoverState}
                  variants={{
                    rest: { y: 0 },
                    hover: { y: -6, transition: hoverSpring },
                  }}
                >
                  <motion.div
                    className="pointer-events-none absolute inset-0 rounded-[1.75rem] shadow-[0_26px_50px_rgb(11_79_138/0.14)]"
                    variants={{
                      rest: { opacity: 0 },
                      hover: { opacity: 1, transition: softTween },
                    }}
                    aria-hidden
                  />
                  <motion.div
                    className="pointer-events-none absolute inset-x-0 top-0 h-1.5 origin-left bg-primary"
                    variants={{
                      rest: { scaleX: 0.45 },
                      hover: { scaleX: 1, transition: softTween },
                    }}
                    aria-hidden
                  />
                  <motion.div
                    className="pointer-events-none absolute -right-10 -bottom-12 size-36 rounded-full bg-surface-blue"
                    variants={{
                      rest: { scale: 1 },
                      hover: { scale: 1.12, transition: softTween },
                    }}
                    aria-hidden
                  />
                  <motion.span
                    className="relative inline-flex size-11 items-center justify-center rounded-full border border-primary/15"
                    variants={{
                      rest: {
                        rotate: 0,
                        backgroundColor: "#eff6ff",
                        color: "#0b4f8a",
                      },
                      hover: {
                        rotate: 3,
                        backgroundColor: "#0b4f8a",
                        color: "#ffffff",
                        transition: hoverSpring,
                      },
                    }}
                  >
                    <Icon className="size-[1.1rem]" aria-hidden />
                  </motion.span>
                  <div className="relative mt-auto pt-10">
                    <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-primary/70 uppercase">
                      {visual.accent}
                    </p>
                    <h3 className="font-heading mt-2 text-lg font-semibold tracking-tight text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              </StaggerItem>
            );
          }

          return (
            <StaggerItem key={item.id} className={spanClass}>
              <motion.article
                className="relative flex h-full min-h-[13.5rem] overflow-hidden rounded-[1.75rem] border border-sky-200/60 bg-gradient-to-br from-surface-blue via-white to-white p-6 shadow-[0_14px_36px_rgb(15_39_66/0.05)] sm:min-h-[15rem] sm:p-7"
                initial="rest"
                animate="rest"
                whileHover={hoverState}
                variants={{
                  rest: { y: 0 },
                  hover: { y: -6, transition: hoverSpring },
                }}
              >
                <motion.div
                  className="pointer-events-none absolute inset-0 rounded-[1.75rem] shadow-[0_26px_50px_rgb(14_165_233/0.16)]"
                  variants={{
                    rest: { opacity: 0 },
                    hover: { opacity: 1, transition: softTween },
                  }}
                  aria-hidden
                />
                <motion.div
                  className="pointer-events-none absolute top-5 right-5 size-16 rounded-full border border-primary/15"
                  variants={{
                    rest: { scale: 1, opacity: 0.7 },
                    hover: { scale: 1.08, opacity: 1, transition: softTween },
                  }}
                  aria-hidden
                />
                <motion.div
                  className="pointer-events-none absolute top-9 right-9 size-8 rounded-full bg-primary/10"
                  variants={{
                    rest: { x: 0, y: 0 },
                    hover: { x: 3, y: -3, transition: softTween },
                  }}
                  aria-hidden
                />
                <div className="relative flex w-full flex-col">
                  <div className="flex items-center gap-3">
                    <motion.span
                      className="inline-flex size-11 items-center justify-center rounded-xl bg-white text-primary shadow-sm ring-1 ring-primary/10"
                      variants={{
                        rest: { y: 0 },
                        hover: { y: -3, transition: hoverSpring },
                      }}
                    >
                      <Icon className="size-[1.1rem]" aria-hidden />
                    </motion.span>
                    <span className="text-[0.68rem] font-semibold tracking-[0.16em] text-primary/75 uppercase">
                      {visual.accent}
                    </span>
                  </div>
                  <h3 className="font-heading mt-8 text-lg font-semibold tracking-tight text-navy sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                  <div className="mt-auto flex items-center gap-2 pt-6 text-sm font-medium text-primary">
                    <motion.span
                      className="inline-block h-px w-6 origin-left bg-primary/40"
                      variants={{
                        rest: { scaleX: 1 },
                        hover: { scaleX: 1.7, transition: softTween },
                      }}
                    />
                    <motion.span
                      variants={{
                        rest: { x: 0 },
                        hover: { x: 4, transition: softTween },
                      }}
                    >
                      {visual.note}
                    </motion.span>
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </SectionWrapper>
  );
}
