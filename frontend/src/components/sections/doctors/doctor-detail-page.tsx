"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  Languages,
  Stethoscope,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Container } from "@/components/layout/container";
import { DoctorProfileCard } from "@/components/sections/doctors/doctor-profile-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { doctorBookingHref } from "@/lib/public-doctors/links";
import { getDoctorPortraitImageUrl } from "@/lib/public-doctors/image-url";
import { routes } from "@/config/routes";
import type { DoctorProfile } from "@/types/home";
import { fadeUpVariants } from "@/lib/motion";

type DoctorDetailPageProps = {
  doctor: DoctorProfile;
  relatedDoctors?: DoctorProfile[];
};

export function DoctorDetailPageView({
  doctor,
  relatedDoctors = [],
}: DoctorDetailPageProps) {
  const reduceMotion = useReducedMotion();
  const related = relatedDoctors
    .filter(
      (item) =>
        item.slug !== doctor.slug && item.specialty === doctor.specialty,
    )
    .slice(0, 3);
  const relatedFallback =
    related.length > 0
      ? related
      : relatedDoctors.filter((item) => item.slug !== doctor.slug).slice(0, 3);
  const portraitSrc = getDoctorPortraitImageUrl(doctor);

  return (
    <>
      <section
        className="relative overflow-hidden bg-[linear-gradient(165deg,#f4f9fd_0%,#e8f3fb_40%,#f8fbfe_100%)]"
        aria-labelledby="doctor-detail-heading"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgb(14_165_233/0.14),transparent_42%)]"
          aria-hidden
        />

        <Container className="relative pt-6 pb-12 md:pt-8 md:pb-14 lg:pb-16">
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={fadeUpVariants}
          >
            <Link
              href={routes.doctors}
              className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-navy"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Back to Our Doctors
            </Link>
          </motion.div>

          <div className="mt-5 grid items-start gap-8 md:mt-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
            <motion.div
              className="relative"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.35rem] border border-sky-200/70 shadow-[0_28px_60px_rgb(15_39_66/0.16)]">
                <Image
                  src={portraitSrc}
                  alt={doctor.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 42vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(15_39_66/0.45)_100%)]" />
              </div>
              <div
                className="pointer-events-none absolute -top-4 -right-3 hidden size-24 rounded-full border border-primary/20 md:block"
                aria-hidden
              />
              <div className="absolute -bottom-5 left-5 right-5 rounded-[0.9rem] border border-sky-200/80 bg-white/95 p-4 shadow-[0_16px_36px_rgb(15_39_66/0.12)] backdrop-blur-sm md:left-8 md:right-auto md:w-[70%]">
                <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-primary uppercase">
                  {doctor.specialty}
                </p>
                <p className="font-heading mt-1 text-lg font-bold text-navy">
                  {doctor.experienceLabel || `${doctor.yearsExperience} years`}
                </p>
              </div>
            </motion.div>

            <motion.div
              className="pt-2 lg:pt-6"
              initial={reduceMotion ? false : "hidden"}
              animate="visible"
              variants={fadeUpVariants}
            >
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="rounded-md border border-sky-200 bg-white text-primary">
                  {doctor.specialty}
                </Badge>
              </div>

              <h1
                id="doctor-detail-heading"
                className="font-heading mt-4 text-[clamp(2rem,4vw,3.1rem)] leading-[1.05] font-bold tracking-[-0.04em] text-navy"
              >
                {doctor.name}
              </h1>
              <p className="mt-3 text-base font-medium text-slate-600 md:text-lg">
                {doctor.qualification}
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
                {doctor.bio}
              </p>

              <blockquote className="mt-6 max-w-xl border-l-2 border-primary/40 pl-4 text-base leading-relaxed text-slate-600 italic">
                “{doctor.philosophy}”
              </blockquote>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="rounded-full px-6 shadow-[0_14px_30px_rgb(11_79_138/0.22)]"
                  render={<Link href={doctorBookingHref(doctor.slug)} />}
                >
                  <CalendarDays className="size-4" aria-hidden />
                  Book Consultation
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-sky-200 bg-white/85 px-6 text-navy hover:border-primary/35 hover:text-primary"
                  render={<Link href={routes.doctors} />}
                >
                  All Doctors
                  <ArrowRight />
                </Button>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      <SectionWrapper aria-labelledby="doctor-expertise-heading">
        <div className="grid gap-6 lg:grid-cols-3">
          <ScrollReveal>
            <ExpertisePanel
              icon={Stethoscope}
              title="Clinical expertise"
              items={doctor.clinicalExpertise}
            />
          </ScrollReveal>
          <ScrollReveal delay={0.06}>
            <ExpertisePanel
              icon={GraduationCap}
              title="Qualifications"
              items={doctor.education}
            />
          </ScrollReveal>
          <ScrollReveal delay={0.12}>
            <ExpertisePanel
              icon={Languages}
              title="Languages"
              items={doctor.languages}
            />
          </ScrollReveal>
        </div>

        <ScrollReveal className="mt-8 rounded-[1.1rem] border border-sky-200/80 bg-[linear-gradient(165deg,#e8f4ff_0%,#f5faff_45%,#ffffff_100%)] p-6 md:p-8">
          <h2
            id="doctor-expertise-heading"
            className="font-heading text-2xl font-bold tracking-tight text-navy"
          >
            Focus areas
          </h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            Clinical focus areas for this specialist.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {doctor.focusAreas.map((area) => (
              <li
                key={area}
                className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-3.5 py-2 text-sm font-medium text-navy"
              >
                <CheckCircle2 className="size-4 text-primary" aria-hidden />
                {area}
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </SectionWrapper>

      <SectionWrapper
        tone="blue"
        className="relative overflow-x-clip"
        aria-labelledby="doctor-related-heading"
      >
        <ScrollReveal className="max-w-2xl">
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
            Related clinicians
          </p>
          <h2
            id="doctor-related-heading"
            className="font-heading mt-3 text-[clamp(1.7rem,3vw,2.4rem)] font-bold tracking-[-0.03em] text-navy"
          >
            Other specialists you may explore.
          </h2>
        </ScrollReveal>

        <StaggerContainer className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {relatedFallback.map((item) => (
            <StaggerItem key={item.slug}>
              <DoctorProfileCard doctor={item} compact />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </SectionWrapper>

      <section className="relative overflow-hidden bg-navy py-16 text-white md:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgb(14_165_233/0.22),transparent_50%)]"
          aria-hidden
        />
        <Container className="relative text-center">
          <h2 className="font-heading text-[clamp(1.7rem,3vw,2.5rem)] font-bold tracking-tight text-balance">
            Request a consultation with {doctor.name}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/75 md:text-lg">
            Booking opens with this clinician preselected. Request
            flow only — no live scheduling yet.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              size="lg"
              className="rounded-full bg-white px-6 text-primary hover:bg-white/95"
              render={<Link href={doctorBookingHref(doctor.slug)} />}
            >
              <CalendarDays className="size-4" aria-hidden />
              Book Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-white/35 bg-transparent px-6 text-white hover:border-white/60 hover:bg-white/10 hover:text-white"
              render={<Link href={routes.contactUs} />}
            >
              Contact Clinic
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

function ExpertisePanel({
  icon: Icon,
  title,
  items,
}: {
  icon: typeof Stethoscope;
  title: string;
  items: string[];
}) {
  return (
    <div className="h-full rounded-[1.1rem] border border-sky-200/80 bg-[linear-gradient(180deg,#ffffff_0%,#f5faff_100%)] p-6 shadow-[0_14px_36px_rgb(15_39_66/0.06)]">
      <span className="inline-flex size-11 items-center justify-center rounded-[0.8rem] border border-sky-200 bg-sky-50 text-primary">
        <Icon className="size-5" aria-hidden />
      </span>
      <h3 className="font-heading mt-4 text-lg font-semibold tracking-tight text-navy">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
          >
            <CheckCircle2
              className="mt-0.5 size-4 shrink-0 text-primary"
              aria-hidden
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
