"use client";

import { useEffect, useState } from "react";
import type { UseFormReturn } from "react-hook-form";
import { ChevronDown } from "lucide-react";
import { AppointmentCalendar } from "@/features/booking/components/appointment-calendar";
import { TimeSlotGrid } from "@/features/booking/components/time-slot-grid";
import {
  BOOKING_SLOT_MINUTES,
  PHONE_COUNTRY_CODES,
} from "@/features/booking/constants";
import { addMinutes } from "@/features/booking/lib/date-utils";
import type { BookingTreatmentOption, DayAvailability } from "@/features/booking/types";
import { ANY_DOCTOR_SLUG } from "@/features/booking/types";
import {
  ConsoleFormCard,
  ConsoleFormField,
  consoleSelectClass,
} from "@/components/console/console-form-primitives";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Textarea } from "@/components/ui/textarea";
import type { AdminAppointmentFormValues } from "@/lib/appointment-admin-schema";
import type { ConsoleDoctor } from "@/types/console-doctor";
import type { ConsolePatient } from "@/types/console-patient";

export const APPOINTMENT_FORM_STEPS = [
  { id: "appointment-form-patient", label: "Patient Selection" },
  { id: "appointment-form-clinical", label: "Doctor & Treatment" },
  { id: "appointment-form-schedule", label: "Schedule" },
  { id: "appointment-form-status", label: "Status & Metadata" },
  { id: "appointment-form-notes", label: "Notes" },
] as const;

type AppointmentFormFieldsProps = {
  form: UseFormReturn<AdminAppointmentFormValues>;
  patients: ConsolePatient[];
  doctors: ConsoleDoctor[];
  treatments: BookingTreatmentOption[];
  formMode: "create" | "edit" | "reschedule";
  monthYear: { year: number; monthIndex: number };
  onMonthChange: (year: number, monthIndex: number) => void;
  monthMap: Record<string, DayAvailability>;
  monthLoading: boolean;
  daySlots: { slots: import("@/features/booking/types").BookingTimeSlot[] } | undefined;
  dayLoading: boolean;
  scheduleDate?: string | null;
  onScheduleDateChange?: (date: string) => void;
};

export function AppointmentFormFields({
  form,
  patients,
  doctors,
  treatments,
  formMode,
  monthYear,
  onMonthChange,
  monthMap,
  monthLoading,
  daySlots,
  dayLoading,
  scheduleDate,
  onScheduleDateChange,
}: AppointmentFormFieldsProps) {
  const [patientMode, setPatientMode] = useState<"existing" | "new">(
    () => form.getValues("patientMode") ?? "existing",
  );
  const [patientId, setPatientId] = useState(
    () => form.getValues("patientId") ?? "",
  );
  const [patientType, setPatientType] = useState(
    () => form.getValues("patientType") ?? "new",
  );
  const treatmentSlug = form.watch("treatmentSlug");
  const doctorId = form.watch("doctorId");
  const durationMinutes = BOOKING_SLOT_MINUTES;
  const watchedDate = form.watch("appointmentDate");
  const appointmentDate = scheduleDate || watchedDate;
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);

  function choosePatientMode(mode: "existing" | "new") {
    setPatientMode(mode);
    const nextType = mode === "existing" ? "existing" : "new";
    setPatientType(nextType);
    form.setValue("patientMode", mode, { shouldDirty: true, shouldTouch: true });
    form.setValue("patientType", nextType, { shouldDirty: true, shouldTouch: true });
  }

  useEffect(() => {
    setSelectedSlotId(null);
  }, [appointmentDate]);

  useEffect(() => {
    const start = form.getValues("startTime");
    const end = form.getValues("endTime");
    if (!daySlots) return;
    if (!start) {
      setSelectedSlotId(null);
      return;
    }
    const match = daySlots.slots.find(
      (s) => s.startTime === start && (!end || s.endTime === end),
    );
    if (match?.status === "available") {
      setSelectedSlotId(match.id);
      return;
    }
    // Slot no longer offered (past) or taken by someone else.
    if (!match || match.status === "booked") {
      clearTimeSlot();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [daySlots]);

  function selectTimeSlot(
    slot: import("@/features/booking/types").BookingTimeSlot | null,
  ) {
    if (!slot) {
      clearTimeSlot();
      return;
    }
    if (slot.status !== "available" && slot.status !== "selected") {
      return;
    }
    const end = addMinutes(slot.startTime, durationMinutes);
    setSelectedSlotId(slot.id);
    form.setValue("startTime", slot.startTime, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
    form.setValue("endTime", end, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  }

  function clearTimeSlot() {
    setSelectedSlotId(null);
    form.setValue("startTime", "", { shouldDirty: true });
    form.setValue("endTime", "", { shouldDirty: true });
  }

  return (
    <div className="space-y-5">
      <ConsoleFormCard
        id="appointment-form-patient"
        step={1}
        title="Patient selection"
        description="Choose an existing registry patient or enter details for a new patient."
      >
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className={cn(
                "h-9 rounded-xl border px-4 text-sm font-semibold transition-colors",
                patientMode === "existing"
                  ? "border-transparent bg-[#0b4f8a] text-white"
                  : "border-sky-200 bg-white text-slate-700 hover:bg-sky-50",
              )}
              onClick={() => choosePatientMode("existing")}
            >
              Existing patient
            </button>
            <button
              type="button"
              className={cn(
                "h-9 rounded-xl border px-4 text-sm font-semibold transition-colors",
                patientMode === "new"
                  ? "border-transparent bg-[#0b4f8a] text-white"
                  : "border-sky-200 bg-white text-slate-700 hover:bg-sky-50",
              )}
              onClick={() => choosePatientMode("new")}
            >
              New patient
            </button>
          </div>
          {patientMode === "existing" ? (
            <ConsoleFormField
              label="Patient"
              required
              error={form.formState.errors.patientId?.message}
            >
              <select
                className={consoleSelectClass}
                value={patientId}
                onChange={(e) => {
                  const id = e.target.value;
                  setPatientId(id);
                  form.setValue("patientId", id, {
                    shouldDirty: true,
                    shouldTouch: true,
                  });
                }}
              >
                <option value="">Search & select…</option>
                {patients
                  .filter((p) => !p.archived)
                  .map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.fullName} · {p.phone} · {p.patientId}
                    </option>
                  ))}
              </select>
            </ConsoleFormField>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              <ConsoleFormField
                label="Full name"
                required
                className="md:col-span-2"
                error={form.formState.errors.newPatient?.fullName?.message}
              >
                <Input
                  className="h-11"
                  {...form.register("newPatient.fullName")}
                  aria-invalid={Boolean(
                    form.formState.errors.newPatient?.fullName,
                  )}
                />
              </ConsoleFormField>
              <ConsoleFormField
                label="Mobile number"
                required
                error={form.formState.errors.newPatient?.phone?.message}
              >
                <div className="flex gap-2">
                  <select
                    className={cn(
                      consoleSelectClass,
                      "h-11 w-[5.25rem] shrink-0 px-2",
                    )}
                    {...form.register("newPatient.phoneCountryCode")}
                    aria-label="Country code"
                  >
                    {PHONE_COUNTRY_CODES.map((item) => (
                      <option key={item.code} value={item.code}>
                        {item.code}
                      </option>
                    ))}
                  </select>
                  <Input
                    className="h-11 min-w-0 flex-1"
                    inputMode="tel"
                    placeholder="9876543210"
                    {...form.register("newPatient.phone")}
                    aria-invalid={Boolean(
                      form.formState.errors.newPatient?.phone,
                    )}
                  />
                </div>
              </ConsoleFormField>
              <ConsoleFormField
                label="Email address"
                required
                error={form.formState.errors.newPatient?.email?.message}
              >
                <Input
                  className="h-11"
                  type="email"
                  placeholder="name@email.com"
                  {...form.register("newPatient.email")}
                  aria-invalid={Boolean(
                    form.formState.errors.newPatient?.email,
                  )}
                />
              </ConsoleFormField>
            </div>
          )}
          <div className="grid gap-4 md:grid-cols-2">
            <ConsoleFormField label="Patient type">
              <select
                className={consoleSelectClass}
                value={patientType}
                onChange={(e) => {
                  const value = e.target.value as "new" | "existing";
                  setPatientType(value);
                  form.setValue("patientType", value, {
                    shouldDirty: true,
                    shouldTouch: true,
                  });
                }}
              >
                <option value="new">New patient</option>
                <option value="existing">Existing patient</option>
              </select>
            </ConsoleFormField>
            <ConsoleFormField label="Booking for">
              <select className={consoleSelectClass} {...form.register("bookingFor")}>
                <option value="self">Self</option>
                <option value="someone_else">Someone else</option>
              </select>
            </ConsoleFormField>
          </div>
        </div>
      </ConsoleFormCard>

      <ConsoleFormCard
        id="appointment-form-clinical"
        step={2}
        title="Doctor & treatment"
        description="Match the public booking sequence — treatment first, then clinician."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <ConsoleFormField
            label="Treatment"
            required
            error={form.formState.errors.treatmentSlug?.message}
          >
            <div className="relative">
              <select
                className={consoleSelectClass}
                value={treatmentSlug}
                onChange={(e) => {
                  const slug = e.target.value;
                  form.setValue("treatmentSlug", slug, {
                    shouldDirty: true,
                    shouldValidate: true,
                  });
                  const t = treatments.find((x) => x.slug === slug);
                  form.setValue("durationMinutes", BOOKING_SLOT_MINUTES, {
                    shouldDirty: true,
                  });
                }}
              >
                {treatments.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-400" />
            </div>
          </ConsoleFormField>
          <ConsoleFormField
            label="Doctor"
            required
            error={form.formState.errors.doctorId?.message}
          >
            <DoctorSelect
              value={doctorId}
              onChange={(e) =>
                form.setValue("doctorId", e.target.value, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
              doctors={doctors}
            />
          </ConsoleFormField>
        </div>
      </ConsoleFormCard>

      <ConsoleFormCard
        id="appointment-form-schedule"
        step={3}
        title="Schedule"
        description="Pick a date and an available time slot."
      >
        <div className="space-y-4">
          <ConsoleFormField
            label="Appointment date"
            required
            error={
              form.formState.errors.appointmentDate?.message ||
              form.formState.errors.startTime?.message ||
              form.formState.errors.endTime?.message
            }
          >
            <input
              type="date"
              className={consoleSelectClass}
              value={appointmentDate || ""}
              onChange={(e) => {
                const date = e.target.value;
                if (!date) return;
                const parsed = date.split("-").map(Number);
                const year = parsed[0];
                const month = parsed[1];
                if (year && month) onMonthChange(year, month - 1);
                if (onScheduleDateChange) {
                  clearTimeSlot();
                  onScheduleDateChange(date);
                  return;
                }
                clearTimeSlot();
                form.setValue("appointmentDate", date, {
                  shouldDirty: true,
                  shouldTouch: true,
                  shouldValidate: true,
                });
              }}
            />
          </ConsoleFormField>
          <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <AppointmentCalendar
              year={monthYear.year}
              monthIndex={monthYear.monthIndex}
              selectedDate={appointmentDate || null}
              monthMap={monthMap}
              isLoading={monthLoading}
              onMonthChange={onMonthChange}
              onSelectDate={(date) => {
                clearTimeSlot();
                if (onScheduleDateChange) {
                  onScheduleDateChange(date);
                  return;
                }
                form.setValue("appointmentDate", date, {
                  shouldDirty: true,
                  shouldTouch: true,
                });
              }}
            />

            <div className="rounded-[1.25rem] border border-sky-200/80 bg-white p-4 shadow-[0_12px_30px_rgb(15_39_66/0.05)] sm:p-5">
              <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-primary uppercase">
                Time slots
              </p>
              <p className="mt-1 text-sm text-slate-600">
                {appointmentDate
                  ? "Grouped by morning, afternoon, and evening. Each start is a 15 min booking slot."
                  : "Select a date on the calendar to view available slots."}
              </p>
              <div className="mt-4">
                {appointmentDate ? (
                  <TimeSlotGrid
                    slots={(daySlots?.slots ?? []).map((slot) => ({
                      ...slot,
                      endTime: addMinutes(slot.startTime, BOOKING_SLOT_MINUTES),
                    }))}
                    isLoading={dayLoading}
                    selectedSlotId={selectedSlotId}
                    onSelect={selectTimeSlot}
                    durationMinutes={BOOKING_SLOT_MINUTES}
                  />
                ) : (
                  <div className="rounded-2xl border border-dashed border-sky-200 bg-sky-50/40 px-4 py-12 text-center text-sm text-slate-600">
                    Select an available date on the calendar to load time slots.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </ConsoleFormCard>

      <ConsoleFormCard
        id="appointment-form-status"
        step={4}
        title="Status & booking metadata"
        description="How this appointment entered the console."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <ConsoleFormField label="Appointment status">
            <select className={consoleSelectClass} {...form.register("status")}>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="rescheduled">Rescheduled</option>
              <option value="cancelled">Cancelled</option>
              <option value="no_show">No show</option>
            </select>
          </ConsoleFormField>
          <ConsoleFormField label="Booking source">
            <select className={consoleSelectClass} {...form.register("bookingSource")}>
              <option value="admin">Admin</option>
              <option value="website">Website</option>
            </select>
          </ConsoleFormField>
        </div>
        {formMode === "reschedule" ? (
          <ConsoleFormField label="Reschedule reason" className="mt-4">
            <Textarea rows={2} {...form.register("rescheduleReason")} />
          </ConsoleFormField>
        ) : null}
      </ConsoleFormCard>

      <ConsoleFormCard
        id="appointment-form-notes"
        step={5}
        title="Notes"
        description="Visit context for staff and clinicians."
      >
        <div className="space-y-4">
          <ConsoleFormField label="Reason for visit">
            <Input className="h-11" {...form.register("reasonForVisit")} />
          </ConsoleFormField>
          <ConsoleFormField label="Patient notes">
            <Textarea rows={3} {...form.register("patientNotes")} />
          </ConsoleFormField>
          <ConsoleFormField label="Internal administrative notes">
            <Textarea rows={3} {...form.register("internalNotes")} />
          </ConsoleFormField>
        </div>
      </ConsoleFormCard>
    </div>
  );
}

function DoctorSelect({
  value,
  onChange,
  doctors,
}: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  doctors: ConsoleDoctor[];
}) {
  return (
    <div className="relative">
      <select className={consoleSelectClass} value={value} onChange={onChange}>
        <option value={ANY_DOCTOR_SLUG}>Any available doctor</option>
        {doctors.map((d) => (
          <option key={d.id} value={d.id}>
            {d.name}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-400" />
    </div>
  );
}