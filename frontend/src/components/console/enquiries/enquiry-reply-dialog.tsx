"use client";

import { useEffect, useState } from "react";
import {
  Mail,
  MessageSquareReply,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  enquiryTypeLabel,
  formatEnquiryDate,
} from "@/lib/console-enquiries";
import { cn } from "@/lib/utils";
import type { ConsoleEnquiry } from "@/types/console-enquiry";
import { EnquiryStatusBadge } from "@/components/console/enquiries/enquiry-status-badge";

type EnquiryReplyDialogProps = {
  enquiry: ConsoleEnquiry | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (enquiryId: string, body: string) => void;
  submitting?: boolean;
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

export function EnquiryReplyDialog({
  enquiry,
  open,
  onOpenChange,
  onSubmit,
  submitting = false,
}: EnquiryReplyDialogProps) {
  const [body, setBody] = useState("");

  useEffect(() => {
    if (open) setBody("");
  }, [open, enquiry?.id]);

  const trimmed = body.trim();
  const canSend = trimmed.length >= 3;
  const charCount = body.length;
  const maxChars = 5000;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        overlayClassName="bg-[#0b4f8a]/35 backdrop-blur-sm"
        closeButtonClassName="top-3.5 right-3.5 z-10 text-white/70 hover:bg-white/15 hover:text-white"
        className={cn(
          "z-[60] w-full max-w-[calc(100%-1.5rem)] gap-0 overflow-hidden rounded-[1.35rem] border border-[#cfe0f4] bg-white p-0",
          "shadow-[0_28px_70px_rgb(15_39_66/0.28)] sm:max-w-xl",
        )}
      >
        <div className="relative overflow-hidden bg-[linear-gradient(135deg,#0f2742_0%,#0b4f8a_52%,#176bce_100%)] px-6 pt-6 pb-5 text-white">
          <div
            className="pointer-events-none absolute -top-16 -right-10 size-40 rounded-full bg-sky-300/25 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-20 left-0 size-36 rounded-full bg-white/10 blur-3xl"
            aria-hidden
          />

          <div className="relative flex items-start gap-3.5">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25 shadow-[0_10px_24px_rgb(15_39_66/0.25)]">
              <MessageSquareReply className="size-5 stroke-[2.1]" />
            </div>
            <DialogHeader className="space-y-1.5 text-left">
              <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-sky-100/85 uppercase">
                Email reply
              </p>
              <DialogTitle className="font-heading text-[1.35rem] font-bold tracking-[-0.02em] text-white">
                Reply to enquiry
              </DialogTitle>
              <DialogDescription className="max-w-md text-sm leading-relaxed text-sky-50/90">
                Compose a clear clinic reply. This is emailed to the patient and
                saved on the enquiry timeline.
              </DialogDescription>
            </DialogHeader>
          </div>
        </div>

        <div className="space-y-4 px-6 py-5">
          {enquiry ? (
            <div className="rounded-2xl border border-sky-100 bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)] p-3.5 shadow-[0_8px_20px_rgb(15_39_66/0.05)] dark:border-slate-700 dark:bg-slate-900/40">
              <div className="flex items-start gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#0b4f8a,#176bce)] text-xs font-bold text-white shadow-[0_8px_16px_rgb(11_79_138/0.28)]">
                  {initials(enquiry.fullName)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-heading truncate text-[0.95rem] font-semibold text-navy dark:text-slate-100">
                      {enquiry.fullName}
                    </p>
                    <EnquiryStatusBadge status={enquiry.status} />
                  </div>
                  <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                    {enquiry.referenceId}
                    <span className="mx-1.5 text-slate-300">·</span>
                    {enquiryTypeLabel(enquiry.inquiryType)}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <Mail className="size-3.5 shrink-0 text-sky-600" />
                      {enquiry.email}
                    </span>
                    <span className="truncate">{enquiry.phone}</span>
                  </div>
                  {enquiry.subject ? (
                    <p className="mt-2 line-clamp-2 rounded-xl bg-white/80 px-2.5 py-1.5 text-xs text-slate-600 ring-1 ring-sky-100 dark:bg-slate-950/40 dark:text-slate-300 dark:ring-slate-700">
                      <span className="font-semibold text-navy dark:text-slate-200">
                        Subject:{" "}
                      </span>
                      {enquiry.subject}
                    </p>
                  ) : null}
                  <p className="mt-1.5 text-[0.7rem] text-slate-400">
                    Received {formatEnquiryDate(enquiry.createdAt)}
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          <div className="space-y-2">
            <div className="flex items-end justify-between gap-3">
              <label
                htmlFor="enquiry-reply-body"
                className="text-[0.72rem] font-semibold tracking-[0.08em] text-muted-foreground uppercase"
              >
                Your reply
              </label>
              <span
                className={cn(
                  "text-[0.7rem] tabular-nums",
                  charCount > maxChars - 200
                    ? "font-medium text-amber-600"
                    : "text-slate-400",
                )}
              >
                {charCount}/{maxChars}
              </span>
            </div>
            <Textarea
              id="enquiry-reply-body"
              rows={7}
              value={body}
              maxLength={maxChars}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write a calm, professional reply the patient will receive by email…"
              className={cn(
                "min-h-[9.5rem] rounded-2xl border-sky-200 bg-[#f8fbff] px-4 py-3 text-[0.95rem] leading-relaxed",
                "shadow-[inset_0_1px_0_rgb(255_255_255/0.9)]",
                "focus-visible:border-primary/45 focus-visible:bg-white focus-visible:ring-[3px] focus-visible:ring-primary/15",
                "dark:border-slate-700 dark:bg-slate-950/50",
              )}
              disabled={submitting || !enquiry}
            />
            <div className="flex items-start gap-2 rounded-xl border border-sky-100 bg-sky-50/70 px-3 py-2.5 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-300">
              <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-sky-700 dark:text-sky-400" />
              <p>
                Reply is sent with clinic branding via Nodemailer and marked as{" "}
                <span className="font-semibold text-navy dark:text-slate-100">
                  Contacted
                </span>{" "}
                when the enquiry is still New or Pending.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-sky-100 bg-[#f8fbff]/80 px-6 py-4 sm:flex-row sm:items-center sm:justify-end dark:border-slate-800 dark:bg-slate-950/40">
          <Button
            type="button"
            variant="outline"
            className="h-10 rounded-full border-sky-200 px-5 text-sm dark:border-slate-700"
            disabled={submitting}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            className={cn(
              "h-10 gap-1.5 rounded-full px-5 text-sm font-semibold text-white",
              "bg-[linear-gradient(135deg,#0f2742_0%,#0b4f8a_55%,#176bce_100%)]",
              "shadow-[0_10px_22px_rgb(11_79_138/0.28)] hover:brightness-105",
            )}
            disabled={!enquiry || !canSend || submitting}
            onClick={() => {
              if (!enquiry || !canSend || submitting) return;
              onSubmit(enquiry.id, trimmed);
            }}
          >
            <Send className="size-3.5" />
            {submitting ? "Sending…" : "Send reply email"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
