"use client";

import { Archive, CalendarDays, RotateCcw, ShieldCheck, Trash2 } from "lucide-react";
import { PatientAvatar } from "@/components/console/patients/patient-avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatPatientPhone } from "@/lib/console-patients";
import { cn } from "@/lib/utils";
import type { ConsolePatient } from "@/types/console-patient";

export type PatientConfirmAction = "archive" | "restore" | "delete";

const COPY: Record<
  PatientConfirmAction,
  {
    title: string;
    description: string;
    confirm: string;
    confirming: string;
    icon: typeof Archive;
    eyebrow: string;
    notes: { icon: typeof Archive; label: string }[];
    iconClass: string;
    glowClass: string;
    headerClass: string;
    confirmClass: string;
  }
> = {
  archive: {
    title: "Archive this patient?",
    description:
      "The profile leaves the active registry. Visit history stays on file, and you can restore the record at any time.",
    confirm: "Archive patient",
    confirming: "Archiving…",
    icon: Archive,
    eyebrow: "Registry action",
    notes: [
      { icon: CalendarDays, label: "Appointment history kept" },
      { icon: ShieldCheck, label: "Can be restored later" },
    ],
    iconClass:
      "bg-gradient-to-br from-amber-400 via-orange-500 to-orange-700 text-white shadow-[0_10px_22px_rgb(234_88_12/0.28)]",
    glowClass: "bg-orange-300/35",
    headerClass: "bg-gradient-to-b from-orange-50 to-white",
    confirmClass:
      "bg-gradient-to-br from-[#0f2742] via-[#0b4f8a] to-[#176bce] text-white shadow-[0_8px_18px_rgb(11_79_138/0.28)] hover:brightness-105",
  },
  restore: {
    title: "Restore this patient?",
    description:
      "The profile returns to the active registry and can be booked and edited again.",
    confirm: "Restore patient",
    confirming: "Restoring…",
    icon: RotateCcw,
    eyebrow: "Registry action",
    notes: [
      { icon: ShieldCheck, label: "Returns to the active list" },
      { icon: CalendarDays, label: "History stays attached" },
    ],
    iconClass:
      "bg-gradient-to-br from-sky-400 via-[#0b4f8a] to-[#0f2742] text-white shadow-[0_10px_22px_rgb(11_79_138/0.28)]",
    glowClass: "bg-sky-300/40",
    headerClass: "bg-gradient-to-b from-sky-50 to-white",
    confirmClass:
      "bg-gradient-to-br from-[#0f2742] via-[#0b4f8a] to-[#176bce] text-white shadow-[0_8px_18px_rgb(11_79_138/0.28)] hover:brightness-105",
  },
  delete: {
    title: "Delete this patient permanently?",
    description:
      "This cannot be undone. Patients with appointment history must be archived instead of deleted.",
    confirm: "Delete permanently",
    confirming: "Deleting…",
    icon: Trash2,
    eyebrow: "Irreversible",
    notes: [{ icon: ShieldCheck, label: "Only empty records can be deleted" }],
    iconClass:
      "bg-gradient-to-br from-red-400 via-red-500 to-red-700 text-white shadow-[0_10px_22px_rgb(220_38_38/0.32)]",
    glowClass: "bg-red-300/35",
    headerClass: "bg-gradient-to-b from-red-50 to-white",
    confirmClass:
      "bg-gradient-to-br from-red-500 via-red-600 to-red-700 text-white shadow-[0_8px_18px_rgb(220_38_38/0.28)] hover:brightness-105",
  },
};

export function PatientStatusConfirmDialog({
  patient,
  action,
  open,
  onOpenChange,
  loading,
  onConfirm,
}: {
  patient: ConsolePatient | null;
  action: PatientConfirmAction;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  loading?: boolean;
  onConfirm: () => void;
}) {
  const copy = COPY[action];
  const Icon = copy.icon;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        overlayClassName="bg-[#0b4f8a]/35 backdrop-blur-sm"
        closeButtonClassName="top-3 right-3 text-slate-400 hover:bg-white hover:text-navy"
        className="z-[60] w-full max-w-md gap-0 overflow-hidden rounded-2xl border border-[#dbe7f5] bg-white p-0 shadow-[0_28px_70px_rgb(15_39_66/0.28)] sm:max-w-md"
      >
        <div className={cn("relative px-6 pt-6 pb-5", copy.headerClass)}>
          <div
            className={cn(
              "pointer-events-none absolute -top-10 left-1/2 size-28 -translate-x-1/2 rounded-full blur-2xl",
              copy.glowClass,
            )}
          />
          <div
            className={cn(
              "relative mx-auto flex size-12 items-center justify-center rounded-full",
              copy.iconClass,
            )}
          >
            <Icon className="size-5 stroke-[2.25]" />
          </div>
          <DialogHeader className="relative mt-3.5 items-center text-center">
            <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-slate-400 uppercase">
              {copy.eyebrow}
            </p>
            <DialogTitle className="font-heading text-xl font-bold tracking-[-0.02em] text-[#0f2742]">
              {copy.title}
            </DialogTitle>
            <DialogDescription className="max-w-[22rem] text-sm leading-relaxed text-[#64748b]">
              {copy.description}
            </DialogDescription>
          </DialogHeader>

          {patient ? (
            <div className="relative mx-auto mt-4 flex w-full items-center gap-3 rounded-2xl border border-[#dbe7f5] bg-white/90 p-3 shadow-[0_8px_20px_rgb(15_39_66/0.06)]">
              <PatientAvatar name={patient.fullName} />
              <div className="min-w-0 text-left">
                <p className="font-heading truncate font-semibold text-[#0f2742]">
                  {patient.fullName}
                </p>
                <p className="mt-0.5 truncate text-xs text-[#64748b]">
                  {patient.patientId}
                  <span className="mx-1.5 text-slate-300">·</span>
                  <span className="capitalize">{patient.patientType}</span>
                </p>
                <p className="mt-0.5 truncate text-xs text-slate-400">
                  {formatPatientPhone(patient)}
                </p>
              </div>
            </div>
          ) : null}

          <div className="relative mt-3 flex flex-wrap justify-center gap-2">
            {copy.notes.map((note) => (
              <span
                key={note.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-sky-100 bg-white/80 px-2.5 py-1 text-[0.7rem] font-medium text-slate-500"
              >
                <note.icon className="size-3 text-[#0b4f8a]" />
                {note.label}
              </span>
            ))}
          </div>
        </div>

        <DialogFooter className="m-0 flex-row justify-end gap-2 rounded-b-2xl border-t border-[#eef3f9] bg-[#f8fbff] px-6 py-3.5">
          <Button
            type="button"
            variant="outline"
            disabled={loading}
            onClick={() => onOpenChange(false)}
            className="h-10 min-w-[6rem] rounded-full border-[#93c5fd] bg-white px-5 text-sm text-[#0b4f8a] hover:bg-[#eff6ff] hover:text-[#0b4f8a]"
          >
            Cancel
          </Button>
          <Button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className={cn(
              "h-10 min-w-[8.5rem] rounded-full border-0 px-5 text-sm",
              copy.confirmClass,
            )}
          >
            {loading ? copy.confirming : copy.confirm}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
