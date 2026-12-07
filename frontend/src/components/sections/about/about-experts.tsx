"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { aboutExperts } from "@/data/about";
import { doctorHref } from "@/lib/public-doctors/links";
import {
  getDoctorCardImageUrl,
  getDoctorPortraitImageUrl,
} from "@/lib/public-doctors/image-url";
import type { DoctorProfile } from "@/types/home";
import { routes } from "@/config/routes";
import { cn } from "@/lib/utils";

const softTween = {
  type: "tween" as const,
  duration: 0.5,
  ease: [0.22, 1, 0.36, 1] as const,
};

const hoverSpring = {
  type: "spring" as const,
  stiffness: 220,
  damping: 24,
  mass: 0.75,
};

type AboutExpertsProps = {
  doctors: DoctorProfile[];
};

export function AboutExperts({ doctors }: AboutExpertsProps) {
  if (doctors.length === 0) return null;
  const [lead, ...rest] = doctors;
  const supporting = rest.slice(0, 5);

  return (
    <SectionWrapper
      tone="blue"
      className="relative overflow-x-clip"
      aria-labelledby="about-experts-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgb(14_165_233/0.12),transparent_45%)]"
        aria-hidden
      />

      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <ScrollReveal className="max-w-2xl">
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
            {aboutExperts.eyebrow}
          </p>
          <h2
            id="about-experts-heading"
            className="font-heading mt-4 text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance text-navy"
          >
            {aboutExperts.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
            {aboutExperts.description}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <Button
            className="rounded-full px-6 shadow-[0_12px_28px_rgb(11_79_138/0.2)]"
            render={<Link href={aboutExperts.cta.href} />}
          >
            {aboutExperts.cta.label}
            <ArrowRight />
          </Button>
        </ScrollReveal>
      </div>

      {lead ? (
        <ScrollReveal className="relative mt-12">
          <article className="grid overflow-hidden rounded-[1.75rem] border border-sky-200/70 bg-white shadow-[0_20px_48px_rgb(15_39_66/0.08)] lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative min-h-[22rem] lg:min-h-[28rem]">
              <Image
                src={getDoctorPortraitImageUrl(lead)}
                alt={lead.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(15_39_66/0.45)_100%)] lg:bg-[linear-gradient(90deg,transparent_55%,rgb(15_39_66/0.08)_100%)]" />
            </div>

            <div className="flex flex-col justify-center px-6 py-8 sm:px-8 md:px-10 md:py-10">
              <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-primary uppercase">
                Lead clinician
              </p>
              <h3 className="font-heading mt-3 text-[clamp(1.5rem,2.5vw,2.1rem)] font-bold tracking-tight text-navy">
                {lead.name}
              </h3>
              <p className="mt-2 text-base text-slate-600">
                {lead.qualification} · {lead.specialty}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {lead.experienceLabel}
              </p>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-600 md:text-base">
                Placeholder biography describing a calm clinical style, careful
                diagnostics and collaborative treatment planning. Replace with
                verified credentials before launch.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  className="rounded-full px-5"
                  render={<Link href={doctorHref(lead.slug)} />}
                >
                  View profile
                </Button>
                <Button
                  variant="outline"
                  className="rounded-full border-sky-200 px-5 text-navy hover:border-primary/35 hover:bg-sky-50 hover:text-primary"
                  render={<Link href={routes.bookAppointment} />}
                >
                  <CalendarDays className="size-4" aria-hidden />
                  Book
                </Button>
              </div>
            </div>
          </article>
        </ScrollReveal>
      ) : null}

      <StaggerContainer className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
        {supporting.map((doctor, index) => (
          <StaggerItem
            key={doctor.slug}
            className={cn(index === 0 && "sm:col-span-2 lg:col-span-1")}
          >
            <ExpertMiniCard doctor={doctor} />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  );
}

function ExpertMiniCard({
  doctor,
}: {
  doctor: DoctorProfile;
}) {
  const reduceMotion = useReducedMotion();
  const cardImageSrc = getDoctorCardImageUrl(doctor);

  return (
    <motion.article
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-sky-200/80 bg-white shadow-[0_12px_28px_rgb(15_39_66/0.06)]"
      initial="rest"
      animate="rest"
      whileHover={reduceMotion ? undefined : "hover"}
      variants={{
        rest: { y: 0 },
        hover: { y: -6, transition: hoverSpring },
      }}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <motion.div
          className="absolute inset-0"
          variants={{
            rest: { scale: 1, transition: softTween },
            hover: { scale: 1.06, transition: softTween },
          }}
        >
          <Image
            src={cardImageSrc}
            alt={doctor.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
            className="object-cover object-center"
          />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(15_39_66/0.55)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 p-3.5">
          <h3 className="font-heading text-[0.95rem] leading-snug font-bold text-white">
            {doctor.name}
          </h3>
          <p className="mt-1 text-[0.7rem] font-medium tracking-wide text-sky-100 uppercase">
            {doctor.specialty}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 px-3.5 py-3">
        <p className="truncate text-[0.75rem] text-slate-500">
          {doctor.qualification}
        </p>
        <Link
          href={doctorHref(doctor.slug)}
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-sky-200 text-navy transition-colors hover:border-primary/40 hover:bg-sky-50 hover:text-primary"
          aria-label={`View profile for ${doctor.name}`}
        >
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </motion.article>
  );
}
