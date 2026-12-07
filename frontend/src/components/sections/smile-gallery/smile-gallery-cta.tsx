"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { smileGalleryCta } from "@/data/smile-gallery";
import { fadeUpVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Full-bleed fixed-background CTA (Amend Dental–style parallax).
 * Desktop: background-attachment fixed. Mobile: normal scroll.
 */
export function SmileGalleryCta() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative flex min-h-[28rem] items-center overflow-hidden text-white md:min-h-[32rem]"
      aria-labelledby="smile-gallery-cta-heading"
    >
      <div
        className={cn(
          "absolute inset-0 bg-cover bg-center bg-no-repeat",
          !reduceMotion && "md:bg-fixed",
        )}
        style={{ backgroundImage: `url(${smileGalleryCta.backgroundImage.src})` }}
        role="img"
        aria-label={smileGalleryCta.backgroundImage.alt}
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(115deg,rgb(15_39_66/0.86)_0%,rgb(15_39_66/0.72)_48%,rgb(15_39_66/0.8)_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_25%,rgb(14_165_233/0.24),transparent_48%),radial-gradient(ellipse_at_90%_80%,rgb(11_79_138/0.28),transparent_45%)]"
        aria-hidden
      />

      <Container className="relative z-10 py-16 md:py-20">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={fadeUpVariants}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-sky-300" aria-hidden />
            <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-white/80 uppercase">
              {smileGalleryCta.eyebrow}
            </p>
          </div>
          <h2
            id="smile-gallery-cta-heading"
            className="font-heading mt-5 text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] font-bold tracking-[-0.035em] text-balance text-white"
          >
            {smileGalleryCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
            {smileGalleryCta.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              className="rounded-full bg-white px-6 text-primary hover:bg-white/95"
              render={<Link href={smileGalleryCta.primary.href} />}
            >
              {smileGalleryCta.primary.label}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-white/35 bg-white/5 px-6 text-white backdrop-blur-sm hover:border-white/60 hover:bg-white/10 hover:text-white"
              render={<Link href={smileGalleryCta.secondary.href} />}
            >
              {smileGalleryCta.secondary.label}
              <ArrowRight />
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
