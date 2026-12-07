"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import {
  Mail,
  MessageSquare,
  Phone,
  Trash2,
} from "lucide-react";
import { EnquiryStatusBadge } from "@/components/console/enquiries/enquiry-status-badge";
import { ConsoleSlidePanel } from "@/components/console/console-slide-panel";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  enquiryTypeLabel,
  formatEnquiryDate,
} from "@/lib/console-enquiries";
import {
  ENQUIRY_STATUSES,
  ENQUIRY_STATUS_LABELS,
  type ConsoleEnquiry,
  type EnquiryStatus,
} from "@/types/console-enquiry";

type EnquiryDetailDrawerProps = {
  enquiry: ConsoleEnquiry | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onReply: (enquiry: ConsoleEnquiry) => void;
  onStatus: (enquiry: ConsoleEnquiry, status: EnquiryStatus) => void;
  onDelete: (enquiry: ConsoleEnquiry) => void;
  onSaveNotes?: (enquiry: ConsoleEnquiry, notes: string) => void;
  notesSaving?: boolean;
};

export function EnquiryDetailDrawer({
  enquiry,
  open,
  onOpenChange,
  onReply,
  onStatus,
  onDelete,
  onSaveNotes,
  notesSaving,
}: EnquiryDetailDrawerProps) {
  const [notes, setNotes] = useState("");

  useEffect(() => {
    setNotes(enquiry?.internalNotes ?? "");
  }, [enquiry?.id, enquiry?.internalNotes]);

  return (
    <ConsoleSlidePanel
      open={open}
      onOpenChange={onOpenChange}
      title={enquiry?.referenceId ?? "Enquiry details"}
      description="Submitted fields from the website contact / treatment enquiry forms."
      size="half"
    >
      {!enquiry ? (
        <div className="animate-pulse space-y-3">
          <div className="h-24 rounded-xl bg-slate-100 dark:bg-slate-800" />
          <div className="h-4 w-2/3 rounded bg-slate-100 dark:bg-slate-800" />
          <div className="h-4 w-1/2 rounded bg-slate-100 dark:bg-slate-800" />
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-2">
              <EnquiryStatusBadge status={enquiry.status} />
              <p className="text-xs text-muted-foreground">
                Received {formatEnquiryDate(enquiry.createdAt)}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="rounded-full gap-1.5"
                onClick={() => onReply(enquiry)}
              >
                <MessageSquare className="size-3.5" />
                Reply
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="rounded-full gap-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                onClick={() => onDelete(enquiry)}
              >
                <Trash2 className="size-3.5" />
                Delete
              </Button>
            </div>
          </div>

          <section className="rounded-xl border border-sky-100 bg-sky-50/40 p-4 dark:border-slate-800 dark:bg-slate-900/50">
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Contact
            </p>
            <p className="font-heading mt-2 text-lg font-bold text-navy dark:text-slate-100">
              {enquiry.fullName}
            </p>
            <div className="mt-3 space-y-2 text-sm">
              <a
                href={`mailto:${enquiry.email}`}
                className="flex items-center gap-2 text-[#0b4f8a] hover:underline dark:text-sky-300"
              >
                <Mail className="size-3.5" />
                {enquiry.email}
              </a>
              <a
                href={`tel:${enquiry.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-slate-700 hover:text-[#0b4f8a] dark:text-slate-300"
              >
                <Phone className="size-3.5" />
                {enquiry.phone}
              </a>
            </div>
          </section>

          <section className="grid gap-3 sm:grid-cols-2">
            <MetaCard
              label="Inquiry type"
              value={enquiryTypeLabel(enquiry.inquiryType)}
            />
            <MetaCard label="Source" value={enquiry.sourceLabel} />
            {enquiry.treatmentInterest ? (
              <MetaCard
                label="Treatment interest"
                value={enquiry.treatmentInterest}
              />
            ) : null}
            <MetaCard
              label="Privacy consent"
              value={enquiry.privacyConsent ? "Accepted" : "Not recorded"}
            />
          </section>

          <section className="rounded-xl border border-sky-100 p-4 dark:border-slate-800">
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Subject
            </p>
            <p className="mt-2 font-semibold text-navy dark:text-slate-100">
              {enquiry.subject}
            </p>
            <p className="mt-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Message
            </p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {enquiry.message}
            </p>
          </section>

          <section className="space-y-3">
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Update status
            </p>
            <div className="flex flex-wrap gap-2">
              {ENQUIRY_STATUSES.map((status) => (
                <Button
                  key={status}
                  type="button"
                  size="sm"
                  variant={enquiry.status === status ? "default" : "outline"}
                  className="rounded-full"
                  disabled={enquiry.status === status}
                  onClick={() => onStatus(enquiry, status)}
                >
                  {ENQUIRY_STATUS_LABELS[status]}
                </Button>
              ))}
            </div>
          </section>

          <section className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Internal notes
              </p>
              {onSaveNotes ? (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="rounded-full"
                  disabled={
                    notesSaving ||
                    notes.trim() === (enquiry.internalNotes ?? "").trim()
                  }
                  onClick={() => onSaveNotes(enquiry, notes)}
                >
                  {notesSaving ? "Saving…" : "Save notes"}
                </Button>
              ) : null}
            </div>
            <Textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Private clinic notes — not emailed to the patient."
              className="rounded-xl border-sky-200 dark:border-slate-700"
            />
          </section>

          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Replies ({enquiry.replies.length})
              </p>
              <Button
                type="button"
                size="sm"
                className="rounded-full gap-1.5"
                onClick={() => onReply(enquiry)}
              >
                <MessageSquare className="size-3.5" />
                Add reply
              </Button>
            </div>
            {enquiry.replies.length === 0 ? (
              <p className="rounded-xl border border-dashed border-sky-200 bg-sky-50/40 px-4 py-6 text-center text-sm text-muted-foreground dark:border-slate-700 dark:bg-slate-900/40">
                No replies yet. Send a response to email the patient.
              </p>
            ) : (
              <ul className="space-y-3">
                {enquiry.replies.map((reply) => (
                  <li
                    key={reply.id}
                    className="rounded-xl border border-sky-100 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/50"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-navy dark:text-slate-100">
                        {reply.authorName}
                      </p>
                      <p className="text-[0.68rem] text-muted-foreground">
                        {format(new Date(reply.createdAt), "MMM d, yyyy · h:mm a")}
                      </p>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {reply.body}
                    </p>
                    {reply.emailSent ? (
                      <p className="mt-2 text-[0.68rem] font-medium text-emerald-700 dark:text-emerald-300">
                        Email delivered
                      </p>
                    ) : reply.emailError ? (
                      <p className="mt-2 text-[0.68rem] text-red-600 dark:text-red-300">
                        Email failed: {reply.emailError}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </ConsoleSlidePanel>
  );
}

function MetaCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-sky-100 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/40">
      <p className="text-[0.65rem] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
        {label}
      </p>
      <p className="mt-1.5 text-sm font-semibold text-navy dark:text-slate-100">
        {value}
      </p>
    </div>
  );
}
