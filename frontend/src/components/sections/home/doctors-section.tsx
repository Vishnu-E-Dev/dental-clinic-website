"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Stethoscope } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  doctorBookingHref,
  doctorHref,
} from "@/lib/public-doctors/links";
import { getDoctorCardImageUrl } from "@/lib/public-doctors/image-url";
import type { DoctorProfile } from "@/types/home";
import { routes } from "@/config/routes";
import { cn } from "@/lib/utils";

const softTween = {
  type: "tween" as const,
  duration: 0.55,
  ease: [0.16, 1, 0.3, 1] as const,
};

const leaveTween = {
  type: "tween" as const,
  duration: 0.4,
  ease: [0.33, 1, 0.68, 1] as const,
};

const hoverSpring = {
  type: "spring" as const,
  stiffness: 200,
  damping: 24,
  mass: 0.8,
};

type DoctorsSectionProps = {
  doctors: DoctorProfile[];
};

export function DoctorsSection({ doctors }: DoctorsSectionProps) {
  const featured =
    doctors.filter((doctor) => doctor.featured).length > 0
      ? doctors.filter((doctor) => doctor.featured)
      : doctors;
  const featuredDoctors = featured.slice(0, 4);
  return (
    <SectionWrapper
      className="relative overflow-x-clip"
      aria-labelledby="home-doctors-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgb(14_165_233/0.1),transparent_42%),radial-gradient(ellipse_at_bottom_left,rgb(11_79_138/0.06),transparent_50%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-20 right-[-8%] size-[22rem] rounded-full bg-sky-200/30 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[-6%] size-[18rem] rounded-full bg-primary/10 blur-3xl"
        aria-hidden
      />

      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <ScrollReveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-3.5 py-1 text-[0.7rem] font-semibold tracking-[0.16em] text-primary uppercase shadow-sm backdrop-blur-sm">
            <Stethoscope className="size-3.5" aria-hidden />
            Meet our doctors
          </p>
          <h2
            id="home-doctors-heading"
            className="font-heading mt-4 text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance text-navy"
          >
            Specialist-led care with a calm clinical manner.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
            Verified clinician profiles managed by your clinic team.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <Button
            className="min-h-11 w-full rounded-full px-6 shadow-[0_12px_28px_rgb(11_79_138/0.2)] transition-[transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_rgb(11_79_138/0.26)] sm:w-auto"
            render={<Link href={routes.doctors} />}
          >
            View All Doctors
            <ArrowRight />
          </Button>
        </ScrollReveal>
      </div>

      {featuredDoctors.length > 0 ? (
        <StaggerContainer className="relative mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {featuredDoctors.map((doctor, index) => (
            <StaggerItem key={doctor.slug}>
              <DoctorCard doctor={doctor} index={index} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      ) : (
        <p className="mt-10 rounded-2xl border border-dashed border-sky-200 bg-white/80 px-6 py-12 text-center text-sm text-slate-600">
          No clinicians are published on the website yet. Add active doctors in
          the admin console to show them here.
        </p>
      )}
    </SectionWrapper>
  );
}

function DoctorCard({
  doctor,
  index,
}: {
  doctor: DoctorProfile;
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const hoverState = reduceMotion ? undefined : "hover";
  const cardImageSrc = getDoctorCardImageUrl(doctor);

  return (
    <motion.article
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-sky-200/80 bg-[linear-gradient(165deg,#ffffff_0%,#f5faff_55%,#ffffff_100%)] shadow-[0_16px_40px_rgb(15_39_66/0.07)]"
      initial="rest"
      animate="rest"
      whileHover={hoverState}
      variants={{
        rest: { y: 0, transition: leaveTween },
        hover: { y: -8, transition: hoverSpring },
      }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 z-20 rounded-[1.35rem] ring-1 ring-sky-200/50"
        variants={{
          rest: {
            boxShadow: "0 16px 40px rgba(15,39,66,0.07)",
            transition: leaveTween,
          },
          hover: {
            boxShadow: "0 28px 56px rgba(11,79,138,0.16)",
            transition: softTween,
          },
        }}
        aria-hidden
      />

      <div className="relative h-[15.5rem] overflow-hidden sm:h-[16.25rem]">
        <motion.div
          className="absolute inset-0"
          variants={{
            rest: { scale: 1, transition: leaveTween },
            hover: { scale: 1.06, transition: softTween },
          }}
        >
          {cardImageSrc ? (
            <Image
              src={cardImageSrc}
              alt={doctor.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover object-center"
              priority={index < 2}
              loading={index < 2 ? undefined : "lazy"}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-sky-50 font-heading text-2xl font-bold text-navy">
              {doctor.initials}
            </div>
          )}
        </motion.div>

        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(15_39_66/0.05)_0%,transparent_40%,rgb(15_39_66/0.55)_100%)]" />
        <motion.div
          className="absolute inset-0 bg-[linear-gradient(135deg,rgb(14_165_233/0.22),transparent_55%)]"
          variants={{
            rest: { opacity: 0, transition: leaveTween },
            hover: { opacity: 1, transition: softTween },
          }}
          aria-hidden
        />


        <div className="absolute right-3 bottom-3 z-10 rounded-full border border-white/35 bg-navy/60 px-2.5 py-1 text-[0.62rem] font-semibold tracking-wide text-white backdrop-blur-md">
          {doctor.experienceLabel.split("·")[0]?.trim()}
        </div>
      </div>

      <div className="relative z-10 -mt-7 flex flex-1 flex-col px-4 pb-4 sm:px-5 sm:pb-5">
        <div className="mb-3 flex items-end justify-between gap-3">
          <div className="flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-sky-100 to-white font-heading text-sm font-bold tracking-tight text-navy shadow-[0_10px_24px_rgb(15_39_66/0.16)] ring-4 ring-white">
            {doctor.initials}
          </div>
          <span className="mb-1 inline-flex max-w-[9.5rem] truncate rounded-full border border-sky-200/90 bg-white/95 px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.08em] text-primary uppercase shadow-sm">
            {doctor.specialty}
          </span>
        </div>

        <h3 className="font-heading text-[1.08rem] leading-snug font-bold tracking-tight text-navy">
          {doctor.name}
        </h3>
        <p className="mt-1.5 text-[0.84rem] leading-relaxed text-slate-600">
          {doctor.qualification}
        </p>
        <p className="mt-1 text-[0.75rem] leading-relaxed text-slate-500">
          {doctor.experienceLabel}
        </p>

        <div className="mt-auto grid grid-cols-2 gap-2.5 pt-5">
          <Button
            size="sm"
            variant="outline"
            className={cn(
              "h-9 rounded-full border-sky-200/90 bg-white px-3 text-[0.75rem] font-semibold text-navy",
              "hover:border-primary/35 hover:bg-sky-50 hover:text-primary",
            )}
            render={<Link href={doctorHref(doctor.slug)} />}
          >
            Profile
          </Button>
          <Button
            size="sm"
            className="h-9 rounded-full px-3 text-[0.75rem] font-semibold shadow-[0_10px_22px_rgb(11_79_138/0.22)]"
            render={<Link href={doctorBookingHref(doctor.slug)} />}
          >
            <CalendarDays className="size-3.5" aria-hidden />
            Book
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
