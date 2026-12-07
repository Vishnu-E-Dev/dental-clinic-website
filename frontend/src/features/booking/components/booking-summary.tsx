"use client";

import Image from "next/image";
import { CalendarDays, Clock3, Phone, Stethoscope, UserRound } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { brandConfig } from "@/config/brand";
import {
  DEMO_AVAILABILITY_DISCLAIMER,
  NO_PAYMENT_MESSAGE,
} from "@/features/booking/constants";
import {
  formatDisplayDate,
  formatDisplayTime,
} from "@/features/booking/lib/date-utils";
import type { BookingTreatmentOption } from "@/features/booking/types";
import { ANY_DOCTOR_SLUG } from "@/features/booking/types";
import { BOOKING_STEPS } from "@/features/booking/types";
import type { DoctorProfile } from "@/types/home";
import { cn } from "@/lib/utils";

type BookingSummaryProps = {
  step: number;
  treatment?: BookingTreatmentOption;
  doctor?: DoctorProfile | null;
  doctorSlug: string;
  appointmentDate: string | null;
  startTime: string | null;
  className?: string;
  compact?: boolean;
};

export function BookingSummary({
  step,
  treatment,
  doctor,
  doctorSlug,
  appointmentDate,
  startTime,
  className,
  compact = false,
}: BookingSummaryProps) {
  const reduceMotion = useReducedMotion();
  const progress = Math.min(100, Math.round(((Math.min(step, 5) - 1) / 4) * 100));
  const doctorLabel =
    doctorSlug === ANY_DOCTOR_SLUG
      ? "Any available doctor"
      : doctor?.name ?? "Not selected";

  return (
    <aside
      className={cn(
        "overflow-hidden rounded-[1.35rem] border border-sky-200/80 bg-white/90 shadow-[0_18px_44px_rgb(15_39_66/0.08)] backdrop-blur-md",
        className,
      )}
    >
      <div className="border-b border-sky-100 bg-[linear-gradient(135deg,#0b4f8a_0%,#176bce_55%,#0ea5e9_100%)] px-5 py-4 text-white">
        <p className="text-[0.68rem] font-semibold tracking-[0.16em] uppercase opacity-90">
          Appointment summary
        </p>
        <p className="font-heading mt-1 text-lg font-bold tracking-tight">
          {BOOKING_STEPS.find((s) => s.id === Math.min(step, 5))?.label ??
            "Booking"}
        </p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/25">
          <motion.div
            className="h-full rounded-full bg-white"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={
              reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 180, damping: 24 }
            }
          />
        </div>
      </div>

      <div className={cn("space-y-4 px-5 py-5", compact && "space-y-3 py-4")}>
        <SummaryRow
          icon={Stethoscope}
          label="Treatment"
          value={treatment?.name ?? "Select a treatment"}
        />
        <SummaryRow
          icon={UserRound}
          label="Doctor"
          value={doctorLabel}
          imageSrc={doctor?.imageSrc}
          imageAlt={doctor?.imageAlt}
        />
        <SummaryRow
          icon={CalendarDays}
          label="Date"
          value={
            appointmentDate ? formatDisplayDate(appointmentDate) : "Select a date"
          }
        />
        <SummaryRow
          icon={Clock3}
          label="Time"
          value={startTime ? formatDisplayTime(startTime) : "Select a time"}
        />

        <AnimatePresence mode="wait">
          <motion.p
            key={step}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            className="rounded-xl border border-amber-200/70 bg-amber-50/80 px-3 py-2 text-[0.72rem] leading-relaxed text-amber-900"
          >
            {DEMO_AVAILABILITY_DISCLAIMER}
          </motion.p>
        </AnimatePresence>

        <p className="text-[0.75rem] leading-relaxed text-slate-600">
          {NO_PAYMENT_MESSAGE}
        </p>

        <div className="rounded-xl border border-sky-100 bg-sky-50/70 px-3 py-3">
          <p className="text-[0.68rem] font-semibold tracking-[0.12em] text-primary uppercase">
            Need help?
          </p>
          <a
            href={brandConfig.contact.phoneHref}
            className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-navy hover:text-primary"
          >
            <Phone className="size-3.5" aria-hidden />
            {brandConfig.contact.phoneDisplay}
          </a>
          <p className="mt-1 text-[0.72rem] text-slate-500">
            {brandConfig.hours.display}
          </p>
        </div>
      </div>
    </aside>
  );
}

function SummaryRow({
  icon: Icon,
  label,
  value,
  imageSrc,
  imageAlt,
}: {
  icon: typeof CalendarDays;
  label: string;
  value: string;
  imageSrc?: string;
  imageAlt?: string;
}) {
  return (
    <div className="flex items-start gap-3">
      {imageSrc ? (
        <div className="relative size-10 overflow-hidden rounded-full border border-sky-100">
          <Image src={imageSrc} alt={imageAlt ?? value} fill className="object-cover" sizes="40px" />
        </div>
      ) : (
        <span className="flex size-10 items-center justify-center rounded-full bg-sky-50 text-primary">
          <Icon className="size-4" aria-hidden />
        </span>
      )}
      <div className="min-w-0">
        <p className="text-[0.65rem] font-semibold tracking-[0.12em] text-slate-500 uppercase">
          {label}
        </p>
        <p className="truncate text-sm font-semibold text-navy">{value}</p>
      </div>
    </div>
  );
}