"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ImageReveal } from "@/components/animations/image-reveal";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { smileGalleryHero } from "@/data/smile-gallery";
import { fadeUpVariants } from "@/lib/motion";

export function SmileGalleryHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-[linear-gradient(160deg,#f7fbfe_0%,#eaf4fb_48%,#f8fbfe_100%)]"
      aria-labelledby="smile-gallery-hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_12%,rgb(14_165_233/0.16),transparent_42%),radial-gradient(ellipse_at_90%_10%,rgb(11_79_138/0.12),transparent_38%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-0 right-0 h-56 w-56 rounded-full bg-sky-200/25 blur-3xl"
        aria-hidden
      />

      <Container className="relative grid items-center gap-8 pt-8 pb-10 md:gap-10 md:pt-10 md:pb-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:pt-12 lg:pb-14">
        <motion.div
          className="relative z-10 flex max-w-xl flex-col justify-center"
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={fadeUpVariants}
        >
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/15 bg-white/85 px-3.5 py-1.5 text-[0.7rem] font-semibold tracking-[0.16em] text-primary uppercase shadow-sm backdrop-blur-sm">
            <Sparkles className="size-3.5" aria-hidden />
            {smileGalleryHero.eyebrow}
          </p>
          <p className="font-heading mt-4 text-[clamp(2.2rem,5.8vw,3.85rem)] leading-[0.94] font-bold tracking-[-0.045em] text-navy">
            {smileGalleryHero.brand}
          </p>
          <h1
            id="smile-gallery-hero-heading"
            className="font-heading mt-3 max-w-[18ch] text-[clamp(1.25rem,2.3vw,1.85rem)] leading-snug font-semibold tracking-[-0.025em] text-slate-700"
          >
            {smileGalleryHero.title}
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600 md:text-lg">
            {smileGalleryHero.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              size="lg"
              className="rounded-full px-6 shadow-[0_14px_30px_rgb(11_79_138/0.22)]"
              render={<Link href={smileGalleryHero.primaryCta.href} />}
            >
              {smileGalleryHero.primaryCta.label}
              <ArrowRight />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-sky-200 bg-white/80 px-6 text-navy hover:border-primary/35 hover:bg-sky-50 hover:text-primary"
              render={<Link href={smileGalleryHero.secondaryCta.href} />}
            >
              {smileGalleryHero.secondaryCta.label}
              <ArrowDown />
            </Button>
          </div>
          <p className="mt-4 text-xs font-medium tracking-wide text-slate-500">
            {smileGalleryHero.note}
          </p>
        </motion.div>

        <div className="relative mx-auto w-full max-w-lg pb-5 lg:mx-0 lg:max-w-none lg:pb-4">
          <div
            className="pointer-events-none absolute top-6 -left-3 hidden h-[68%] w-[55%] rounded-[1.75rem] border border-primary/15 md:block"
            aria-hidden
          />
          <ImageReveal className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] shadow-[0_28px_60px_rgb(15_39_66/0.18)] sm:aspect-[5/6]">
            <Image
              src={smileGalleryHero.image.src}
              alt={smileGalleryHero.image.alt}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 44vw"
              className="object-cover object-[center_18%] transition-transform duration-[1.1s] ease-out hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_58%,rgb(15_39_66/0.38)_100%)]" />
            <div className="absolute right-4 bottom-4 left-4 sm:right-6 sm:bottom-6 sm:left-auto sm:max-w-[14rem]">
              <p className="rounded-2xl border border-white/40 bg-white/90 px-4 py-3 text-sm font-medium text-navy shadow-lg backdrop-blur-md">
                Full-face demonstration smile photography
              </p>
            </div>
          </ImageReveal>

          <motion.div
            className="absolute -bottom-2 -left-2 w-[48%] overflow-hidden rounded-[1.15rem] border-4 border-white shadow-[0_18px_40px_rgb(15_39_66/0.2)] sm:-left-5 sm:w-[42%]"
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative aspect-[4/5]">
              <Image
                src={smileGalleryHero.supportingImage.src}
                alt={smileGalleryHero.supportingImage.alt}
                fill
                sizes="(max-width: 1024px) 40vw, 18vw"
                className="object-cover object-[center_20%]"
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}