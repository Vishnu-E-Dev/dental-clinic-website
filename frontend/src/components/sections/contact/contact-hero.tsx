"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { ArrowRight, ChevronRight, Phone } from "lucide-react";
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
import { contactHero } from "@/data/contact";
import { fadeUpVariants } from "@/lib/motion";

export function ContactHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-[linear-gradient(155deg,#f7fbfe_0%,#e8f3fb_40%,#f8fbfe_72%,#ffffff_100%)]"
      aria-labelledby="contact-hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_10%_18%,rgb(14_165_233/0.18),transparent_42%),radial-gradient(ellipse_at_90%_8%,rgb(11_79_138/0.12),transparent_38%)]"
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute top-[22%] right-[46%] hidden size-28 rounded-full border border-primary/10 lg:block"
        aria-hidden
        animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-16 left-[12%] hidden size-16 rounded-full bg-sky-200/40 blur-xl lg:block"
        aria-hidden
        animate={reduceMotion ? undefined : { y: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <Container className="relative grid items-end gap-12 pt-10 pb-16 md:pt-12 md:pb-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:pt-14 lg:pb-24">
        <motion.div
          className="relative z-10 max-w-xl"
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={fadeUpVariants}
        >
          <Breadcrumb className="mb-7">
            <BreadcrumbList className="text-[0.8rem] text-slate-500">
              {contactHero.breadcrumbs.map((crumb, index) => {
                const isLast = index === contactHero.breadcrumbs.length - 1;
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

          <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-primary uppercase">
            {contactHero.eyebrow}
          </p>
          <p className="font-heading mt-5 text-[clamp(2.5rem,6.8vw,4.4rem)] leading-[0.92] font-bold tracking-[-0.045em] text-navy">
            {contactHero.title}
          </p>
          <h1
            id="contact-hero-heading"
            className="font-heading mt-5 max-w-[18ch] text-[clamp(1.4rem,2.6vw,2rem)] leading-snug font-semibold tracking-[-0.025em] text-slate-700"
          >
            {contactHero.headline}
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600 md:text-lg">
            {contactHero.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              size="lg"
              className="rounded-full px-6 shadow-[0_14px_30px_rgb(11_79_138/0.22)] transition-[transform,box-shadow] duration-500 hover:-translate-y-0.5"
              render={<a href={contactHero.primaryCta.href} />}
            >
              <Phone className="size-4" />
              Call Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-sky-200 bg-white/80 px-6 text-navy hover:border-primary/35 hover:bg-sky-50 hover:text-primary"
              render={<Link href={contactHero.secondaryCta.href} />}
            >
              {contactHero.secondaryCta.label}
              <ArrowRight />
            </Button>
          </div>
          <p className="mt-6 max-w-sm text-xs font-medium tracking-wide text-slate-500">
            {contactHero.note}
          </p>
        </motion.div>

        <div className="relative mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none">
          <div
            className="pointer-events-none absolute top-8 -left-4 hidden h-[68%] w-[48%] -rotate-2 rounded-[2rem] border border-primary/15 md:block"
            aria-hidden
          />
          <ImageReveal className="relative ml-auto aspect-[4/5] w-[90%] overflow-hidden rounded-[2rem] shadow-[0_32px_70px_rgb(15_39_66/0.2)] sm:aspect-[5/6] md:w-[86%]">
            <Image
              src={contactHero.image.src}
              alt={contactHero.image.alt}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 44vw"
              className="object-cover object-center transition-transform duration-[1.15s] ease-out hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_52%,rgb(15_39_66/0.4)_100%)]" />
          </ImageReveal>

          <motion.div
            className="absolute -bottom-5 left-0 w-[50%] overflow-hidden rounded-[1.35rem] border-[3px] border-white shadow-[0_20px_44px_rgb(15_39_66/0.22)] sm:w-[44%] md:-bottom-8"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative aspect-[5/4]">
              <Image
                src={contactHero.supportingImage.src}
                alt={contactHero.supportingImage.alt}
                fill
                sizes="(max-width: 1024px) 45vw, 22vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
