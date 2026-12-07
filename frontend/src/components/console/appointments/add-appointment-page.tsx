"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, Save } from "lucide-react";
import {
  APPOINTMENT_FORM_STEPS,
  AppointmentFormFields,
} from "@/components/console/appointments/appointment-form-fields";
import { ConsoleFormPageLayout } from "@/components/console/console-form-page-layout";
import { ConsoleFormSidebarHero } from "@/components/console/console-form-step-sidebar";
import { ConsolePageToolbar } from "@/components/console/console-page-toolbar";
import {
  ConsoleDiscardDialog,
  consoleFormToolbarCancelClass,
  consoleFormToolbarSaveClass,
} from "@/components/console/console-form-primitives";
import { adminToast } from "@/components/providers/admin-toaster";
import { Button } from "@/components/ui/button";
import { BOOKING_SLOT_MINUTES } from "@/features/booking/constants";
import { getBookingTreatments } from "@/features/booking/data/booking-treatments";
import {
  useDayAvailabilityQuery,
  useMonthAvailabilityQuery,
} from "@/features/booking/hooks/use-booking-queries";
import {
  addMinutes,
  parseClinicDate,
} from "@/features/booking/lib/date-utils";
import { ANY_DOCTOR_SLUG, type DayAvailability } from "@/features/booking/types";
import { consoleRoutes } from "@/config/console-routes";
import { useAppointmentsStore } from "@/hooks/use-appointments-queries";
import { useDoctorsListQuery } from "@/hooks/use-doctors-queries";
import { usePatientsStore } from "@/hooks/use-patients-queries";
import { useUnsavedFormGuard } from "@/hooks/use-unsaved-form-guard";
import {
  adminAppointmentSchema,
  type AdminAppointmentFormValues,
} from "@/lib/appointment-admin-schema";
import type { ConsoleAppointmentInput } from "@/types/console-appointment";
import { cn } from "@/lib/utils";

const FORM_ID = "appointment-admin-form";

export function AddAppointmentPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { create } = useAppointmentsStore();
  const { patients } = usePatientsStore();
  const { data: doctors = [] } = useDoctorsListQuery();
  const treatments = useMemo(() => getBookingTreatments(), []);

  const seedPatientId = searchParams.get("patientId") ?? searchParams.get("bookPatient") ?? "";
  const seedDate = searchParams.get("date") ?? "";
  const seedStartTime = searchParams.get("startTime") ?? "";

  const form = useForm<AdminAppointmentFormValues>({
    resolver: zodResolver(adminAppointmentSchema),
    shouldUnregister: false,
    defaultValues: {
      patientMode: seedPatientId ? "existing" : "existing",
      patientId: seedPatientId,
      patientType: "new",
      bookingFor: "self",
      treatmentSlug: treatments[0]?.slug ?? "",
      doctorId: ANY_DOCTOR_SLUG,
      appointmentDate: seedDate,
      startTime: seedStartTime,
      endTime: "",
      durationMinutes: BOOKING_SLOT_MINUTES,
      status: "pending",
      bookingSource: "admin",
      reasonForVisit: "",
      patientNotes: "",
      internalNotes: "",
      rescheduleReason: "",
      newPatient: {
        fullName: "",
        phoneCountryCode: "+91",
        phone: "",
        email: "",
        patientType: "new",
        administrativeNotes: "",
      },
    },
  });

  const [monthYear, setMonthYear] = useState(() => {
    if (seedDate) {
      const d = parseClinicDate(seedDate);
      return { year: d.getFullYear(), monthIndex: d.getMonth() };
    }
    const d = new Date();
    return { year: d.getFullYear(), monthIndex: d.getMonth() };
  });

  const [scheduleDate, setScheduleDate] = useState(seedDate);

  useEffect(() => {
    if (!seedPatientId && !seedDate && !seedStartTime) return;
    form.setValue("patientId", seedPatientId);
    form.setValue("appointmentDate", seedDate);
    form.setValue("startTime", seedStartTime);
    setScheduleDate(seedDate);
    if (seedDate) {
      const d = parseClinicDate(seedDate);
      setMonthYear({ year: d.getFullYear(), monthIndex: d.getMonth() });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seedPatientId, seedDate, seedStartTime]);

  const isDirty = form.formState.isDirty;
  const { discardOpen, setDiscardOpen, requestNavigate, confirmDiscard } =
    useUnsavedFormGuard(isDirty);

  const listHref = consoleRoutes.appointments;

  const doctorId = form.watch("doctorId");
  const appointmentDate = scheduleDate || form.watch("appointmentDate");

  const doctorSlugForAvailability = useMemo(() => {
    if (doctorId === ANY_DOCTOR_SLUG) return null;
    return doctors.find((d) => d.id === doctorId)?.slug ?? null;
  }, [doctorId, doctors]);

  const monthQuery = useMonthAvailabilityQuery({
    year: monthYear.year,
    monthIndex: monthYear.monthIndex,
    doctorSlug: doctorSlugForAvailability,
    durationMinutes: BOOKING_SLOT_MINUTES,
    enabled: true,
  });

  const dayQuery = useDayAvailabilityQuery({
    date: appointmentDate || null,
    doctorSlug: doctorSlugForAvailability,
    durationMinutes: BOOKING_SLOT_MINUTES,
  });

  const startTime = form.watch("startTime");
  const endTime = form.watch("endTime");

  useEffect(() => {
    if (!startTime || endTime) return;
    const match = dayQuery.data?.slots.find((s) => s.startTime === startTime);
    if (match) {
      form.setValue("endTime", match.endTime, { shouldDirty: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dayQuery.data, startTime, endTime]);

  const monthMap = useMemo(
    () => monthQuery.data ?? ({} as Record<string, DayAvailability>),
    [monthQuery.data],
  );

  async function onSubmit(values: AdminAppointmentFormValues) {
    const doctor =
      values.doctorId === ANY_DOCTOR_SLUG
        ? { id: null, slug: null }
        : {
            id: values.doctorId,
            slug: doctors.find((d) => d.id === values.doctorId)?.slug ?? null,
          };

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
      endTime: addMinutes(values.startTime, BOOKING_SLOT_MINUTES),
      durationMinutes: BOOKING_SLOT_MINUTES,
      status: values.status,
      bookingSource: values.bookingSource,
      reasonForVisit: values.reasonForVisit,
      patientNotes: values.patientNotes,
      internalNotes: values.internalNotes,
    };

    try {
      const created = await create.mutateAsync(payload);
      adminToast.success("Appointment saved");
      form.reset(values);
      router.push(`${consoleRoutes.appointments}?highlight=${created.id}`);
    } catch (e) {
      adminToast.error(e instanceof Error ? e.message : "Save failed");
    }
  }

  return (
    <>
      <form
        id={FORM_ID}
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full space-y-3 pb-6"
      >
        <ConsolePageToolbar>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => requestNavigate(listHref)}
            className={consoleFormToolbarCancelClass}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form={FORM_ID}
            size="sm"
            disabled={create.isPending}
            className={cn(consoleFormToolbarSaveClass, "gap-1.5")}
          >
            <Save className="size-4" />
            {create.isPending ? "Saving…" : "Save Appointment"}
          </Button>
        </ConsolePageToolbar>

        <ConsoleFormPageLayout
          steps={[...APPOINTMENT_FORM_STEPS]}
          sidebarHeader={
            <ConsoleFormSidebarHero>
              <span className="relative flex size-[7.25rem] items-center justify-center rounded-full border-[1.5px] border-dashed border-[#9ec0ef] bg-white/55 text-[#3b82f6] shadow-[inset_0_1px_0_rgb(255_255_255/0.7)]">
                <CalendarDays className="size-9 stroke-[1.5]" />
              </span>
              <span className="mt-4 text-[0.98rem] font-semibold tracking-tight text-[#0f2742]">
                Schedule visit
              </span>
              <span className="mt-1 text-[0.78rem] text-[#64748b]">
                Treatment, doctor, date & time slots
              </span>
              <span className="mt-3 inline-flex rounded-full bg-white/80 px-3 py-1 text-[0.68rem] font-medium tracking-wide text-[#64748b] shadow-sm ring-1 ring-[#dbe7f5]">
                Mirrors public booking flow · demo data
              </span>
            </ConsoleFormSidebarHero>
          }
        >
          <AppointmentFormFields
            form={form}
            patients={patients}
            doctors={doctors}
            treatments={treatments}
            formMode="create"
            monthYear={monthYear}
            onMonthChange={(year, monthIndex) => setMonthYear({ year, monthIndex })}
            monthMap={monthMap}
            monthLoading={monthQuery.isLoading}
            daySlots={dayQuery.data}
            dayLoading={dayQuery.isLoading}
            scheduleDate={appointmentDate}
            onScheduleDateChange={(date) => {
              setScheduleDate(date);
              form.setValue("appointmentDate", date, {
                shouldDirty: true,
                shouldTouch: true,
                shouldValidate: true,
              });
              form.setValue("startTime", "", { shouldDirty: true });
              form.setValue("endTime", "", { shouldDirty: true });
            }}
          />
        </ConsoleFormPageLayout>
      </form>

      <ConsoleDiscardDialog
        open={discardOpen}
        onOpenChange={setDiscardOpen}
        onConfirm={confirmDiscard}
        entityLabel="appointment"
      />
    </>
  );
}