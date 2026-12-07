"use client";

import Link from "next/link";
import { format } from "date-fns";
import { CalendarClock, Mail, Pencil, RefreshCw, User } from "lucide-react";
import { DoctorAvatar } from "@/components/console/doctors/doctor-avatar";
import { AppointmentStatusBadge } from "@/components/console/appointments/appointment-status-badge";
import { ConsoleSlidePanel } from "@/components/console/console-slide-panel";
import { adminToast } from "@/components/providers/admin-toaster";
import { Button } from "@/components/ui/button";
import { consoleRoutes } from "@/config/console-routes";
import {
  useAppointmentDetailQuery,
  useAppointmentEmailsQuery,
  useResendAppointmentEmailMutation,
} from "@/hooks/use-appointments-queries";
import {
  formatAppointmentPhone,
  formatAppointmentTimeRange,
} from "@/lib/console-appointments";
import { cn } from "@/lib/utils";
import { useAppointmentsListUi } from "@/stores/appointmentsUI.store";

const EMAIL_TYPE_LABELS: Record<string, string> = {
  booking_received: "Booking received",
  appointment_confirmed: "Confirmed",
  appointment_rescheduled: "Rescheduled",
  appointment_cancelled: "Cancelled",
  appointment_reminder_24h: "24h reminder",
};

export function AppointmentDetailDrawer() {
  const { detailId, setDetailId, openEditForm, openRescheduleForm } =
    useAppointmentsListUi();
  const { data: appointment, isLoading } = useAppointmentDetailQuery(
    detailId ?? "",
    Boolean(detailId),
  );
  const emailsQuery = useAppointmentEmailsQuery(
    detailId ?? "",
    Boolean(detailId),
  );
  const resendEmail = useResendAppointmentEmailMutation(detailId ?? "");

  const open = Boolean(detailId);

  const doctorInitials =
    appointment?.doctorName
      .split(" ")
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() ?? "";

  return (
    <ConsoleSlidePanel
      open={open}
      onOpenChange={(o) => !o && setDetailId(null)}
      title={appointment?.referenceId ?? "Appointment details"}
      description="Appointment record aligned with website booking fields."
      size="lg"
    >
      {isLoading || !appointment ? (
        <div className="animate-pulse space-y-3">
          <div className="h-24 rounded-xl bg-slate-100" />
          <div className="h-4 w-2/3 rounded bg-slate-100" />
          <div className="h-4 w-1/2 rounded bg-slate-100" />
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <AppointmentStatusBadge status={appointment.status} />
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="rounded-full gap-1.5"
                onClick={() => {
                  setDetailId(null);
                  openEditForm(appointment.id);
                }}
              >
                <Pencil className="size-3.5" />
                Edit
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="rounded-full gap-1.5"
                onClick={() => {
                  setDetailId(null);
                  openRescheduleForm(appointment.id);
                }}
              >
                <CalendarClock className="size-3.5" />
                Reschedule
              </Button>
            </div>
          </div>

          <section className="rounded-xl border border-sky-100 bg-sky-50/40 p-4">
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Schedule
            </p>
            <p className="font-heading mt-2 text-lg font-bold text-navy">
              {format(new Date(appointment.appointmentDate), "EEEE, MMM d, yyyy")}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {formatAppointmentTimeRange(appointment.startTime, appointment.endTime)}{" "}
              · {appointment.durationMinutes} min
            </p>
            {appointment.previousSchedule ? (
              <p className="mt-2 text-xs text-violet-700">
                Previously: {appointment.previousSchedule.appointmentDate}{" "}
                {appointment.previousSchedule.startTime}
              </p>
            ) : null}
          </section>

          <section className="space-y-3">
            <h3 className="font-heading text-sm font-bold text-navy">Patient</h3>
            <Link
              href={consoleRoutes.patientDetail(appointment.patientId)}
              className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:bg-sky-50/50"
            >
              <div className="flex size-10 items-center justify-center rounded-full bg-[#0b4f8a] text-sm font-bold text-white">
                <User className="size-4" />
              </div>
              <div>
                <p className="font-medium text-navy">{appointment.patientName}</p>
                <p className="text-xs text-muted-foreground">
                  {formatAppointmentPhone(appointment.phoneCountryCode, appointment.patientPhone)}
                </p>
                <p className="text-xs text-muted-foreground">{appointment.patientEmail}</p>
              </div>
            </Link>
            <dl className="grid gap-2 text-sm sm:grid-cols-2">
              <Item label="Patient type" value={appointment.patientType} />
              <Item label="Booking for" value={appointment.bookingFor.replace("_", " ")} />
              <Item label="Booking source" value={appointment.bookingSource} />
            </dl>
          </section>

          <section className="space-y-3">
            <h3 className="font-heading text-sm font-bold text-navy">Clinical</h3>
            <div className="flex items-center gap-3">
              <DoctorAvatar
                name={appointment.doctorName}
                initials={doctorInitials}
                imageSrc={appointment.doctorImageSrc || undefined}
                size="md"
              />
              <div>
                <p className="font-medium text-navy">{appointment.doctorName}</p>
                <p className="text-sm text-muted-foreground">{appointment.treatmentName}</p>
              </div>
            </div>
            {appointment.reasonForVisit ? (
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-navy">Reason: </span>
                {appointment.reasonForVisit}
              </p>
            ) : null}
            {appointment.patientNotes ? (
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-navy">Patient notes: </span>
                {appointment.patientNotes}
              </p>
            ) : null}
            {appointment.internalNotes ? (
              <p className="rounded-lg bg-amber-50/80 p-3 text-sm text-amber-950">
                <span className="font-semibold">Internal: </span>
                {appointment.internalNotes}
              </p>
            ) : null}
          </section>

          <section>
            <h3 className="font-heading mb-3 text-sm font-bold text-navy">Status timeline</h3>
            <ol className="space-y-2 border-l-2 border-sky-100 pl-4 dark:border-slate-800">
              {appointment.timeline.map((ev) => (
                <li key={ev.id} className="relative text-sm">
                  <span className="absolute -left-[1.35rem] top-1.5 size-2 rounded-full bg-[#0b4f8a]" />
                  <p className="text-xs text-muted-foreground">
                    {format(new Date(ev.at), "MMM d, yyyy · HH:mm")}
                  </p>
                  <p className="text-navy dark:text-slate-100">{ev.summary}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-heading flex items-center gap-2 text-sm font-bold text-navy dark:text-slate-100">
                <Mail className="size-3.5" />
                Email notifications
              </h3>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-8 rounded-full px-2"
                onClick={() => void emailsQuery.refetch()}
                disabled={emailsQuery.isFetching}
              >
                <RefreshCw
                  className={cn(
                    "size-3.5",
                    emailsQuery.isFetching && "animate-spin",
                  )}
                />
              </Button>
            </div>
            {emailsQuery.isLoading ? (
              <div className="space-y-2">
                <div className="h-12 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
                <div className="h-12 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
              </div>
            ) : (emailsQuery.data?.length ?? 0) === 0 ? (
              <p className="rounded-xl border border-dashed border-sky-200 px-3 py-4 text-center text-sm text-muted-foreground dark:border-slate-700">
                No email notifications recorded for this appointment yet.
              </p>
            ) : (
              <ul className="space-y-2">
                {emailsQuery.data?.map((email) => (
                  <li
                    key={email.id}
                    className="rounded-xl border border-sky-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-950/50"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-navy dark:text-slate-100">
                          {EMAIL_TYPE_LABELS[email.type] ?? email.type}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {email.toEmail}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide",
                          email.status === "sent" &&
                            "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200",
                          email.status === "failed" &&
                            "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-200",
                          (email.status === "queued" ||
                            email.status === "sending") &&
                            "bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-200",
                          email.status === "skipped" &&
                            "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
                        )}
                      >
                        {email.status}
                      </span>
                    </div>
                    {email.lastError ? (
                      <p className="mt-2 text-xs text-red-600 dark:text-red-300">
                        {email.lastError}
                      </p>
                    ) : null}
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[0.68rem] text-muted-foreground">
                        Attempt {email.attempts}/{email.maxAttempts}
                        {email.sentAt
                          ? ` · Sent ${format(new Date(email.sentAt), "MMM d, HH:mm")}`
                          : ""}
                      </p>
                      {email.status === "failed" ? (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          className="h-7 rounded-full text-xs"
                          disabled={resendEmail.isPending}
                          onClick={() => {
                            resendEmail.mutate(email.id, {
                              onSuccess: () =>
                                adminToast.success("Email resent"),
                              onError: (err) =>
                                adminToast.error(
                                  err instanceof Error
                                    ? err.message
                                    : "Resend failed",
                                ),
                            });
                          }}
                        >
                          Resend
                        </Button>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <p className="text-xs text-muted-foreground">
            Booked {format(new Date(appointment.createdAt), "MMM d, yyyy")}
          </p>
        </div>
      )}
    </ConsoleSlidePanel>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="capitalize text-navy">{value}</dd>
    </div>
  );
}