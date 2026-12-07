"use client";

import { useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/container";
import { aboutParallaxBand } from "@/data/about";
import { cn } from "@/lib/utils";

/**
 * Full-bleed fixed-background band (Amend Dental–style).
 * Desktop: background-attachment fixed creates the window/parallax reveal.
 * Mobile: scrolls normally — fixed backgrounds are unreliable on iOS.
 */
export function AboutParallaxBand() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative flex min-h-[28rem] items-center overflow-hidden md:min-h-[31.25rem]"
      aria-labelledby="about-parallax-band-heading"
    >
      <div
        className={cn(
          "absolute inset-0 bg-cover bg-center bg-no-repeat",
          !reduceMotion && "md:bg-fixed",
        )}
        style={{ backgroundImage: `url(${aboutParallaxBand.image.src})` }}
        role="img"
        aria-label={aboutParallaxBand.image.alt}
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(110deg,rgb(15_39_66/0.72)_0%,rgb(15_39_66/0.48)_55%,rgb(15_39_66/0.58)_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgb(14_165_233/0.2),transparent_55%)]"
        aria-hidden
      />

      <Container className="relative z-10 py-16 md:py-20">
        <div className="max-w-2xl">
          <h2
            id="about-parallax-band-heading"
            className="font-heading text-[clamp(1.85rem,4vw,3rem)] leading-[1.08] font-bold tracking-[-0.035em] text-balance text-white"
          >
            {aboutParallaxBand.title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
            {aboutParallaxBand.description}
          </p>
        </div>
      </Container>
    </section>
  );
}
