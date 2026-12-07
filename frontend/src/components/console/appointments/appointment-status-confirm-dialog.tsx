"use client";

import {
  Ban,
  CalendarDays,
  CalendarX2,
  ShieldAlert,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  formatAppointmentPhone,
  formatAppointmentTimeRange,
} from "@/lib/console-appointments";
import { cn } from "@/lib/utils";
import type { ConsoleAppointment } from "@/types/console-appointment";

export type AppointmentConfirmVariant =
  | "cancel"
  | "delete"
  | "bulk-delete"
  | "status";

const COPY: Record<
  AppointmentConfirmVariant,
  {
    eyebrow: string;
    title: string;
    description: string;
    confirm: string;
    confirming: string;
    icon: typeof Ban;
    notes: { icon: typeof Ban; label: string }[];
    iconClass: string;
    glowClass: string;
    headerClass: string;
    cardBorder: string;
    confirmClass: string;
  }
> = {
  cancel: {
    eyebrow: "Schedule action",
    title: "Cancel this appointment?",
    description:
      "The visit is marked cancelled. The time slot is released, and the record stays in appointment history.",
    confirm: "Cancel appointment",
    confirming: "Cancelling…",
    icon: Ban,
    notes: [
      { icon: CalendarX2, label: "Slot is released" },
      { icon: ShieldCheck, label: "History is retained" },
    ],
    iconClass:
      "bg-gradient-to-br from-amber-400 via-orange-500 to-orange-700 text-white shadow-[0_10px_22px_rgb(234_88_12/0.28)]",
    glowClass: "bg-orange-300/35",
    headerClass: "bg-gradient-to-b from-orange-50 to-white",
    cardBorder: "border-orange-100",
    confirmClass:
      "bg-gradient-to-br from-[#0f2742] via-[#0b4f8a] to-[#176bce] text-white shadow-[0_8px_18px_rgb(11_79_138/0.28)] hover:brightness-105",
  },
  delete: {
    eyebrow: "Irreversible",
    title: "Delete this appointment?",
    description:
      "This permanently removes the booking from the schedule. This cannot be undone.",
    confirm: "Delete record",
    confirming: "Deleting…",
    icon: Trash2,
    notes: [
      { icon: ShieldAlert, label: "Cannot be undone" },
      { icon: CalendarX2, label: "Removed from the schedule" },
    ],
    iconClass:
      "bg-gradient-to-br from-red-400 via-red-500 to-red-700 text-white shadow-[0_10px_22px_rgb(220_38_38/0.32)]",
    glowClass: "bg-red-300/35",
    headerClass: "bg-gradient-to-b from-red-50 to-white",
    cardBorder: "border-red-100",
    confirmClass:
      "bg-gradient-to-br from-red-500 via-red-600 to-red-700 text-white shadow-[0_8px_18px_rgb(220_38_38/0.28)] hover:brightness-105",
  },
  "bulk-delete": {
    eyebrow: "Irreversible",
    title: "Delete selected appointments?",
    description:
      "These bookings will be removed from the schedule. This cannot be undone.",
    confirm: "Delete records",
    confirming: "Deleting…",
    icon: Trash2,
    notes: [
      { icon: ShieldAlert, label: "Cannot be undone" },
      { icon: CalendarX2, label: "Removed from the schedule" },
    ],
    iconClass:
      "bg-gradient-to-br from-red-400 via-red-500 to-red-700 text-white shadow-[0_10px_22px_rgb(220_38_38/0.32)]",
    glowClass: "bg-red-300/35",
    headerClass: "bg-gradient-to-b from-red-50 to-white",
    cardBorder: "border-red-100",
    confirmClass:
      "bg-gradient-to-br from-red-500 via-red-600 to-red-700 text-white shadow-[0_8px_18px_rgb(220_38_38/0.28)] hover:brightness-105",
  },
  status: {
    eyebrow: "Schedule action",
    title: "Update this appointment?",
    description: "The appointment status will be updated in the clinic schedule.",
    confirm: "Confirm",
    confirming: "Updating…",
    icon: CalendarDays,
    notes: [{ icon: ShieldCheck, label: "Schedule stays in the console" }],
    iconClass:
      "bg-gradient-to-br from-sky-400 via-[#0b4f8a] to-[#0f2742] text-white shadow-[0_10px_22px_rgb(11_79_138/0.28)]",
    glowClass: "bg-sky-300/40",
    headerClass: "bg-gradient-to-b from-sky-50 to-white",
    cardBorder: "border-sky-100",
    confirmClass:
      "bg-gradient-to-br from-[#0f2742] via-[#0b4f8a] to-[#176bce] text-white shadow-[0_8px_18px_rgb(11_79_138/0.28)] hover:brightness-105",
  },
};

export function AppointmentStatusConfirmDialog({
  open,
  onOpenChange,
  variant,
  appointment,
  bulkCount,
  statusLabel,
  loading,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  variant: AppointmentConfirmVariant;
  appointment?: ConsoleAppointment | null;
  bulkCount?: number;
  statusLabel?: string;
  loading?: boolean;
  onConfirm: () => void;
}) {
  const copy = COPY[variant];
  const Icon = copy.icon;
  const title =
    variant === "status" && statusLabel
      ? `Mark as ${statusLabel}?`
      : copy.title;
  const confirmLabel =
    variant === "status" && statusLabel
      ? `Mark as ${statusLabel}`
      : copy.confirm;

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
            <p
              className={cn(
                "text-[0.68rem] font-semibold tracking-[0.14em] uppercase",
                variant === "delete" || variant === "bulk-delete"
                  ? "text-red-400"
                  : "text-slate-400",
              )}
            >
              {copy.eyebrow}
            </p>
            <DialogTitle className="font-heading text-xl font-bold tracking-[-0.02em] text-[#0f2742]">
              {title}
            </DialogTitle>
            <DialogDescription className="max-w-[22rem] text-sm leading-relaxed text-[#64748b]">
              {copy.description}
            </DialogDescription>
          </DialogHeader>

          {appointment ? (
            <div
              className={cn(
                "relative mx-auto mt-4 flex w-full items-center gap-3 rounded-2xl border bg-white/90 p-3 shadow-[0_8px_20px_rgb(15_39_66/0.06)]",
                copy.cardBorder,
              )}
            >
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#0b4f8a] text-xs font-bold text-white">
                {appointment.patientName
                  .split(" ")
                  .map((p) => p[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <div className="min-w-0 text-left">
                <p className="font-heading truncate font-semibold text-[#0f2742]">
                  {appointment.patientName}
                </p>
                <p className="mt-0.5 truncate text-xs text-[#64748b]">
                  {appointment.referenceId}
                  <span className="mx-1.5 text-slate-300">·</span>
                  {appointment.treatmentName}
                </p>
                <p className="mt-0.5 truncate text-xs text-slate-400">
                  {appointment.appointmentDate}
                  <span className="mx-1.5 text-slate-300">·</span>
                  {formatAppointmentTimeRange(
                    appointment.startTime,
                    appointment.endTime,
                  )}
                </p>
                <p className="mt-0.5 truncate text-xs text-slate-400">
                  {formatAppointmentPhone(
                    appointment.phoneCountryCode,
                    appointment.patientPhone,
                  )}
                </p>
              </div>
            </div>
          ) : null}

          {variant === "bulk-delete" && bulkCount ? (
            <div className="relative mx-auto mt-4 w-full rounded-2xl border border-red-100 bg-white/90 p-3 text-center shadow-[0_8px_20px_rgb(15_39_66/0.06)]">
              <p className="font-heading font-semibold text-[#0f2742]">
                {bulkCount} selected appointment{bulkCount === 1 ? "" : "s"}
              </p>
              <p className="mt-0.5 text-xs text-slate-400">
                These records will be removed from the schedule
              </p>
            </div>
          ) : null}

          <div className="relative mt-3 flex flex-wrap justify-center gap-2">
            {copy.notes.map((note) => (
              <span
                key={note.label}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border bg-white/80 px-2.5 py-1 text-[0.7rem] font-medium text-slate-500",
                  variant === "delete" || variant === "bulk-delete"
                    ? "border-red-100"
                    : "border-sky-100",
                )}
              >
                <note.icon
                  className={cn(
                    "size-3",
                    variant === "delete" || variant === "bulk-delete"
                      ? "text-red-500"
                      : "text-[#0b4f8a]",
                  )}
                />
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
            {variant === "status" ? "Cancel" : "Keep"}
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
            {loading ? copy.confirming : confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
