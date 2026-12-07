"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  doctorBookingHref,
  doctorHref,
} from "@/lib/public-doctors/links";
import { getDoctorPortraitImageUrl } from "@/lib/public-doctors/image-url";
import type { DoctorProfile } from "@/types/home";

type DoctorsFeaturedProps = {
  doctor?: DoctorProfile | null;
};

export function DoctorsFeatured({ doctor }: DoctorsFeaturedProps) {
  const reduceMotion = useReducedMotion();

  if (!doctor) return null;

  const portraitSrc = getDoctorPortraitImageUrl(doctor);

  return (
    <SectionWrapper
      className="relative overflow-x-clip"
      aria-labelledby="doctors-featured-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgb(14_165_233/0.1),transparent_45%)]"
        aria-hidden
      />

      <ScrollReveal className="mx-auto max-w-2xl text-center lg:mx-0 lg:max-w-xl lg:text-left">
        <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
          Lead specialist
        </p>
        <h2
          id="doctors-featured-heading"
          className="font-heading mt-3 text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance text-navy"
        >
          Featured clinician for calm cosmetic consultations.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
          An elegant introduction to our demonstration lead specialist. Replace
          with the clinic’s confirmed clinical director profile.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.08} className="relative mt-12">
        <article className="grid overflow-hidden rounded-[1.35rem] border border-sky-200/80 bg-white shadow-[0_22px_50px_rgb(15_39_66/0.09)] lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative min-h-[22rem] overflow-hidden lg:min-h-[32rem]">
            <motion.div
              className="absolute inset-0"
              initial={reduceMotion ? false : { scale: 1.06 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={portraitSrc}
                alt={doctor.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-center"
              />
            </motion.div>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(15_39_66/0.55)_100%)] lg:bg-[linear-gradient(90deg,transparent_35%,rgb(15_39_66/0.15)_100%)]" />
            <div className="absolute bottom-5 left-5 right-5 z-10 lg:hidden">
              <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-sky-100 uppercase">
                {doctor.specialty}
              </p>
              <p className="font-heading mt-1 text-2xl font-bold text-white">
                {doctor.name}
              </p>
            </div>
            <div
              className="pointer-events-none absolute top-6 right-6 hidden size-24 rounded-full border border-white/35 lg:block"
              aria-hidden
            />
          </div>

          <div className="relative flex flex-col justify-center bg-[linear-gradient(165deg,#ffffff_0%,#f5faff_55%,#eef6ff_100%)] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="rounded-md border border-sky-200 bg-white text-primary">
                {doctor.specialty}
              </Badge>
            </div>

            <h3 className="font-heading mt-4 hidden text-[clamp(1.6rem,2.4vw,2.15rem)] font-bold tracking-[-0.03em] text-navy lg:block">
              {doctor.name}
            </h3>
            <p className="mt-2 text-sm font-medium text-slate-600 lg:mt-3">
              {doctor.qualification} · {doctor.yearsExperience} years experience
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {doctor.bio}
            </p>

            <div className="mt-6 rounded-[0.9rem] border border-sky-200/80 bg-white/80 p-4">
              <p className="inline-flex items-center gap-2 text-[0.7rem] font-semibold tracking-[0.12em] text-primary uppercase">
                <Sparkles className="size-3.5" aria-hidden />
                Clinical focus
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {doctor.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="rounded-full border border-sky-200 bg-sky-50/80 px-3 py-1 text-xs font-medium text-navy"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <blockquote className="mt-5 border-l-2 border-primary/40 pl-4 text-sm leading-relaxed text-slate-600 italic">
              “{doctor.philosophy}”
            </blockquote>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                className="rounded-full px-5 shadow-[0_12px_28px_rgb(11_79_138/0.2)]"
                render={<Link href={doctorBookingHref(doctor.slug)} />}
              >
                <CalendarDays className="size-4" aria-hidden />
                Book Consultation
              </Button>
              <Button
                variant="outline"
                className="rounded-full border-sky-200 bg-white px-5 text-navy hover:border-primary/35 hover:text-primary"
                render={<Link href={doctorHref(doctor.slug)} />}
              >
                View Full Profile
                <ArrowRight />
              </Button>
            </div>
          </div>
        </article>
      </ScrollReveal>
    </SectionWrapper>
  );
}
