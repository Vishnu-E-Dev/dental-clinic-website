"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { AppointmentFormFields } from "@/components/console/appointments/appointment-form-fields";
import { ConsoleSlidePanel } from "@/components/console/console-slide-panel";
import { adminToast } from "@/components/providers/admin-toaster";
import { Button } from "@/components/ui/button";
import { getBookingTreatments } from "@/features/booking/data/booking-treatments";
import {
  useDayAvailabilityQuery,
  useMonthAvailabilityQuery,
} from "@/features/booking/hooks/use-booking-queries";
import { ANY_DOCTOR_SLUG, type DayAvailability } from "@/features/booking/types";
import { useAppointmentsStore } from "@/hooks/use-appointments-queries";
import { useDoctorsListQuery } from "@/hooks/use-doctors-queries";
import { usePatientsStore } from "@/hooks/use-patients-queries";
import {
  adminAppointmentSchema,
  type AdminAppointmentFormValues,
} from "@/lib/appointment-admin-schema";
import { useAppointmentsListUi } from "@/stores/appointmentsUI.store";
import type { ConsoleAppointment, ConsoleAppointmentInput } from "@/types/console-appointment";

function appointmentToForm(
  apt: ConsoleAppointment,
  mode: "edit" | "reschedule",
): AdminAppointmentFormValues {
  return {
    patientMode: "existing",
    patientId: apt.patientId,
    patientType: apt.patientType,
    bookingFor: apt.bookingFor,
    treatmentSlug: apt.treatmentSlug,
    doctorId: apt.doctorId ?? ANY_DOCTOR_SLUG,
    appointmentDate: apt.appointmentDate,
    startTime: apt.startTime,
    endTime: apt.endTime,
    durationMinutes: 15,
    status: mode === "reschedule" ? "rescheduled" : apt.status,
    bookingSource: apt.bookingSource,
    reasonForVisit: apt.reasonForVisit,
    patientNotes: apt.patientNotes,
    internalNotes: apt.internalNotes,
    rescheduleReason: apt.rescheduleReason ?? "",
  };
}

/** Edit and reschedule only — new appointments use `/admin/appointments/add`. */
export function AppointmentFormDialog() {
  const { formOpen, formMode, editingId, closeForm } = useAppointmentsListUi();
  const { appointments, update } = useAppointmentsStore();
  const { patients } = usePatientsStore();
  const { data: doctors = [] } = useDoctorsListQuery();

  const isDrawerMode = formOpen && formMode !== "create";
  const editing = useMemo(
    () => appointments.find((a) => a.id === editingId) ?? null,
    [appointments, editingId],
  );

  const treatments = useMemo(() => getBookingTreatments(), []);

  const form = useForm<AdminAppointmentFormValues>({
    resolver: zodResolver(adminAppointmentSchema),
    defaultValues: {
      patientMode: "existing",
      patientId: "",
      patientType: "new",
      bookingFor: "self",
      treatmentSlug: "",
      doctorId: ANY_DOCTOR_SLUG,
      appointmentDate: "",
      startTime: "",
      endTime: "",
      durationMinutes: 15,
      status: "pending",
      bookingSource: "admin",
      reasonForVisit: "",
      patientNotes: "",
      internalNotes: "",
      rescheduleReason: "",
    },
  });

  const [monthYear, setMonthYear] = useState(() => {
    const d = new Date();
    return { year: d.getFullYear(), monthIndex: d.getMonth() };
  });

  useEffect(() => {
    if (!isDrawerMode || !editing) return;
    form.reset(appointmentToForm(editing, formMode === "reschedule" ? "reschedule" : "edit"));
    const parts = editing.appointmentDate.split("-").map(Number);
    const year = parts[0];
    const month = parts[1];
    if (year && month) {
      setMonthYear({ year, monthIndex: month - 1 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDrawerMode, editing, formMode]);

  const doctorId = form.watch("doctorId");
  const watchedAppointmentDate = form.watch("appointmentDate");
  const appointmentDate = watchedAppointmentDate;

  const doctorSlugForAvailability = useMemo(() => {
    if (doctorId === ANY_DOCTOR_SLUG) return null;
    return doctors.find((d) => d.id === doctorId)?.slug ?? null;
  }, [doctorId, doctors]);

  const monthQuery = useMonthAvailabilityQuery({
    year: monthYear.year,
    monthIndex: monthYear.monthIndex,
    doctorSlug: doctorSlugForAvailability,
    durationMinutes: 15,
    enabled: isDrawerMode,
  });

  const dayQuery = useDayAvailabilityQuery({
    date: appointmentDate || null,
    doctorSlug: doctorSlugForAvailability,
    durationMinutes: 15,
    excludeAppointmentId: editing?.id ?? null,
  });

  const monthMap = useMemo(
    () => monthQuery.data ?? ({} as Record<string, DayAvailability>),
    [monthQuery.data],
  );

  const title =
    formMode === "reschedule" ? "Reschedule appointment" : "Edit appointment";

  async function onSubmit(values: AdminAppointmentFormValues) {
    if (!editing) return;
    const doctor =
      values.doctorId === ANY_DOCTOR_SLUG
        ? { id: null, slug: null }
        : {
            id: values.doctorId,
            slug: doctors.find((d) => d.id === values.doctorId)?.slug ?? null,
          };

    const [sh, sm] = values.startTime.split(":").map(Number);
    const endTotal = (sh ?? 0) * 60 + (sm ?? 0) + 15;
    const endTime = `${String(Math.floor(endTotal / 60)).padStart(2, "0")}:${String(endTotal % 60).padStart(2, "0")}`;

    const payload: ConsoleAppointmentInput = {
      patientId:
        values.patientMode === "existing" ? values.patientId : undefined,
      newPatient:
        values.patientMode === "new" && values.newPatient
          ? {
              fullName: values.newPatient.fullName,
              phoneCountryCode: values.newPatient.phoneCountryCode,
              phone: values.newPatient.phone,
              email: values.newPatient.email,
              patientType: values.newPatient.patientType,
              administrativeNotes: values.newPatient.administrativeNotes,
            }
          : undefined,
      patientType: values.patientType,
      bookingFor: values.bookingFor,
      treatmentSlug: values.treatmentSlug,
      doctorId: doctor.id,
      doctorSlug: doctor.slug,
      appointmentDate: values.appointmentDate,
      startTime: values.startTime,
      endTime,
      durationMinutes: 15,
      status: values.status,
      bookingSource: values.bookingSource,
      reasonForVisit: values.reasonForVisit,
      patientNotes: values.patientNotes,
      internalNotes: values.internalNotes,
      rescheduleReason: values.rescheduleReason,
    };

    try {
      await update.mutateAsync({ id: editing.id, input: payload });
      adminToast.success("Appointment updated");
      closeForm();
    } catch (e) {
      adminToast.error(e instanceof Error ? e.message : "Save failed");
    }
  }

  const isSaving = update.isPending;

  if (!isDrawerMode) return null;

  return (
    <ConsoleSlidePanel
      open={isDrawerMode}
      onOpenChange={(open) => !open && closeForm()}
      title={title}
      description="Update booking details. Create new visits from the Add Appointment page."
      size="half"
    >
      <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
        <AppointmentFormFields
          form={form}
          patients={patients}
          doctors={doctors}
          treatments={treatments}
          formMode={formMode === "reschedule" ? "reschedule" : "edit"}
          monthYear={monthYear}
          onMonthChange={(year, monthIndex) => setMonthYear({ year, monthIndex })}
          monthMap={monthMap}
          monthLoading={monthQuery.isLoading}
          daySlots={dayQuery.data}
          dayLoading={dayQuery.isLoading}
          scheduleDate={appointmentDate}
          onScheduleDateChange={(date) => {
            form.setValue("appointmentDate", date, { shouldDirty: true, shouldTouch: true });
            form.setValue("startTime", "", { shouldDirty: true });
            form.setValue("endTime", "", { shouldDirty: true });
          }}
        />
        <div className="flex flex-wrap gap-2 border-t border-sky-100 pt-5">
          <Button type="submit" className="rounded-full px-6 gap-1.5" disabled={isSaving}>
            <Save className="size-4" />
            {isSaving ? "Saving…" : "Save changes"}
          </Button>
          <Button type="button" variant="outline" className="rounded-full" onClick={closeForm}>
            Cancel
          </Button>
        </div>
      </form>
    </ConsoleSlidePanel>
  );
}