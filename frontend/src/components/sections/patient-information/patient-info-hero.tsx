"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ImageReveal } from "@/components/animations/image-reveal";
import { Container } from "@/components/layout/container";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { patientInfoHero } from "@/data/patient-information";
import { fadeUpVariants } from "@/lib/motion";

export function PatientInfoHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-[linear-gradient(155deg,#f7fbfe_0%,#e8f3fb_42%,#ffffff_100%)]"
      aria-labelledby="patient-info-hero-heading"
    >
      <div
        className="pointer-events-none absolute top-[-10%] right-[-6%] size-[22rem] rounded-full bg-[radial-gradient(circle,rgb(14_165_233/0.16),transparent_70%)] blur-3xl"
        aria-hidden
      />

      <Container className="relative grid items-center gap-10 pt-10 pb-14 md:pt-12 md:pb-16 lg:grid-cols-[1fr_0.95fr] lg:gap-12 lg:pb-20">
        <motion.div
          className="relative z-10 max-w-xl"
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={fadeUpVariants}
        >
          <Breadcrumb className="mb-6">
            <BreadcrumbList className="text-[0.8rem] text-slate-500">
              {patientInfoHero.breadcrumbs.map((crumb, index) => {
                const isLast = index === patientInfoHero.breadcrumbs.length - 1;
                return (
                  <Fragment key={crumb.label}>
                    {index > 0 ? (
                      <BreadcrumbSeparator>
                        <ChevronRight className="size-3.5" />
                      </BreadcrumbSeparator>
                    ) : null}
                    <BreadcrumbItem>
                      {isLast || !("href" in crumb) || !crumb.href ? (
                        <BreadcrumbPage className="font-medium text-navy">
                          {crumb.label}
                        </BreadcrumbPage>
                      ) : (
                        <BreadcrumbLink
                          className="hover:text-primary"
                          render={<Link href={crumb.href} />}
                        >
                          {crumb.label}
                        </BreadcrumbLink>
                      )}
                    </BreadcrumbItem>
                  </Fragment>
                );
              })}
            </BreadcrumbList>
          </Breadcrumb>

          <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white/80 px-3.5 py-1.5 shadow-[0_10px_28px_rgb(15_39_66/0.05)]">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden />
            <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-primary uppercase">
              {patientInfoHero.eyebrow}
            </p>
          </div>
          <p className="font-heading mt-5 text-[clamp(2.4rem,5.5vw,3.75rem)] leading-[0.95] font-bold tracking-[-0.045em] text-navy">
            {patientInfoHero.title}
          </p>
          <h1
            id="patient-info-hero-heading"
            className="font-heading mt-4 max-w-[22ch] text-[clamp(1.25rem,2.2vw,1.7rem)] leading-snug font-semibold tracking-[-0.02em] text-slate-700"
          >
            {patientInfoHero.headline}
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
            {patientInfoHero.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Button
              size="lg"
              className="rounded-full px-6 shadow-[0_14px_30px_rgb(11_79_138/0.2)]"
              render={<Link href={patientInfoHero.primaryCta.href} />}
            >
              {patientInfoHero.primaryCta.label}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-sky-200 bg-white/80 px-6 text-navy hover:border-primary/35 hover:bg-sky-50 hover:text-primary"
              render={<Link href={patientInfoHero.secondaryCta.href} />}
            >
              {patientInfoHero.secondaryCta.label}
              <ArrowRight />
            </Button>
          </div>
        </motion.div>

        <ImageReveal className="relative mx-auto aspect-[5/4] w-full max-w-lg overflow-hidden rounded-[1.75rem] shadow-[0_28px_60px_rgb(15_39_66/0.16)] lg:mx-0 lg:max-w-none">
          <Image
            src={patientInfoHero.image.src}
            alt={patientInfoHero.image.alt}
            fill
            priority
            sizes="(max-width: 1024px) 90vw, 46vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(15_39_66/0.35)_100%)]" />
        </ImageReveal>
      </Container>
    </section>
  );
}
