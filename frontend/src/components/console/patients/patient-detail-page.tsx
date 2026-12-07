"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { format } from "date-fns";
import {
  Archive,
  ArrowLeft,
  CalendarClock,
  CalendarDays,
  CalendarPlus,
  ClipboardList,
  Mail,
  Pencil,
  Phone,
  RotateCcw,
  Stethoscope,
  UserRound,
} from "lucide-react";
import { AppointmentStatusBadge } from "@/components/console/appointments/appointment-status-badge";
import { PatientAvatar } from "@/components/console/patients/patient-avatar";
import { AppointmentDetailDrawer } from "@/components/console/appointments/appointment-detail-drawer";
import { AppointmentFormDialog } from "@/components/console/appointments/appointment-form-dialog";
import { PatientFormDialog } from "@/components/console/patients/patient-form-dialog";
import {
  PatientStatusConfirmDialog,
  type PatientConfirmAction,
} from "@/components/console/patients/patient-archive-dialog";
import { adminToast } from "@/components/providers/admin-toaster";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Textarea } from "@/components/ui/textarea";
import { consoleRoutes } from "@/config/console-routes";
import {
  usePatientAppointmentsQuery,
  usePatientDetailQuery,
  usePatientMutations,
} from "@/hooks/use-patients-queries";
import { formatPatientPhone } from "@/lib/console-patients";
import { useAppointmentsListUi } from "@/stores/appointmentsUI.store";
import { usePatientsListUi } from "@/stores/patientsUI.store";
import { cn } from "@/lib/utils";
import type { ConsoleAppointment } from "@/types/console-appointment";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "history", label: "Appointment history" },
  { id: "upcoming", label: "Upcoming" },
  { id: "timeline", label: "Activity" },
  { id: "notes", label: "Admin notes" },
] as const;

type TabId = (typeof TABS)[number]["id"];

type PatientDetailPageProps = {
  patientId: string;
};

export function PatientDetailPage({ patientId }: PatientDetailPageProps) {
  const { data: patient, isLoading, isError } = usePatientDetailQuery(patientId);
  const { data: appointments = [] } = usePatientAppointmentsQuery(patientId);
  const { update, archive, restore } = usePatientMutations();
  const { openRescheduleForm, setDetailId } = useAppointmentsListUi();
  const { openEditForm } = usePatientsListUi();
  const [confirmAction, setConfirmAction] = useState<PatientConfirmAction | null>(
    null,
  );

  const [tab, setTab] = useState<TabId>("overview");
  const [notesDraft, setNotesDraft] = useState("");
  const [notesEditing, setNotesEditing] = useState(false);

  const today = format(new Date(), "yyyy-MM-dd");

  const upcoming = useMemo(
    () =>
      appointments.filter(
        (a) =>
          a.appointmentDate >= today &&
          !["cancelled", "completed", "no_show"].includes(a.status),
      ),
    [appointments, today],
  );

  const history = useMemo(
    () =>
      [...appointments].sort(
        (a, b) =>
          b.appointmentDate.localeCompare(a.appointmentDate) ||
          b.startTime.localeCompare(a.startTime),
      ),
    [appointments],
  );

  const latest = history[0];
  const next = upcoming[0];

  useEffect(() => {
    if (window.location.hash === "#history") setTab("history");
  }, []);

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-sky-100 bg-white px-6 py-16 text-center text-sm text-muted-foreground">
        Loading patient…
      </div>
    );
  }

  if (isError || !patient) {
    return (
      <div className="rounded-2xl border border-dashed border-sky-200 bg-white px-6 py-16 text-center">
        <h1 className="font-heading text-xl font-semibold text-navy">Patient not found</h1>
        <Button type="button" className="mt-4" render={<Link href={consoleRoutes.patients} />}>
          Back to patients
        </Button>
      </div>
    );
  }

  async function saveNotes() {
    if (!patient) return;
    try {
      await update.mutateAsync({
        id: patient.id,
        input: { administrativeNotes: notesDraft },
      });
      adminToast.success("Notes saved");
      setNotesEditing(false);
    } catch (e) {
      adminToast.error(e instanceof Error ? e.message : "Save failed");
    }
  }

  async function confirmStatusChange() {
    if (!patient || !confirmAction) return;
    try {
      if (confirmAction === "archive") {
        await archive.mutateAsync(patient.id);
        adminToast.success(`${patient.fullName} archived`);
      } else {
        await restore.mutateAsync(patient.id);
        adminToast.success(`${patient.fullName} restored`);
      }
      setConfirmAction(null);
    } catch (e) {
      adminToast.error(e instanceof Error ? e.message : "Action failed");
    }
  }

  return (
    <div className="space-y-6">
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="rounded-full gap-1.5"
        render={<Link href={consoleRoutes.patients} />}
      >
        <ArrowLeft className="size-4" />
        All patients
      </Button>

      <section className="overflow-hidden rounded-[1.6rem] border border-sky-100 bg-white shadow-[0_18px_50px_rgb(15_39_66/0.08)]">
        <div className="relative overflow-hidden bg-[linear-gradient(135deg,#0f2742_0%,#0b4f8a_52%,#176bce_100%)] px-6 py-8 text-white md:px-8">
          <div className="pointer-events-none absolute -top-16 right-10 size-56 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-8 size-40 rounded-full bg-sky-300/20 blur-2xl" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-5">
              <PatientAvatar
                name={patient.fullName}
                size="xl"
                className="shadow-[0_12px_28px_rgb(0_0_0/0.18)] ring-4 ring-white/25"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[0.68rem] tracking-wide text-sky-50 ring-1 ring-white/20">
                    {patient.patientId}
                  </span>
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[0.68rem] font-medium capitalize text-sky-50 ring-1 ring-white/20">
                    {patient.patientType} patient
                  </span>
                  {patient.archived ? (
                    <span className="rounded-full bg-orange-400/25 px-2.5 py-0.5 text-[0.68rem] font-medium text-orange-50 ring-1 ring-orange-200/30">
                      Archived
                    </span>
                  ) : null}
                </div>
                <h1 className="font-heading mt-2 text-[clamp(1.55rem,3vw,2.05rem)] font-bold tracking-[-0.03em]">
                  {patient.fullName}
                </h1>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-sky-50/95">
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="size-3.5 opacity-80" />
                    {formatPatientPhone(patient)}
                  </span>
                  <span className="hidden text-white/35 sm:inline">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="size-3.5 opacity-80" />
                    {patient.email || "No email"}
                  </span>
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-sky-100/80">
                  <CalendarDays className="size-3.5" />
                  Registered {format(new Date(patient.registeredAt), "MMM d, yyyy")}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-stretch gap-3 sm:items-end">
              <TooltipProvider delay={200}>
                <div className="flex items-center justify-end gap-1.5">
                  <HeroIconButton
                    label="Edit"
                    onClick={() => openEditForm(patient.id)}
                  >
                    <Pencil className="size-4" />
                  </HeroIconButton>
                  {patient.archived ? (
                    <HeroIconButton
                      label="Restore"
                      onClick={() => setConfirmAction("restore")}
                    >
                      <RotateCcw className="size-4" />
                    </HeroIconButton>
                  ) : (
                    <HeroIconButton
                      label="Archive"
                      onClick={() => setConfirmAction("archive")}
                    >
                      <Archive className="size-4" />
                    </HeroIconButton>
                  )}
                </div>
              </TooltipProvider>
              <Button
                type="button"
                className="rounded-full gap-1.5 bg-white text-[#0b4f8a] shadow-[0_8px_20px_rgb(0_0_0/0.12)] hover:bg-sky-50"
                render={
                  <Link href={`${consoleRoutes.appointmentsAdd}?patientId=${patient.id}`} />
                }
              >
                <CalendarPlus className="size-4" />
                Book appointment
              </Button>
            </div>
          </div>
        </div>

        <PatientStatsRow patient={patient} />

        <div className="border-b border-sky-100 bg-slate-50/60 px-4 md:px-6">
          <nav className="flex gap-1 overflow-x-auto py-2.5">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                id={t.id === "history" ? "history" : undefined}
                onClick={() => setTab(t.id)}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all",
                  tab === t.id
                    ? "bg-white text-[#0b4f8a] shadow-[0_6px_16px_rgb(15_39_66/0.08)] ring-1 ring-sky-100"
                    : "text-muted-foreground hover:bg-white/70 hover:text-navy",
                )}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>

        <TabPanel className="bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_28%)] p-5 md:p-7">
          {tab === "overview" ? (
            <OverviewTab patient={patient} latest={latest} next={next} />
          ) : null}
          {tab === "history" ? (
            <AppointmentList rows={history} onOpen={(id) => setDetailId(id)} />
          ) : null}
          {tab === "upcoming" ? (
            <AppointmentList
              rows={upcoming}
              onOpen={(id) => setDetailId(id)}
              onReschedule={(id) => openRescheduleForm(id)}
              emptyLabel="No upcoming appointments."
            />
          ) : null}
          {tab === "timeline" ? <TimelineTab events={patient.activity} /> : null}
          {tab === "notes" ? (
            <NotesTab
              notes={patient.administrativeNotes}
              editing={notesEditing}
              draft={notesDraft}
              onEdit={() => {
                setNotesDraft(patient.administrativeNotes);
                setNotesEditing(true);
              }}
              onChange={setNotesDraft}
              onCancel={() => setNotesEditing(false)}
              onSave={() => void saveNotes()}
              saving={update.isPending}
            />
          ) : null}
        </TabPanel>
      </section>

      <AppointmentDetailDrawer />
      <AppointmentFormDialog />
      <PatientFormDialog />
      <PatientStatusConfirmDialog
        patient={patient}
        action={confirmAction ?? "archive"}
        open={Boolean(confirmAction)}
        onOpenChange={(open) => !open && setConfirmAction(null)}
        loading={archive.isPending || restore.isPending}
        onConfirm={() => void confirmStatusChange()}
      />
    </div>
  );
}

function PatientStatsRow({
  patient,
}: {
  patient: {
    stats: { total: number; completed: number; upcoming: number; cancelled: number };
    lastAppointmentDate: string | null;
  };
}) {
  return (
    <div className="grid gap-3 border-b border-sky-100 bg-[#f7fbff] p-4 sm:grid-cols-2 lg:grid-cols-5 md:p-5">
      <MiniStat label="Total" value={patient.stats.total} hint="All bookings" />
      <MiniStat label="Completed" value={patient.stats.completed} hint="Finished visits" accent="success" />
      <MiniStat label="Upcoming" value={patient.stats.upcoming} hint="Scheduled next" accent="primary" />
      <MiniStat label="Cancelled" value={patient.stats.cancelled} hint="Dropped visits" accent="warn" />
      <MiniStat
        label="Last visit"
        value={patient.lastAppointmentDate ?? "—"}
        hint="Most recent date"
        text
      />
    </div>
  );
}

function MiniStat({
  label,
  value,
  hint,
  text,
  accent = "navy",
}: {
  label: string;
  value: string | number;
  hint?: string;
  text?: boolean;
  accent?: "navy" | "success" | "primary" | "warn";
}) {
  const tone = {
    navy: "from-white to-sky-50/80",
    success: "from-white to-emerald-50/70",
    primary: "from-white to-[#eaf3ff]",
    warn: "from-white to-orange-50/70",
  }[accent];
  const valueTone = {
    navy: "text-navy",
    success: "text-emerald-700",
    primary: "text-[#0b4f8a]",
    warn: "text-orange-700",
  }[accent];

  return (
    <div
      className={cn(
        "rounded-2xl border border-sky-100 bg-gradient-to-br px-4 py-3.5 shadow-[0_8px_20px_rgb(15_39_66/0.04)]",
        tone,
      )}
    >
      <p className="text-[0.68rem] font-semibold tracking-[0.08em] text-slate-500 uppercase">
        {label}
      </p>
      <p className={cn("font-heading mt-1 font-bold", valueTone, text ? "text-base" : "text-[1.65rem] leading-none")}>
        {value}
      </p>
      {hint ? <p className="mt-1 text-[0.7rem] text-slate-400">{hint}</p> : null}
    </div>
  );
}

function TabPanel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

function OverviewTab({
  patient,
  latest,
  next,
}: {
  patient: {
    fullName: string;
    email: string;
    patientType: string;
    phoneCountryCode: string;
    phone: string;
    lastVisitedDoctorName: string | null;
    administrativeNotes: string;
  };
  latest?: ConsoleAppointment;
  next?: ConsoleAppointment;
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <InfoCard
        icon={UserRound}
        title="Personal"
        rows={[
          { label: "Full name", value: patient.fullName },
          { label: "Patient type", value: patient.patientType, capitalize: true },
          {
            label: "Last doctor",
            value: patient.lastVisitedDoctorName || "Not assigned yet",
          },
        ]}
      />
      <InfoCard
        icon={Phone}
        title="Contact"
        rows={[
          {
            label: "Phone",
            value: `${patient.phoneCountryCode} ${patient.phone}`,
          },
          { label: "Email", value: patient.email || "—" },
        ]}
      />
      <VisitCard
        icon={ClipboardList}
        title="Latest appointment"
        empty="No visits yet. Book the first appointment when the schedule is ready."
        appointment={latest}
      />
      <VisitCard
        icon={CalendarClock}
        title="Next appointment"
        empty="None scheduled. Use Book appointment to add the next visit."
        appointment={next}
        showDoctor
      />
      {patient.administrativeNotes ? (
        <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-[0_10px_24px_rgb(15_39_66/0.04)] lg:col-span-2">
          <div className="mb-3 flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-full bg-sky-50 text-[#0b4f8a]">
              <Stethoscope className="size-4" />
            </span>
            <h3 className="font-heading text-sm font-bold text-navy">Admin notes</h3>
          </div>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-600">
            {patient.administrativeNotes}
          </p>
        </div>
      ) : null}
    </div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  rows,
}: {
  icon: typeof UserRound;
  title: string;
  rows: { label: string; value: string; capitalize?: boolean }[];
}) {
  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-[0_10px_24px_rgb(15_39_66/0.04)]">
      <div className="mb-4 flex items-center gap-2">
        <span className="flex size-8 items-center justify-center rounded-full bg-sky-50 text-[#0b4f8a]">
          <Icon className="size-4" />
        </span>
        <h3 className="font-heading text-sm font-bold text-navy">{title}</h3>
      </div>
      <dl className="space-y-0">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-start justify-between gap-4 border-b border-slate-100 py-3 last:border-0 last:pb-0 first:pt-0"
          >
            <dt className="text-sm text-slate-500">{row.label}</dt>
            <dd
              className={cn(
                "max-w-[60%] text-right text-sm font-semibold text-navy",
                row.capitalize && "capitalize",
              )}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function VisitCard({
  icon: Icon,
  title,
  empty,
  appointment,
  showDoctor,
}: {
  icon: typeof CalendarClock;
  title: string;
  empty: string;
  appointment?: ConsoleAppointment;
  showDoctor?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-[0_10px_24px_rgb(15_39_66/0.04)]">
      <div className="mb-4 flex items-center gap-2">
        <span className="flex size-8 items-center justify-center rounded-full bg-sky-50 text-[#0b4f8a]">
          <Icon className="size-4" />
        </span>
        <h3 className="font-heading text-sm font-bold text-navy">{title}</h3>
      </div>
      {appointment ? (
        <div className="rounded-xl bg-[#f7fbff] px-4 py-3 ring-1 ring-sky-100">
          <p className="font-mono text-[0.7rem] text-[#0b4f8a]">{appointment.referenceId}</p>
          <p className="mt-1 text-sm font-semibold text-navy">
            {appointment.appointmentDate} · {appointment.startTime}
            {appointment.endTime ? `–${appointment.endTime}` : ""}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            {appointment.treatmentName}
            {showDoctor && appointment.doctorName ? ` · ${appointment.doctorName}` : ""}
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-sky-200 bg-[#f7fbff] px-4 py-6 text-center">
          <p className="text-sm text-slate-500">{empty}</p>
        </div>
      )}
    </div>
  );
}

function AppointmentList({
  rows,
  onOpen,
  onReschedule,
  emptyLabel = "No appointments in this view.",
}: {
  rows: ConsoleAppointment[];
  onOpen: (id: string) => void;
  onReschedule?: (id: string) => void;
  emptyLabel?: string;
}) {
  if (rows.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-sky-200 bg-white px-6 py-12 text-center">
        <p className="text-sm text-slate-500">{emptyLabel}</p>
      </div>
    );
  }
  return (
    <ul className="space-y-2">
      {rows.map((a) => (
        <li
          key={a.id}
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-100 bg-white px-4 py-3.5 shadow-[0_8px_18px_rgb(15_39_66/0.04)]"
        >
          <div>
            <p className="font-mono text-xs text-[#0b4f8a]">{a.referenceId}</p>
            <p className="text-sm font-medium text-navy">
              {a.appointmentDate} · {a.startTime}–{a.endTime}
            </p>
            <p className="text-xs text-muted-foreground">
              {a.doctorName} · {a.treatmentName}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <AppointmentStatusBadge status={a.status} />
            <Button type="button" size="sm" variant="outline" className="rounded-full" onClick={() => onOpen(a.id)}>
              Details
            </Button>
            {onReschedule ? (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="rounded-full"
                onClick={() => onReschedule(a.id)}
              >
                Reschedule
              </Button>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}

function TimelineTab({
  events,
}: {
  events: { id: string; at: string; summary: string }[];
}) {
  if (!events.length) {
    return (
      <div className="rounded-2xl border border-dashed border-sky-200 bg-white px-6 py-12 text-center">
        <p className="text-sm text-slate-500">No activity yet.</p>
      </div>
    );
  }
  return (
    <ol className="space-y-4 rounded-2xl border border-sky-100 bg-white p-5 pl-7 shadow-[0_10px_24px_rgb(15_39_66/0.04)]">
      {events.map((ev) => (
        <li key={ev.id} className="relative text-sm">
          <span className="absolute -left-[1.35rem] top-1.5 size-2 rounded-full bg-[#0b4f8a]" />
          <p className="text-xs text-muted-foreground">
            {format(new Date(ev.at), "MMM d, yyyy · HH:mm")}
          </p>
          <p className="text-navy">{ev.summary}</p>
        </li>
      ))}
    </ol>
  );
}

function NotesTab({
  notes,
  editing,
  draft,
  onEdit,
  onChange,
  onCancel,
  onSave,
  saving,
}: {
  notes: string;
  editing: boolean;
  draft: string;
  onEdit: () => void;
  onChange: (v: string) => void;
  onCancel: () => void;
  onSave: () => void;
  saving: boolean;
}) {
  if (!editing) {
    return (
      <div className="space-y-4 rounded-2xl border border-sky-100 bg-white p-5 shadow-[0_10px_24px_rgb(15_39_66/0.04)]">
        <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-600">
          {notes || "No administrative notes yet."}
        </p>
        <Button type="button" size="sm" className="rounded-full" onClick={onEdit}>
          Edit notes
        </Button>
      </div>
    );
  }
  return (
    <div className="space-y-3 rounded-2xl border border-sky-100 bg-white p-5 shadow-[0_10px_24px_rgb(15_39_66/0.04)]">
      <Textarea
        rows={5}
        value={draft}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl"
      />
      <div className="flex gap-2">
        <Button type="button" className="rounded-full" disabled={saving} onClick={onSave}>
          Save
        </Button>
        <Button type="button" variant="outline" className="rounded-full" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </div>
  );
}

function HeroIconButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={label}
            className="size-10 rounded-full border-white/40 bg-white/10 text-white hover:border-white/55 hover:bg-white/20 hover:text-white"
            onClick={onClick}
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent
        side="bottom"
        sideOffset={8}
        className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#0b4f8a] shadow-[0_10px_24px_rgb(15_39_66/0.16)]"
        arrowClassName="bg-white fill-white"
      >
        {label}
      </TooltipContent>
    </Tooltip>
  );
}