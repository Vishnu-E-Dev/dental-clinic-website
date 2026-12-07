"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingStepper } from "@/features/booking/components/booking-stepper";
import { BookingSummary } from "@/features/booking/components/booking-summary";
import { DoctorStep } from "@/features/booking/components/steps/doctor-step";
import { PatientStep } from "@/features/booking/components/steps/patient-step";
import { ReviewStep } from "@/features/booking/components/steps/review-step";
import { ScheduleStep } from "@/features/booking/components/steps/schedule-step";
import { SuccessStep } from "@/features/booking/components/steps/success-step";
import { TreatmentStep } from "@/features/booking/components/steps/treatment-step";
import {
  getBookingTreatmentBySlug,
  getBookingTreatments,
} from "@/features/booking/data/booking-treatments";
import {
  useBookingDoctorsQuery,
  useBookingTreatmentsQuery,
  useSubmitBookingRequestMutation,
} from "@/features/booking/hooks/use-booking-queries";
import { BOOKING_SLOT_MINUTES } from "@/features/booking/constants";
import { addMinutes } from "@/features/booking/lib/date-utils";
import type { BookingPatientInput } from "@/features/booking/schema";
import { ANY_DOCTOR_SLUG } from "@/features/booking/types";
import { useAppointmentStore } from "@/stores/appointment.store";
import type { DoctorProfile } from "@/types/home";
import { cn } from "@/lib/utils";

type BookingFlowProps = {
  doctors: DoctorProfile[];
  initialDoctorSlug?: string;
  initialTreatmentSlug?: string;
};

export function BookingFlow({
  doctors,
  initialDoctorSlug,
  initialTreatmentSlug,
}: BookingFlowProps) {
  const reduceMotion = useReducedMotion();
  const [summaryOpen, setSummaryOpen] = useState(false);

  const step = useAppointmentStore((s) => s.step);
  const treatmentSlug = useAppointmentStore((s) => s.treatmentSlug);
  const doctorSlug = useAppointmentStore((s) => s.doctorSlug);
  const appointmentDate = useAppointmentStore((s) => s.appointmentDate);
  const startTime = useAppointmentStore((s) => s.startTime);
  const endTime = useAppointmentStore((s) => s.endTime);
  const slotId = useAppointmentStore((s) => s.slotId);
  const patientDraft = useAppointmentStore((s) => s.patientDraft);
  const success = useAppointmentStore((s) => s.success);
  const setTreatmentSlug = useAppointmentStore((s) => s.setTreatmentSlug);
  const setDoctorSlug = useAppointmentStore((s) => s.setDoctorSlug);
  const setAppointmentDate = useAppointmentStore((s) => s.setAppointmentDate);
  const setTimeSlot = useAppointmentStore((s) => s.setTimeSlot);
  const setPatientDraft = useAppointmentStore((s) => s.setPatientDraft);
  const setSuccess = useAppointmentStore((s) => s.setSuccess);
  const goNext = useAppointmentStore((s) => s.goNext);
  const goBack = useAppointmentStore((s) => s.goBack);
  const jumpToStep = useAppointmentStore((s) => s.jumpToStep);
  const hydrateFromQuery = useAppointmentStore((s) => s.hydrateFromQuery);
  const reset = useAppointmentStore((s) => s.reset);

  const stepTopRef = useRef<HTMLDivElement>(null);
  const skipInitialScroll = useRef(true);

  useEffect(() => {
    hydrateFromQuery({
      doctorSlug: initialDoctorSlug || undefined,
      treatmentSlug: initialTreatmentSlug || undefined,
    });
  }, [hydrateFromQuery, initialDoctorSlug, initialTreatmentSlug]);

  // Bring the next step's top section into view on continue / back / jump.
  useEffect(() => {
    if (skipInitialScroll.current) {
      skipInitialScroll.current = false;
      return;
    }
    const behavior: ScrollBehavior = reduceMotion ? "auto" : "smooth";
    const frame = window.requestAnimationFrame(() => {
      stepTopRef.current?.scrollIntoView({
        behavior,
        block: "start",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [step, reduceMotion]);

  const treatmentsQuery = useBookingTreatmentsQuery();
  const doctorsQuery = useBookingDoctorsQuery(doctors, treatmentSlug);
  const submitMutation = useSubmitBookingRequestMutation();

  const treatments = useMemo(() => {
    if (treatmentsQuery.data && treatmentsQuery.data.length > 0) {
      return treatmentsQuery.data;
    }
    return getBookingTreatments();
  }, [treatmentsQuery.data]);

  const treatment = useMemo(
    () =>
      treatmentSlug ? getBookingTreatmentBySlug(treatmentSlug) : undefined,
    [treatmentSlug],
  );

  const selectedDoctor = useMemo(() => {
    if (!doctorSlug || doctorSlug === ANY_DOCTOR_SLUG) return null;
    return doctors.find((d) => d.slug === doctorSlug) ?? null;
  }, [doctorSlug, doctors]);

  const canContinue = useMemo(() => {
    if (step === 1) return Boolean(treatmentSlug);
    if (step === 2) return Boolean(doctorSlug);
    if (step === 3) return Boolean(appointmentDate && startTime && endTime);
    if (step === 4) return true;
    return false;
  }, [step, treatmentSlug, doctorSlug, appointmentDate, startTime, endTime]);

  function handlePatientSubmit(values: BookingPatientInput) {
    setPatientDraft(values);
    goNext();
  }

  async function handleFinalSubmit() {
    if (!treatmentSlug || !appointmentDate || !startTime || !endTime) return;
    try {
      const result = await submitMutation.mutateAsync({
        treatmentSlug,
        doctorSlug: doctorSlug || null,
        appointmentDate,
        startTime,
        endTime,
        durationMinutes: BOOKING_SLOT_MINUTES,
        patientName: patientDraft.fullName,
        patientPhone: `${patientDraft.phoneCountryCode} ${patientDraft.phone}`,
        patientEmail: patientDraft.email,
        phoneCountryCode: patientDraft.phoneCountryCode,
        patientType: patientDraft.patientType,
        bookingFor: patientDraft.bookingFor,
        reasonForVisit: patientDraft.reason,
        patientNotes: patientDraft.message,
      });
      setSuccess(result);
      useAppointmentStore.setState({ step: 6 });
    } catch {
      // Error surface via mutation; keep user on review step.
    }
  }

  const isSuccess = step === 6 && Boolean(success);

  return (
    <div
      ref={stepTopRef}
      className={cn(
        "scroll-mt-24",
        isSuccess
          ? "mx-auto max-w-2xl"
          : "grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem]",
      )}
    >
      <div className="min-w-0 space-y-5">
        {step < 6 ? (
          <div className="rounded-[1.25rem] border border-sky-200/70 bg-white/80 px-4 py-3 shadow-[0_10px_28px_rgb(15_39_66/0.04)] backdrop-blur-md">
            <BookingStepper currentStep={step} onJump={jumpToStep} />
          </div>
        ) : null}

        <div className="rounded-[1.4rem] border border-sky-200/80 bg-white/95 p-4 shadow-[0_18px_44px_rgb(15_39_66/0.07)] backdrop-blur-sm sm:p-6 md:p-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={false}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, x: -12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {step === 1 ? (
                <TreatmentStep
                  treatments={treatments}
                  selectedSlug={treatmentSlug}
                  onSelect={setTreatmentSlug}
                  isLoading={
                    treatmentsQuery.isLoading && treatments.length === 0
                  }
                />
              ) : null}

              {step === 2 ? (
                <DoctorStep
                  doctors={(() => {
                    const filtered = doctorsQuery.data ?? [];
                    if (
                      doctorSlug &&
                      doctorSlug !== ANY_DOCTOR_SLUG &&
                      !filtered.some((d) => d.slug === doctorSlug)
                    ) {
                      const selected = doctors.find((d) => d.slug === doctorSlug);
                      return selected ? [selected, ...filtered] : filtered;
                    }
                    return filtered;
                  })()}
                  selectedSlug={doctorSlug}
                  onSelect={setDoctorSlug}
                  isLoading={doctorsQuery.isFetching}
                />
              ) : null}

              {step === 3 ? (
                <ScheduleStep
                  doctorSlug={doctorSlug || null}
                  durationMinutes={BOOKING_SLOT_MINUTES}
                  selectedDate={appointmentDate}
                  selectedSlotId={slotId}
                  onSelectDate={setAppointmentDate}
                  onSelectSlot={(slot) => {
                    if (!slot) {
                      setTimeSlot({
                        slotId: null,
                        startTime: null,
                        endTime: null,
                      });
                      return;
                    }
                    setTimeSlot({
                      slotId: slot.id,
                      startTime: slot.startTime,
                      endTime: addMinutes(slot.startTime, BOOKING_SLOT_MINUTES),
                    });
                  }}
                />
              ) : null}

              {step === 4 ? (
                <PatientStep
                  defaultValues={patientDraft}
                  onSubmit={handlePatientSubmit}
                />
              ) : null}

              {step === 5 &&
              appointmentDate &&
              startTime &&
              endTime ? (
                <ReviewStep
                  treatment={treatment}
                  doctor={selectedDoctor}
                  doctorSlug={doctorSlug}
                  appointmentDate={appointmentDate}
                  startTime={startTime}
                  endTime={endTime}
                  patient={patientDraft}
                  onEdit={jumpToStep}
                  onSubmit={handleFinalSubmit}
                  isSubmitting={submitMutation.isPending}
                  submitError={
                    submitMutation.error instanceof Error
                      ? submitMutation.error.message
                      : submitMutation.isError
                        ? "Unable to submit appointment request."
                        : null
                  }
                />
              ) : null}

              {step === 6 && success ? (
                <SuccessStep
                  success={success}
                  treatmentName={
                    getBookingTreatmentBySlug(success.treatmentSlug)?.name ??
                    "Consultation"
                  }
                  doctorName={
                    doctors.find((d) => d.slug === success.doctorSlug)?.name ??
                    "Clinician"
                  }
                  onBookAnother={() => reset()}
                />
              ) : null}
            </motion.div>
          </AnimatePresence>

          {step < 5 ? (
            <div className="mt-8 hidden flex-col-reverse gap-3 border-t border-sky-100 pt-5 sm:flex-row sm:items-center sm:justify-between lg:flex">
              <Button
                type="button"
                variant="outline"
                className="rounded-full"
                onClick={goBack}
                disabled={step === 1}
              >
                <ChevronLeft className="size-4" aria-hidden />
                Back
              </Button>
              {step === 4 ? (
                <Button
                  type="submit"
                  form="booking-patient-form"
                  className="rounded-full"
                >
                  Continue to review
                  <ChevronRight className="size-4" aria-hidden />
                </Button>
              ) : (
                <Button
                  type="button"
                  className="rounded-full"
                  disabled={!canContinue}
                  onClick={goNext}
                >
                  Continue
                  <ChevronRight className="size-4" aria-hidden />
                </Button>
              )}
            </div>
          ) : null}
        </div>
      </div>

      {step < 6 ? (
        <>
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <BookingSummary
                step={step}
                treatment={treatment}
                doctor={selectedDoctor}
                doctorSlug={doctorSlug}
                appointmentDate={appointmentDate}
                startTime={startTime}
              />
            </div>
          </div>

          <div className="fixed inset-x-0 bottom-0 z-40 border-t border-sky-200 bg-white/95 p-3 shadow-[0_-12px_30px_rgb(15_39_66/0.1)] backdrop-blur-md lg:hidden">
            <button
              type="button"
              className="mb-2 flex w-full items-center justify-between rounded-xl bg-sky-50 px-3 py-2 text-left text-sm font-semibold text-navy"
              onClick={() => setSummaryOpen((v) => !v)}
              aria-expanded={summaryOpen}
            >
              Booking summary
              <span className="text-xs font-medium text-primary">
                {summaryOpen ? "Hide" : "Show"}
              </span>
            </button>
            <div className={cn(!summaryOpen && "hidden")}>
              <BookingSummary
                compact
                step={step}
                treatment={treatment}
                doctor={selectedDoctor}
                doctorSlug={doctorSlug}
                appointmentDate={appointmentDate}
                startTime={startTime}
              />
            </div>
            {step < 5 ? (
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-full"
                  onClick={goBack}
                  disabled={step === 1}
                >
                  Back
                </Button>
                <Button
                  type={step === 4 ? "submit" : "button"}
                  form={step === 4 ? "booking-patient-form" : undefined}
                  className="flex-1 rounded-full"
                  disabled={step !== 4 && !canContinue}
                  onClick={step === 4 ? undefined : goNext}
                >
                  {step === 4 ? "Continue to review" : "Continue"}
                </Button>
              </div>
            ) : null}
          </div>
          <div className="h-28 lg:hidden" aria-hidden />
        </>
      ) : null}
    </div>
  );
}