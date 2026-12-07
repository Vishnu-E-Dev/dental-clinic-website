"use client";

import { ShieldAlert, Trash2, UserRoundX } from "lucide-react";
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
import type { ConsoleDoctor } from "@/types/console-doctor";

type DoctorDeleteDialogProps = {
  doctor: ConsoleDoctor | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  loading?: boolean;
};

export function DoctorDeleteDialog({
  doctor,
  open,
  onOpenChange,
  onConfirm,
  loading,
}: DoctorDeleteDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        overlayClassName="bg-[#0b4f8a]/35 backdrop-blur-sm"
        closeButtonClassName="top-3 right-3 text-slate-400 hover:bg-white hover:text-navy"
        className="z-[60] w-full max-w-md gap-0 overflow-hidden rounded-2xl border border-[#dbe7f5] bg-white p-0 shadow-[0_28px_70px_rgb(15_39_66/0.28)] sm:max-w-md"
      >
        <div className="relative bg-gradient-to-b from-red-50 to-white px-6 pt-6 pb-5">
          <div className="pointer-events-none absolute -top-10 left-1/2 size-28 -translate-x-1/2 rounded-full bg-red-300/35 blur-2xl" />
          <div className="relative mx-auto flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-red-400 via-red-500 to-red-700 text-white shadow-[0_10px_22px_rgb(220_38_38/0.32)]">
            <Trash2 className="size-5 stroke-[2.25]" />
          </div>
          <DialogHeader className="relative mt-3.5 items-center text-center">
            <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-red-400 uppercase">
              Irreversible
            </p>
            <DialogTitle className="font-heading text-xl font-bold tracking-[-0.02em] text-[#0f2742]">
              Delete this doctor?
            </DialogTitle>
            <DialogDescription className="max-w-[22rem] text-sm leading-relaxed text-[#64748b]">
              This permanently removes the profile from the admin list. This
              cannot be undone.
            </DialogDescription>
          </DialogHeader>

          {doctor ? (
            <div className="relative mx-auto mt-4 flex w-full items-center gap-3 rounded-2xl border border-red-100 bg-white/90 p-3 shadow-[0_8px_20px_rgb(15_39_66/0.06)]">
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
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-100 bg-white/80 px-2.5 py-1 text-[0.7rem] font-medium text-slate-500">
              <ShieldAlert className="size-3 text-red-500" />
              Cannot be undone
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-100 bg-white/80 px-2.5 py-1 text-[0.7rem] font-medium text-slate-500">
              <UserRoundX className="size-3 text-red-500" />
              Removed from the admin list
            </span>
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
            className="h-10 min-w-[8.5rem] rounded-full border-0 bg-gradient-to-br from-red-500 via-red-600 to-red-700 px-5 text-sm text-white shadow-[0_8px_18px_rgb(220_38_38/0.28)] hover:brightness-105"
          >
            {loading ? "Deleting…" : "Delete doctor"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
