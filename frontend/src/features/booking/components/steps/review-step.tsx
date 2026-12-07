"use client";

import Image from "next/image";
import { Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { brandConfig } from "@/config/brand";
import { NO_PAYMENT_MESSAGE } from "@/features/booking/constants";
import {
  formatDisplayDate,
  formatDisplayTime,
} from "@/features/booking/lib/date-utils";
import type { BookingPatientInput } from "@/features/booking/schema";
import type { BookingTreatmentOption } from "@/features/booking/types";
import { ANY_DOCTOR_SLUG, type BookingStepId } from "@/features/booking/types";
import { getDoctorCardImageUrl } from "@/lib/public-doctors/image-url";
import type { DoctorProfile } from "@/types/home";

type ReviewStepProps = {
  treatment?: BookingTreatmentOption;
  doctor?: DoctorProfile | null;
  doctorSlug: string;
  appointmentDate: string;
  startTime: string;
  endTime: string;
  patient: BookingPatientInput;
  onEdit: (step: BookingStepId) => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
  submitError?: string | null;
};

export function ReviewStep({
  treatment,
  doctor,
  doctorSlug,
  appointmentDate,
  startTime,
  endTime,
  patient,
  onEdit,
  onSubmit,
  isSubmitting,
  submitError,
}: ReviewStepProps) {
  const doctorName =
    doctorSlug === ANY_DOCTOR_SLUG
      ? "Any available doctor"
      : doctor?.name ?? "Selected clinician";
  const imageSrc = doctor ? getDoctorCardImageUrl(doctor) : undefined;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight text-navy">
          Review your request
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 md:text-base">
          Confirm the details below, then submit your appointment request.
        </p>
      </div>

      <section className="rounded-[1.25rem] border border-sky-200/80 bg-white p-5 shadow-[0_12px_30px_rgb(15_39_66/0.05)]">
        <Header title="Care details" onEdit={() => onEdit(1)} />
        <dl className="mt-3 grid gap-3 sm:grid-cols-2">
          <Item label="Treatment" value={treatment?.name ?? "—"} />
          <Item
            label="Estimated duration"
            value="15–30 minutes"
          />
        </dl>
      </section>

      <section className="rounded-[1.25rem] border border-sky-200/80 bg-white p-5 shadow-[0_12px_30px_rgb(15_39_66/0.05)]">
        <Header title="Clinician" onEdit={() => onEdit(2)} />
        <div className="mt-3 flex items-center gap-3">
          {imageSrc ? (
            <div className="relative size-14 overflow-hidden rounded-2xl">
              <Image
                src={imageSrc}
                alt={doctor?.imageAlt ?? doctorName}
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>
          ) : null}
          <div>
            <p className="font-heading text-lg font-bold text-navy">{doctorName}</p>
            {doctor ? (
              <p className="text-sm text-slate-600">{doctor.specialty}</p>
            ) : null}
          </div>
        </div>
      </section>

      <section className="rounded-[1.25rem] border border-sky-200/80 bg-white p-5 shadow-[0_12px_30px_rgb(15_39_66/0.05)]">
        <Header title="Schedule" onEdit={() => onEdit(3)} />
        <dl className="mt-3 grid gap-3 sm:grid-cols-2">
          <Item label="Date" value={formatDisplayDate(appointmentDate)} />
          <Item
            label="Time"
            value={`${formatDisplayTime(startTime)} – ${formatDisplayTime(endTime)}`}
          />
        </dl>
      </section>

      <section className="rounded-[1.25rem] border border-sky-200/80 bg-white p-5 shadow-[0_12px_30px_rgb(15_39_66/0.05)]">
        <Header title="Patient" onEdit={() => onEdit(4)} />
        <dl className="mt-3 grid gap-3 sm:grid-cols-2">
          <Item label="Name" value={patient.fullName} />
          <Item
            label="Phone"
            value={`${patient.phoneCountryCode} ${patient.phone}`}
          />
          <Item label="Email" value={patient.email} />
          <Item
            label="Type"
            value={
              patient.patientType === "new" ? "New patient" : "Existing patient"
            }
          />
          <Item
            label="Booking for"
            value={patient.bookingFor === "self" ? "Self" : "Someone else"}
          />
          {patient.reason ? <Item label="Reason" value={patient.reason} /> : null}
          {patient.message ? (
            <Item label="Notes" value={patient.message} />
          ) : null}
        </dl>
      </section>

      <section className="rounded-[1.25rem] border border-sky-100 bg-sky-50/70 p-5">
        <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-primary uppercase">
          Clinic
        </p>
        <p className="mt-1 font-heading text-lg font-bold text-navy">
          {brandConfig.name}
        </p>
        <p className="mt-1 text-sm text-slate-600">
          {brandConfig.contact.addressLine1}, {brandConfig.contact.addressLine2}
        </p>
        <p className="mt-1 text-sm text-slate-600">
          {brandConfig.contact.phoneDisplay} · {brandConfig.contact.emailDisplay}
        </p>
      </section>

      <div className="rounded-2xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 text-sm leading-relaxed text-amber-950">
        {NO_PAYMENT_MESSAGE}
      </div>

      <div className="rounded-2xl border border-sky-200 bg-white px-4 py-3 text-sm text-slate-600">
        <p>
          Submitting sends a live appointment request to the clinic. Our team
          will review availability and contact you to confirm.
        </p>
      </div>

      {submitError ? (
        <div
          role="alert"
          className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
        >
          {submitError}
        </div>
      ) : null}

      <Button
        type="button"
        size="lg"
        className="w-full rounded-full shadow-[0_14px_30px_rgb(11_79_138/0.22)]"
        onClick={onSubmit}
        disabled={isSubmitting}
      >
        {isSubmitting ? "Submitting request…" : "Request appointment"}
      </Button>
    </div>
  );
}

function Header({ title, onEdit }: { title: string; onEdit: () => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h3 className="font-heading text-base font-bold text-navy">{title}</h3>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="rounded-full text-primary"
        onClick={onEdit}
      >
        <Pencil className="size-3.5" aria-hidden />
        Edit
      </Button>
    </div>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[0.65rem] font-semibold tracking-[0.12em] text-slate-500 uppercase">
        {label}
      </dt>
      <dd className="mt-0.5 text-sm font-medium text-navy">{value}</dd>
    </div>
  );
}