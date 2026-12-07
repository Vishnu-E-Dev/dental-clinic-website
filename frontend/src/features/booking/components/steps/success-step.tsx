"use client";

import Link from "next/link";
import { CalendarDays, Check, Home, Phone } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { brandConfig } from "@/config/brand";
import { routes } from "@/config/routes";
import {
  formatDisplayDate,
  formatDisplayTime,
} from "@/features/booking/lib/date-utils";
import type { BookingSuccessPayload } from "@/features/booking/types";
import { ANY_DOCTOR_SLUG } from "@/features/booking/types";

type SuccessStepProps = {
  success: BookingSuccessPayload;
  treatmentName: string;
  doctorName: string;
  onBookAnother: () => void;
};

export function SuccessStep({
  success,
  treatmentName,
  doctorName,
  onBookAnother,
}: SuccessStepProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="mx-auto max-w-xl text-center">
      <motion.div
        className="mx-auto flex size-20 items-center justify-center rounded-full bg-[linear-gradient(145deg,#0b4f8a,#0ea5e9)] text-white shadow-[0_18px_40px_rgb(11_79_138/0.28)]"
        initial={reduceMotion ? false : { scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 16 }}
      >
        <motion.span
          initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Check className="size-10" strokeWidth={2.5} aria-hidden />
        </motion.span>
      </motion.div>

      <h2 className="font-heading mt-6 text-3xl font-bold tracking-tight text-navy">
        Appointment request submitted
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">
        Your appointment request has been saved. Our clinic team will review
        availability and contact you to confirm the visit.
      </p>

      <div className="mt-6 rounded-[1.3rem] border border-sky-200/80 bg-white p-5 text-left shadow-[0_14px_34px_rgb(15_39_66/0.07)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-primary uppercase">
            Booking reference
          </p>
          <Badge className="rounded-full bg-sky-100 text-sky-900 hover:bg-sky-100">
            Pending confirmation
          </Badge>
        </div>
        <p className="font-heading mt-2 text-2xl font-bold tracking-tight text-navy">
          {success.reference || success.demoReference}
        </p>

        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          <Item label="Treatment" value={treatmentName} />
          <Item
            label="Doctor"
            value={
              success.doctorSlug === ANY_DOCTOR_SLUG ? "Any available doctor" : doctorName
            }
          />
          <Item label="Date" value={formatDisplayDate(success.appointmentDate)} />
          <Item
            label="Time"
            value={`${formatDisplayTime(success.startTime)} – ${formatDisplayTime(success.endTime)}`}
          />
        </dl>
      </div>

      <div className="mt-5 rounded-2xl border border-sky-100 bg-sky-50/80 px-4 py-4 text-left text-sm text-slate-700">
        <p className="font-semibold text-navy">Clinic contact</p>
        <p className="mt-1">{brandConfig.name}</p>
        <p>
          {brandConfig.contact.addressLine1}, {brandConfig.contact.addressLine2}
        </p>
        <a
          href={brandConfig.contact.phoneHref}
          className="mt-2 inline-flex items-center gap-2 font-medium text-primary"
        >
          <Phone className="size-3.5" aria-hidden />
          {brandConfig.contact.phoneDisplay}
        </a>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button
          className="rounded-full"
          render={<Link href={routes.home} />}
        >
          <Home className="size-4" aria-hidden />
          Back to home
        </Button>
        <Button
          variant="outline"
          className="rounded-full"
          type="button"
          onClick={onBookAnother}
        >
          <CalendarDays className="size-4" aria-hidden />
          Book another
        </Button>
      </div>
    </div>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[0.65rem] font-semibold tracking-[0.12em] text-slate-500 uppercase">
        {label}
      </dt>
      <dd className="mt-0.5 text-sm font-semibold text-navy">{value}</dd>
    </div>
  );
}