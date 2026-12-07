"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ImageReveal } from "@/components/animations/image-reveal";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import {
  accentBody,
  accentEyebrow,
  accentGlow,
  accentHeading,
  accentSurface,
} from "@/components/sections/treatments/treatment-accent";
import type { TreatmentDetail } from "@/types/treatment";
import { routes } from "@/config/routes";
import { fadeUpVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

type TreatmentHeroProps = {
  treatment: TreatmentDetail;
};

export function TreatmentHero({ treatment }: TreatmentHeroProps) {
  const reduceMotion = useReducedMotion();
  const { layout, heroImage, supportingImage } = treatment;
  const isNavy = layout.accent === "navy";
  const isSplitLeft = layout.hero === "split-left";
  const bookHref = routes.bookAppointmentWithTreatment(treatment.slug);

  const copy = (
    <motion.div
      className="relative z-10 flex max-w-xl flex-col justify-center"
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      variants={fadeUpVariants}
    >
      <p className={accentEyebrow(layout.accent)}>{treatment.eyebrow}</p>
      <p
        className={cn(
          "font-heading mt-3 text-[clamp(2rem,5vw,3.4rem)] leading-[0.95] font-bold tracking-[-0.04em]",
          isNavy ? "text-white" : "text-navy",
        )}
      >
        {treatment.name}
      </p>
      <h1
        id="treatment-hero-heading"
        className={cn(
          accentHeading(layout.accent),
          "mt-3 text-[clamp(1.25rem,2.3vw,1.75rem)] font-semibold tracking-[-0.02em]",
          isNavy ? "text-sky-50" : "text-slate-700",
        )}
      >
        {treatment.headline}
      </h1>
      <p className={cn(accentBody(layout.accent), "mt-4 text-base md:text-lg")}>
        {treatment.shortDescription}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button
          size="lg"
          className={cn(
            "rounded-full px-6",
            isNavy
              ? "bg-white text-primary hover:bg-white/95"
              : "shadow-[0_14px_30px_rgb(11_79_138/0.22)]",
          )}
          render={<Link href={bookHref} />}
        >
          Book this treatment
          <ArrowRight />
        </Button>
        <Button
          size="lg"
          variant="outline"
          className={cn(
            "rounded-full px-6",
            isNavy
              ? "border-white/35 bg-transparent text-white hover:border-white/60 hover:bg-white/10 hover:text-white"
              : "border-sky-200 bg-white/80 text-navy hover:border-primary/35 hover:bg-sky-50 hover:text-primary",
          )}
          render={<Link href="#treatment-overview" />}
        >
          Explore details
        </Button>
      </div>
      <p
        className={cn(
          "mt-4 text-xs font-medium tracking-wide",
          isNavy ? "text-white/55" : "text-slate-500",
        )}
      >
        Illustrative imagery · Placeholder clinical content pending clinic approval
      </p>
    </motion.div>
  );

  const media = (
    <div className="relative mx-auto w-full max-w-lg pb-6 lg:mx-0 lg:max-w-none lg:pb-5">
      <div
        className={cn(
          "pointer-events-none absolute -top-4 rounded-[1.75rem] border",
          isNavy ? "border-white/20" : "border-primary/15",
          isSplitLeft
            ? "-right-3 hidden h-[70%] w-[58%] md:block"
            : "-left-3 hidden h-[70%] w-[55%] md:block",
        )}
        aria-hidden
      />
      <ImageReveal
        className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] shadow-[0_28px_60px_rgb(15_39_66/0.18)] sm:aspect-[5/6]"
      >
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          sizes="(max-width: 1024px) 90vw, 44vw"
          className="object-cover object-[center_20%] transition-transform duration-[1.1s] ease-out hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(15_39_66/0.35)_100%)]" />
      </ImageReveal>

      <motion.div
        className={cn(
          "absolute -bottom-2 w-[52%] overflow-hidden rounded-[1.15rem] border-4 border-white shadow-[0_18px_40px_rgb(15_39_66/0.2)] sm:-bottom-3 sm:w-[46%]",
          isSplitLeft ? "-right-2 sm:-right-5" : "-left-2 sm:-left-5",
        )}
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative aspect-[5/4]">
          <Image
            src={supportingImage.src}
            alt={supportingImage.alt}
            fill
            sizes="22vw"
            className="object-cover"
          />
        </div>
      </motion.div>
    </div>
  );

  return (
    <section
      className={cn("relative overflow-hidden", accentSurface(layout.accent))}
      aria-labelledby="treatment-hero-heading"
    >
      <div
        className={cn("pointer-events-none absolute inset-0", accentGlow(layout.accent))}
        aria-hidden
      />
      <Container className="relative grid items-center gap-8 pt-10 pb-10 md:gap-10 md:pt-12 md:pb-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:pt-14 lg:pb-14">
        {isSplitLeft ? (
          <>
            <div className="lg:order-2">{copy}</div>
            <div className="lg:order-1">{media}</div>
          </>
        ) : (
          <>
            {copy}
            {media}
          </>
        )}
      </Container>
    </section>
  );
}