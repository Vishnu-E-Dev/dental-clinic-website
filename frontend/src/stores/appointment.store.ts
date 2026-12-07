"use client";

import { create } from "zustand";
import type {
  BookingPatientDraft,
  BookingStepId,
  BookingSuccessPayload,
} from "@/features/booking/types";
import { defaultPatientValues } from "@/features/booking/schema";

/**
 * Booking UI state only.
 * Patient draft may live briefly for review navigation — never localStorage.
 */
type AppointmentState = {
  step: BookingStepId;
  treatmentSlug: string;
  doctorSlug: string;
  appointmentDate: string | null;
  startTime: string | null;
  endTime: string | null;
  slotId: string | null;
  patientDraft: BookingPatientDraft;
  success: BookingSuccessPayload | null;
  setStep: (step: BookingStepId) => void;
  setTreatmentSlug: (slug: string) => void;
  setDoctorSlug: (slug: string) => void;
  setAppointmentDate: (date: string | null) => void;
  setTimeSlot: (input: {
    slotId: string | null;
    startTime: string | null;
    endTime: string | null;
  }) => void;
  setPatientDraft: (draft: Partial<BookingPatientDraft>) => void;
  setSuccess: (payload: BookingSuccessPayload | null) => void;
  goNext: () => void;
  goBack: () => void;
  jumpToStep: (step: BookingStepId) => void;
  hydrateFromQuery: (input: {
    doctorSlug?: string;
    treatmentSlug?: string;
  }) => void;
  resetSchedule: () => void;
  reset: () => void;
};

const initialPatient = { ...defaultPatientValues };

export const useAppointmentStore = create<AppointmentState>((set, get) => ({
  step: 1,
  treatmentSlug: "",
  doctorSlug: "",
  appointmentDate: null,
  startTime: null,
  endTime: null,
  slotId: null,
  patientDraft: initialPatient,
  success: null,

  setStep: (step) => set({ step }),

  setTreatmentSlug: (slug) =>
    set({
      treatmentSlug: slug,
      appointmentDate: null,
      startTime: null,
      endTime: null,
      slotId: null,
    }),

  setDoctorSlug: (slug) =>
    set({
      doctorSlug: slug,
      appointmentDate: null,
      startTime: null,
      endTime: null,
      slotId: null,
    }),

  setAppointmentDate: (date) =>
    set({
      appointmentDate: date,
      startTime: null,
      endTime: null,
      slotId: null,
    }),

  setTimeSlot: ({ slotId, startTime, endTime }) =>
    set({ slotId, startTime, endTime }),

  setPatientDraft: (draft) =>
    set((state) => ({
      patientDraft: { ...state.patientDraft, ...draft },
    })),

  setSuccess: (success) => set({ success }),

  goNext: () => {
    const state = get();
    const { step } = state;
    if (step >= 5) return;
    if (step === 1 && !state.treatmentSlug) return;
    if (step === 2 && !state.doctorSlug) return;
    if (
      step === 3 &&
      (!state.appointmentDate || !state.startTime || !state.endTime)
    ) {
      return;
    }
    set({ step: (step + 1) as BookingStepId });
  },

  goBack: () => {
    const { step } = get();
    if (step > 1 && step < 6) set({ step: (step - 1) as BookingStepId });
  },

  jumpToStep: (step) => {
    if (step < 1 || step > 5) return;
    const state = get();
    if (step >= 2 && !state.treatmentSlug) return;
    if (step >= 3 && !state.doctorSlug) return;
    if (
      step >= 4 &&
      (!state.appointmentDate || !state.startTime || !state.endTime)
    ) {
      return;
    }
    if (step >= 5) {
      const p = state.patientDraft;
      if (!p.fullName?.trim() || !p.phone?.trim() || !p.email?.trim()) {
        return;
      }
    }
    set({ step });
  },

  hydrateFromQuery: ({ doctorSlug, treatmentSlug }) =>
    set((state) => {
      const nextDoctor = doctorSlug ?? state.doctorSlug;
      const nextTreatment = treatmentSlug ?? state.treatmentSlug;
      let nextStep: BookingStepId = state.step;
      if (nextTreatment && nextDoctor) nextStep = 3;
      else if (nextTreatment) nextStep = 2;
      else nextStep = 1;
      return {
        doctorSlug: nextDoctor,
        treatmentSlug: nextTreatment,
        step: nextStep,
      };
    }),

  resetSchedule: () =>
    set({
      appointmentDate: null,
      startTime: null,
      endTime: null,
      slotId: null,
    }),

  reset: () =>
    set({
      step: 1,
      treatmentSlug: "",
      doctorSlug: "",
      appointmentDate: null,
      startTime: null,
      endTime: null,
      slotId: null,
      patientDraft: { ...defaultPatientValues },
      success: null,
    }),
}));

export function useAppointmentSelection() {
  const doctorSlug = useAppointmentStore((s) => s.doctorSlug);
  const treatmentSlug = useAppointmentStore((s) => s.treatmentSlug);
  const setDoctorSlug = useAppointmentStore((s) => s.setDoctorSlug);
  const setTreatmentSlug = useAppointmentStore((s) => s.setTreatmentSlug);
  const hydrateFromQuery = useAppointmentStore((s) => s.hydrateFromQuery);
  const reset = useAppointmentStore((s) => s.reset);
  return {
    doctorSlug,
    treatmentSlug,
    setDoctorSlug,
    setTreatmentSlug,
    hydrateFromQuery,
    reset,
  };
}