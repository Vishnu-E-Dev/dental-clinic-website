"use client";

import { Eye, EyeOff, Power, RotateCcw, ShieldCheck } from "lucide-react";
import { DoctorAvatar } from "@/components/console/doctors/doctor-avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { ConsoleDoctor } from "@/types/console-doctor";

export type DoctorStatusAction = "activate" | "deactivate";

const COPY: Record<
  DoctorStatusAction,
  {
    title: string;
    description: string;
    confirm: string;
    confirming: string;
    icon: typeof Power;
    eyebrow: string;
    notes: { icon: typeof Power; label: string }[];
    iconClass: string;
    glowClass: string;
    headerClass: string;
    cardBorder: string;
    confirmClass: string;
  }
> = {
  deactivate: {
    title: "Deactivate this doctor?",
    description:
      "The profile stays in the console but is hidden from the public roster until you activate it again.",
    confirm: "Deactivate doctor",
    confirming: "Deactivating…",
    icon: Power,
    eyebrow: "Roster action",
    notes: [
      { icon: EyeOff, label: "Hidden from public feed" },
      { icon: ShieldCheck, label: "Can be activated later" },
    ],
    iconClass:
      "bg-gradient-to-br from-amber-400 via-orange-500 to-orange-700 text-white shadow-[0_10px_22px_rgb(234_88_12/0.28)]",
    glowClass: "bg-orange-300/35",
    headerClass: "bg-gradient-to-b from-orange-50 to-white",
    cardBorder: "border-orange-100",
    confirmClass:
      "bg-gradient-to-br from-[#0f2742] via-[#0b4f8a] to-[#176bce] text-white shadow-[0_8px_18px_rgb(11_79_138/0.28)] hover:brightness-105",
  },
  activate: {
    title: "Activate this doctor?",
    description:
      "The profile returns to the active roster and can appear on the website when it is published.",
    confirm: "Activate doctor",
    confirming: "Activating…",
    icon: RotateCcw,
    eyebrow: "Roster action",
    notes: [
      { icon: Eye, label: "Visible when published" },
      { icon: ShieldCheck, label: "Returns to the active list" },
    ],
    iconClass:
      "bg-gradient-to-br from-sky-400 via-[#0b4f8a] to-[#0f2742] text-white shadow-[0_10px_22px_rgb(11_79_138/0.28)]",
    glowClass: "bg-sky-300/40",
    headerClass: "bg-gradient-to-b from-sky-50 to-white",
    cardBorder: "border-sky-100",
    confirmClass:
      "bg-gradient-to-br from-[#0f2742] via-[#0b4f8a] to-[#176bce] text-white shadow-[0_8px_18px_rgb(11_79_138/0.28)] hover:brightness-105",
  },
};

export function DoctorStatusConfirmDialog({
  doctor,
  action,
  open,
  onOpenChange,
  loading,
  onConfirm,
}: {
  doctor: ConsoleDoctor | null;
  action: DoctorStatusAction;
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

          {doctor ? (
            <div
              className={cn(
                "relative mx-auto mt-4 flex w-full items-center gap-3 rounded-2xl border bg-white/90 p-3 shadow-[0_8px_20px_rgb(15_39_66/0.06)]",
                copy.cardBorder,
              )}
            >
              <DoctorAvatar
                name={doctor.name}
                initials={doctor.initials}
                imageSrc={doctor.imageSrc}
                imageAlt={doctor.imageAlt}
              />
              <div className="min-w-0 text-left">
                <p className="font-heading truncate font-semibold text-[#0f2742]">
                  {doctor.name}
                </p>
                <p className="mt-0.5 truncate text-xs text-[#64748b]">
                  {doctor.specialty}
                  {doctor.qualification ? (
                    <>
                      <span className="mx-1.5 text-slate-300">·</span>
                      {doctor.qualification}
                    </>
                  ) : null}
                </p>
                {doctor.designation ? (
                  <p className="mt-0.5 truncate text-xs text-slate-400">
                    {doctor.designation}
                  </p>
                ) : null}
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
