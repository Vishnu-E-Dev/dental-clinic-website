"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { DentalOrnament } from "@/components/common/dental-ornament";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { homeAppointmentBanner } from "@/data/home";
import { fadeUpVariants } from "@/lib/motion";

export function AppointmentSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-navy text-white"
      aria-labelledby="home-appointment-heading"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgb(14_165_233/0.22),transparent_45%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_40%,rgb(11_79_138/0.35)_100%)]" />
      <DentalOrnament className="animate-dc-float pointer-events-none absolute -right-4 top-10 hidden h-36 w-28 text-white/10 lg:block" />

      <Container className="relative py-12 sm:py-16 md:py-20">
        <motion.div
          className="max-w-2xl"
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25, margin: "0px 0px -8% 0px" }}
          variants={fadeUpVariants}
        >
          <p className="text-[0.75rem] font-semibold tracking-[0.16em] text-white/65 uppercase">
            Book a visit
          </p>
          <h2
            id="home-appointment-heading"
            className="font-heading mt-3 text-[clamp(1.65rem,6.5vw,2.75rem)] leading-tight font-bold tracking-[-0.02em] text-balance text-white sm:mt-4"
          >
            {homeAppointmentBanner.title}
          </h2>
          <p className="mt-4 max-w-xl text-base text-white/75 sm:text-lg">
            {homeAppointmentBanner.description}
          </p>
          <div className="mt-7 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap sm:mt-8">
            <Button
              size="lg"
              className="min-h-11 w-full rounded-lg bg-white text-primary hover:bg-white/95 min-[400px]:w-auto"
              render={<Link href={homeAppointmentBanner.primary.href} />}
            >
              {homeAppointmentBanner.primary.label}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="min-h-11 w-full rounded-lg border-white/35 bg-transparent text-white hover:border-white/60 hover:bg-white/10 hover:text-white min-[400px]:w-auto"
              render={<Link href={homeAppointmentBanner.secondary.href} />}
            >
              {homeAppointmentBanner.secondary.label}
              <ArrowRight />
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
