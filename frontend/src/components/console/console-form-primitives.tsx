"use client";

import type { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export const consoleFormToolbarCancelClass =
  "h-9 rounded-xl border-[#e2e8f0] bg-white px-3.5 text-slate-600 shadow-none hover:bg-white hover:text-slate-800";

export const consoleFormToolbarSaveClass =
  "h-9 min-w-[8.5rem] rounded-xl border-0 bg-[linear-gradient(135deg,#3b82f6_0%,#176bce_55%,#0b4f8a_100%)] px-3.5 text-white shadow-[0_8px_18px_rgb(23_107_206/0.32)] hover:brightness-105";

export function ConsoleFormPageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <header className="mb-5 space-y-1">
      <h1 className="font-heading text-[clamp(1.35rem,2.5vw,1.75rem)] font-bold tracking-tight text-[#0f2742]">
        {title}
      </h1>
      <p className="max-w-3xl text-sm leading-relaxed text-[#64748b]">
        {description}
      </p>
    </header>
  );
}

export function ConsoleFormCard({
  id,
  step,
  title,
  description,
  children,
}: {
  id?: string;
  step: number;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 rounded-2xl border border-sky-100 bg-white p-5 shadow-[0_10px_28px_rgb(15_39_66/0.05)] md:p-6"
    >
      <div className="mb-5 flex items-start gap-3 border-b border-slate-100 pb-4">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0b4f8a] text-xs font-semibold text-white">
          {step}
        </span>
        <div>
          <h2 className="font-heading text-lg font-semibold text-navy">{title}</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

export function ConsoleFormField({
  label,
  children,
  error,
  required,
  className,
}: {
  label: string;
  children: ReactNode;
  error?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label className="text-navy">
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </Label>
      {children}
      {error ? (
        <p className="text-xs font-medium text-red-500">{error}</p>
      ) : null}
    </div>
  );
}

export const consoleSelectClass =
  "h-11 w-full cursor-pointer appearance-none rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40";

export function ConsoleDiscardDialog({
  open,
  onOpenChange,
  onConfirm,
  entityLabel,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  entityLabel: string;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        overlayClassName="bg-[#0b4f8a]/35 backdrop-blur-sm"
        className="z-[60] overflow-hidden rounded-2xl border border-[#dbe7f5] bg-white p-0 shadow-[0_28px_70px_rgb(15_39_66/0.28)] sm:max-w-md"
      >
        <div className="bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_58%)] px-6 pt-6 pb-5">
          <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,#3b82f6_0%,#176bce_55%,#0b4f8a_100%)] text-white shadow-[0_10px_24px_rgb(23_107_206/0.35)]">
            <AlertTriangle className="size-6 stroke-[2.25]" />
          </div>
          <DialogHeader className="mt-4 items-center text-center sm:text-center">
            <DialogTitle className="font-heading text-xl font-bold text-[#0f2742]">
              Discard unsaved changes?
            </DialogTitle>
            <DialogDescription className="text-[0.9rem] leading-relaxed text-[#64748b]">
              Your edits on this {entityLabel} will be lost if you leave now.
            </DialogDescription>
          </DialogHeader>
        </div>
        <DialogFooter className="gap-2 border-t border-[#eef3f9] bg-[#f8fbff] px-6 py-4 sm:justify-center">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="h-10 min-w-[7.5rem] rounded-xl border-[#93c5fd] bg-white text-[#0b4f8a] hover:bg-[#eff6ff]"
          >
            Keep editing
          </Button>
          <Button
            type="button"
            onClick={onConfirm}
            className={cn("h-10 min-w-[7.5rem]", consoleFormToolbarSaveClass)}
          >
            Discard
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}