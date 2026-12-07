"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Star } from "lucide-react";
import { AnimatedCounter } from "@/components/common/animated-counter";
import { Container } from "@/components/layout/container";
import { HeroToothVisual } from "@/components/sections/home/hero-tooth-visual";
import { Button } from "@/components/ui/button";
import { homeHero } from "@/data/home";
import {
  heroTextVariants,
  staggerContainerVariants,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative isolate w-full overflow-x-clip"
      aria-labelledby="home-hero-heading"
    >
      {/* Full-width atmospheric banner background */}
      <div className="absolute inset-0">
        <Image
          src={homeHero.image.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover object-center opacity-40 blur-[2px]"
          aria-hidden
        />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgb(247_251_255/0.94)_0%,rgb(232_241_250/0.88)_38%,rgb(219_234_254/0.78)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgb(14_165_233/0.22),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgb(255_255_255/0.7),transparent_40%)]" />
      </div>

      <Container className="relative pt-8 pb-8 sm:pt-12 sm:pb-10 md:pt-16 md:pb-12">
        <div className="grid items-center gap-7 sm:gap-9 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 xl:gap-6">
          {/* Left copy — VitalTooth-inspired */}
          <motion.div
            className="relative z-10 max-w-xl"
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={staggerContainerVariants}
          >
            <motion.p
              variants={heroTextVariants}
              className="text-[0.7rem] font-semibold tracking-[0.14em] text-primary/80 uppercase sm:text-[0.75rem] sm:tracking-[0.16em]"
            >
              {homeHero.eyebrow}
            </motion.p>

            <motion.h1
              id="home-hero-heading"
              variants={heroTextVariants}
              className="font-heading mt-3 text-[clamp(1.85rem,7.2vw,4.1rem)] leading-[1.06] font-bold tracking-[-0.04em] text-balance text-navy sm:mt-4 sm:leading-[1.02]"
            >
              {homeHero.headline}
            </motion.h1>

            <motion.p
              variants={heroTextVariants}
              className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-slate-600 sm:mt-5 sm:text-base md:text-lg"
            >
              {homeHero.description}
            </motion.p>

            <motion.div
              variants={heroTextVariants}
              className="mt-6 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap min-[400px]:items-center sm:mt-8"
            >
              <Button
                size="lg"
                className="min-h-11 w-full rounded-full px-7 shadow-md min-[400px]:w-auto"
                render={<Link href={homeHero.primaryCta.href} />}
              >
                {homeHero.primaryCta.label}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="min-h-11 w-full rounded-full border-primary/25 bg-white/70 px-6 backdrop-blur-sm hover:bg-white min-[400px]:w-auto"
                render={<Link href={homeHero.secondaryCta.href} />}
              >
                {homeHero.secondaryCta.label}
                <ArrowRight />
              </Button>
            </motion.div>

            <motion.div
              variants={heroTextVariants}
              className="mt-5 flex items-center gap-3 sm:mt-7"
            >
              <div className="flex -space-x-2" aria-hidden>
                {[
                  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=80&q=80",
                  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=80&q=80",
                  "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=80&q=80",
                ].map((src) => (
                  <span
                    key={src}
                    className="relative size-9 overflow-hidden rounded-full border-2 border-white bg-surface-blue"
                  >
                    <Image src={src} alt="" fill sizes="36px" className="object-cover" />
                  </span>
                ))}
              </div>
              <div>
                <p className="flex items-center gap-1 text-sm font-semibold text-navy">
                  <Star className="size-3.5 fill-warning text-warning" aria-hidden />
                  4.9
                  <span className="font-normal text-muted-foreground">
                    · Demonstration rating
                  </span>
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right visual — tooth rings image + floating card elements */}
          <div className="relative mx-auto w-full max-w-[22rem] min-h-[18.5rem] sm:max-w-none sm:min-h-[26rem] md:min-h-[28rem] lg:min-h-[560px]">
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            >
              <HeroToothVisual />
            </motion.div>

            {homeHero.floatingCards.map((card, index) => (
              <motion.div
                key={card.id}
                className={cn(
                  "absolute z-20 flex max-w-[9.75rem] items-start gap-2 rounded-2xl p-2.5 backdrop-blur-md sm:max-w-[12.5rem] sm:gap-2.5 sm:p-3.5 lg:max-w-[210px]",
                  card.tone === "light" &&
                    "border border-white/70 bg-white/90 text-foreground shadow-[0_14px_36px_rgb(15_39_66/0.12)]",
                  card.tone === "dark" &&
                    "border border-white/10 bg-navy/95 text-white shadow-[0_14px_36px_rgb(15_39_66/0.28)]",
                  index === 0 &&
                    "top-[6%] left-0 sm:top-[22%] sm:left-0 lg:top-[32%] lg:-left-2",
                  index === 1 &&
                    "right-0 bottom-[6%] sm:top-[52%] sm:right-0 sm:bottom-auto lg:top-[46%] lg:-right-2",
                )}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, x: index === 0 ? -12 : 12 }
                }
                animate={
                  reduceMotion
                    ? { opacity: 1, x: 0 }
                    : {
                        opacity: 1,
                        x: 0,
                        y: [0, -6, 0],
                      }
                }
                transition={{
                  opacity: {
                    delay: 0.5 + index * 0.12,
                    duration: 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  },
                  x: {
                    delay: 0.5 + index * 0.12,
                    duration: 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  },
                  y: reduceMotion
                    ? undefined
                    : {
                        delay: 1 + index * 1.4,
                        duration: index === 0 ? 5.2 : 5.8,
                        repeat: Infinity,
                        ease: [0.45, 0.05, 0.55, 0.95],
                        times: [0, 0.5, 1],
                      },
                }}
              >
                <span
                  className={cn(
                    "mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full sm:size-7",
                    card.tone === "light" && "bg-navy text-white",
                    card.tone === "dark" && "bg-white/15 text-white",
                  )}
                >
                  <Check className="size-3 sm:size-3.5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="font-heading block text-[0.8rem] font-semibold tracking-tight sm:text-sm">
                    {card.title}
                  </span>
                  <span
                    className={cn(
                      "mt-0.5 block text-[0.68rem] leading-snug sm:text-caption",
                      card.tone === "light"
                        ? "text-muted-foreground"
                        : "text-white/75",
                    )}
                  >
                    {card.detail}
                  </span>
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Counts share the same hero atmosphere — no separate fill */}
        <div className="mt-5 flex flex-col gap-5 sm:mt-6 sm:gap-6 md:mt-10 md:flex-row md:items-end md:justify-between md:gap-10">
          <motion.div
            className="max-w-[14rem] shrink-0 sm:max-w-[11rem]"
            initial={reduceMotion ? false : { opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <p className="text-[0.68rem] font-semibold tracking-[0.2em] text-primary/70 uppercase">
              By the numbers
            </p>
            <p className="mt-2 text-sm leading-snug text-slate-500">
              Demonstration metrics for clinic layout review.
            </p>
          </motion.div>

          <ul className="grid flex-1 grid-cols-2 gap-x-4 gap-y-5 min-[400px]:gap-x-6 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-7 lg:gap-x-10">
            {homeHero.bannerStats.map((stat, index) => (
              <motion.li
                key={stat.id}
                className="relative min-w-0"
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.58 + index * 0.08,
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <span className="font-heading text-[0.65rem] font-semibold tracking-[0.18em] text-sky-500/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="font-heading mt-1 text-[clamp(1.35rem,5vw,2rem)] leading-none font-bold tracking-[-0.03em] text-navy">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <span
                  className="mt-2.5 block h-px w-8 bg-[linear-gradient(90deg,rgb(14_165_233),transparent)] sm:mt-3 sm:w-10"
                  aria-hidden
                />
                <p className="mt-2 text-[0.72rem] font-medium tracking-[0.04em] text-slate-600 uppercase sm:mt-2.5 sm:text-[0.8rem]">
                  {stat.label}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
