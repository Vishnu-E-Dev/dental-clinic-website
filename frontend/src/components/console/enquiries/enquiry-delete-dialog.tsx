"use client";

import { Inbox, ShieldAlert, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { enquiryTypeLabel } from "@/lib/console-enquiries";
import type { ConsoleEnquiry } from "@/types/console-enquiry";

type EnquiryDeleteDialogProps = {
  enquiry: ConsoleEnquiry | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (enquiry: ConsoleEnquiry) => void;
  loading?: boolean;
};

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function EnquiryDeleteDialog({
  enquiry,
  open,
  onOpenChange,
  onConfirm,
  loading = false,
}: EnquiryDeleteDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        overlayClassName="bg-[#0b4f8a]/35 backdrop-blur-sm"
        closeButtonClassName="top-3 right-3 text-slate-400 hover:bg-white hover:text-navy"
        className="z-[60] w-full max-w-md gap-0 overflow-hidden rounded-2xl border border-[#dbe7f5] bg-white p-0 shadow-[0_28px_70px_rgb(15_39_66/0.28)] sm:max-w-md dark:border-slate-800 dark:bg-slate-950"
      >
        <div className="relative bg-gradient-to-b from-red-50 to-white px-6 pt-6 pb-5 dark:from-red-950/40 dark:to-slate-950">
          <div className="pointer-events-none absolute -top-10 left-1/2 size-28 -translate-x-1/2 rounded-full bg-red-300/35 blur-2xl" />
          <div className="relative mx-auto flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-red-400 via-red-500 to-red-700 text-white shadow-[0_10px_22px_rgb(220_38_38/0.32)]">
            <Trash2 className="size-5 stroke-[2.25]" />
          </div>
          <DialogHeader className="relative mt-3.5 items-center text-center">
            <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-red-400 uppercase">
              Irreversible
            </p>
            <DialogTitle className="font-heading text-xl font-bold tracking-[-0.02em] text-[#0f2742] dark:text-slate-100">
              Delete this enquiry?
            </DialogTitle>
            <DialogDescription className="max-w-[22rem] text-sm leading-relaxed text-[#64748b] dark:text-slate-400">
              This permanently removes the enquiry from the website inbox. This
              cannot be undone.
            </DialogDescription>
          </DialogHeader>

          {enquiry ? (
            <div className="relative mx-auto mt-4 flex w-full items-center gap-3 rounded-2xl border border-red-100 bg-white/90 p-3 shadow-[0_8px_20px_rgb(15_39_66/0.06)] dark:border-red-900/40 dark:bg-slate-900">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#0b4f8a,#176bce)] text-xs font-bold text-white shadow-[0_8px_16px_rgb(11_79_138/0.28)]">
                {initials(enquiry.fullName)}
              </div>
              <div className="min-w-0 text-left">
                <p className="font-heading truncate font-semibold text-[#0f2742] dark:text-slate-100">
                  {enquiry.fullName}
                </p>
                <p className="mt-0.5 truncate text-xs text-[#64748b] dark:text-slate-400">
                  {enquiry.referenceId}
                  <span className="mx-1.5 text-slate-300">·</span>
                  {enquiryTypeLabel(enquiry.inquiryType)}
                </p>
                <p className="mt-0.5 truncate text-xs text-slate-400">
                  {enquiry.email}
                </p>
                {enquiry.subject ? (
                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-400">
                    {enquiry.subject}
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}

          <div className="relative mt-3 flex flex-wrap justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-100 bg-white/80 px-2.5 py-1 text-[0.7rem] font-medium text-slate-500 dark:border-red-900/40 dark:bg-slate-900 dark:text-slate-400">
              <ShieldAlert className="size-3 text-red-500" />
              Cannot be undone
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-100 bg-white/80 px-2.5 py-1 text-[0.7rem] font-medium text-slate-500 dark:border-red-900/40 dark:bg-slate-900 dark:text-slate-400">
              <Inbox className="size-3 text-red-500" />
              Removed from the inbox
            </span>
          </div>
        </div>

        <DialogFooter className="m-0 flex-row justify-end gap-2 rounded-b-2xl border-t border-[#eef3f9] bg-[#f8fbff] px-6 py-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <Button
            type="button"
            variant="outline"
            disabled={loading}
            onClick={() => onOpenChange(false)}
            className="h-10 min-w-[6rem] rounded-full border-[#93c5fd] bg-white px-5 text-sm text-[#0b4f8a] hover:bg-[#eff6ff] hover:text-[#0b4f8a] dark:border-slate-700 dark:bg-slate-900 dark:text-sky-300 dark:hover:bg-slate-800"
          >
            Cancel
          </Button>
          <Button
            type="button"
            disabled={!enquiry || loading}
            onClick={() => {
              if (!enquiry || loading) return;
              onConfirm(enquiry);
            }}
            className="h-10 min-w-[8.5rem] rounded-full border-0 bg-gradient-to-br from-red-500 via-red-600 to-red-700 px-5 text-sm text-white shadow-[0_8px_18px_rgb(220_38_38/0.28)] hover:brightness-105"
          >
            {loading ? "Deleting…" : "Delete enquiry"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
