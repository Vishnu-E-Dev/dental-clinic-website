"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { patientInfoCta } from "@/data/patient-information";
import { fadeUpVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function PatientInfoCta() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative flex min-h-[24rem] items-center overflow-hidden text-white md:min-h-[28rem]"
      aria-labelledby="patient-info-cta-heading"
    >
      <div
        className={cn(
          "absolute inset-0 bg-cover bg-center bg-no-repeat",
          !reduceMotion && "md:bg-fixed",
        )}
        style={{
          backgroundImage: `url(${patientInfoCta.backgroundImage.src})`,
        }}
        role="img"
        aria-label={patientInfoCta.backgroundImage.alt}
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(115deg,rgb(15_39_66/0.88)_0%,rgb(15_39_66/0.74)_50%,rgb(15_39_66/0.82)_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_25%,rgb(14_165_233/0.22),transparent_48%)]"
        aria-hidden
      />

      <Container className="relative z-10 py-14 md:py-16">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={fadeUpVariants}
        >
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-white/70 uppercase">
            {patientInfoCta.eyebrow}
          </p>
          <h2
            id="patient-info-cta-heading"
            className="font-heading mt-4 text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.08] font-bold tracking-[-0.03em] text-balance text-white"
          >
            {patientInfoCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
            {patientInfoCta.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              className="rounded-full bg-white px-6 text-primary hover:bg-white/95"
              render={<Link href={patientInfoCta.primary.href} />}
            >
              {patientInfoCta.primary.label}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-white/35 bg-white/5 px-6 text-white backdrop-blur-sm hover:border-white/60 hover:bg-white/10 hover:text-white"
              render={<Link href={patientInfoCta.secondary.href} />}
            >
              {patientInfoCta.secondary.label}
              <ArrowRight />
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
