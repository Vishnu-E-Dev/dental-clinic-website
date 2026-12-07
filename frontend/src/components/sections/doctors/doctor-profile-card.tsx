"use client";

import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  doctorBookingHref,
  doctorHref,
} from "@/lib/public-doctors/links";
import { getDoctorCardImageUrl } from "@/lib/public-doctors/image-url";
import type { DoctorProfile } from "@/types/home";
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
  damping: 26,
  mass: 0.8,
};

type DoctorProfileCardProps = {
  doctor: DoctorProfile;
  className?: string;
  compact?: boolean;
};

export function DoctorProfileCard({
  doctor,
  className,
  compact = false,
}: DoctorProfileCardProps) {
  const reduceMotion = useReducedMotion();
  const hoverState = reduceMotion ? undefined : "hover";
  const cardImageSrc = getDoctorCardImageUrl(doctor);

  return (
    <motion.article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[0.9rem] border border-sky-200/80 bg-white shadow-[0_14px_36px_rgb(15_39_66/0.07)]",
        className,
      )}
      initial="rest"
      animate="rest"
      whileHover={hoverState}
      variants={{
        rest: { y: 0, transition: leaveTween },
        hover: { y: -6, transition: hoverSpring },
      }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 z-20 rounded-[0.9rem]"
        variants={{
          rest: {
            boxShadow: "0 14px 36px rgba(15,39,66,0.07)",
            transition: leaveTween,
          },
          hover: {
            boxShadow: "0 26px 52px rgba(14,165,233,0.16)",
            transition: softTween,
          },
        }}
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute inset-0 z-20 rounded-[0.9rem] ring-1 ring-primary/25"
        variants={{
          rest: { opacity: 0, transition: leaveTween },
          hover: { opacity: 1, transition: softTween },
        }}
        aria-hidden
      />

      <div
        className={cn(
          "relative overflow-hidden bg-slate-100",
          compact ? "h-[12rem]" : "h-[13.5rem] sm:h-[14.5rem]",
        )}
      >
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
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
              className="object-cover object-center"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-sky-50 font-heading text-2xl font-bold text-navy">
              {doctor.initials}
            </div>
          )}
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(15_39_66/0.08)_0%,transparent_40%,rgb(15_39_66/0.48)_100%)]" />
        <div className="absolute right-3 bottom-3 z-10 flex size-9 items-center justify-center rounded-md border border-white/30 bg-navy/55 text-[0.68rem] font-semibold text-white backdrop-blur-md">
          {doctor.initials}
        </div>
      </div>

      <div className="relative z-10 flex flex-1 flex-col border-t border-sky-100/90 bg-[linear-gradient(180deg,#ffffff_0%,#f5faff_100%)] px-4 pt-4 pb-4 sm:px-5 sm:pb-5">
        <div className="flex items-center gap-2">
          <span className="h-px w-3.5 bg-primary/50" aria-hidden />
          <p className="text-[0.62rem] font-semibold tracking-[0.14em] text-primary uppercase">
            {doctor.specialty}
          </p>
        </div>
        <h3 className="font-heading mt-2 text-[1.05rem] leading-snug font-semibold tracking-[-0.02em] text-navy">
          {doctor.name}
        </h3>
        <p className="mt-1 text-[0.78rem] text-slate-600">
          {doctor.qualification}
        </p>
        <p className="mt-1.5 line-clamp-2 text-[0.72rem] leading-relaxed text-slate-500">
          {doctor.experienceLabel}
        </p>

        {!compact ? (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {doctor.focusAreas.slice(0, 2).map((area) => (
              <li
                key={area}
                className="rounded-md border border-sky-200/80 bg-white/90 px-2 py-0.5 text-[0.65rem] text-slate-600"
              >
                {area}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
          <Button
            size="sm"
            variant="outline"
            className="h-9 rounded-md border-navy/15 bg-white text-[0.72rem] text-navy hover:border-primary/35 hover:bg-sky-50/80"
            render={<Link href={doctorHref(doctor.slug)} />}
          >
            View Profile
          </Button>
          <Button
            size="sm"
            className="h-9 rounded-md text-[0.72rem] shadow-[0_8px_18px_rgb(11_79_138/0.22)]"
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
