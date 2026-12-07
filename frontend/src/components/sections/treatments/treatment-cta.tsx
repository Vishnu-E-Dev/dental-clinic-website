"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import type { TreatmentDetail } from "@/types/treatment";
import { routes } from "@/config/routes";
import { fadeUpVariants } from "@/lib/motion";

type TreatmentCtaProps = {
  treatment: TreatmentDetail;
};

export function TreatmentCta({ treatment }: TreatmentCtaProps) {
  const reduceMotion = useReducedMotion();
  const bookHref = routes.bookAppointmentWithTreatment(treatment.slug);

  return (
    <section
      className="relative overflow-hidden bg-navy text-white"
      aria-labelledby="treatment-cta-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgb(14_165_233/0.28),transparent_45%),linear-gradient(115deg,transparent_40%,rgb(11_79_138/0.4)_100%)]"
        aria-hidden
      />

      <Container className="relative grid items-center gap-10 py-16 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <motion.div
          className="max-w-xl"
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={fadeUpVariants}
        >
          <p className="text-[0.75rem] font-semibold tracking-[0.16em] text-white/65 uppercase">
            Book appointment
          </p>
          <h2
            id="treatment-cta-heading"
            className="font-heading mt-4 text-[clamp(1.75rem,3vw,2.6rem)] leading-tight font-bold tracking-[-0.02em] text-balance"
          >
            {treatment.ctaTitle}
          </h2>
          <p className="mt-4 max-w-lg text-lg text-white/75">
            {treatment.ctaDescription}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              size="lg"
              className="rounded-full bg-white px-6 text-primary hover:bg-white/95"
              render={<Link href={bookHref} />}
            >
              Book {treatment.name}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-white/35 bg-transparent px-6 text-white hover:border-white/60 hover:bg-white/10 hover:text-white"
              render={<Link href={routes.contactUs} />}
            >
              Contact clinic
              <ArrowRight />
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none"
          initial={reduceMotion ? false : { opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative aspect-[5/4] overflow-hidden rounded-[1.5rem] border border-white/15 shadow-[0_24px_50px_rgb(0_0_0/0.28)]">
            <Image
              src={treatment.supportingImage.src}
              alt={treatment.supportingImage.alt}
              fill
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(15_39_66/0.45)_100%)]" />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
