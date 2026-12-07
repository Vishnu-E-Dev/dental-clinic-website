"use client";

import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { ChevronDown, Image as ImageIcon, Plus, Trash2 } from "lucide-react";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function ConsoleFormCard({
  id,
  step,
  title,
  description,
  children,
}: {
  id: string;
  step: number;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 rounded-2xl border border-sky-100 bg-white p-5 shadow-[0_10px_28px_rgb(15_39_66/0.05)] md:p-6 dark:border-slate-800 dark:bg-slate-950/60"
    >
      <div className="mb-5 flex items-start gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0b4f8a] text-xs font-semibold text-white">
          {step}
        </span>
        <div>
          <h2 className="font-heading text-lg font-semibold text-navy dark:text-slate-100">
            {title}
          </h2>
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
      <Label className="text-navy dark:text-slate-200">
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

export function ConsoleIconInput({
  icon: Icon,
  children,
  className,
  select = false,
}: {
  icon: LucideIcon;
  children: ReactNode;
  className?: string;
  select?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex h-11 items-center rounded-md border border-input bg-background focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/40",
        select ? "overflow-visible" : "overflow-hidden",
        className,
      )}
    >
      <Icon className="pointer-events-none absolute left-3 z-[2] size-4 text-slate-400" />
      {children}
      {select ? (
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute right-3 z-[2] size-4 text-slate-400"
        />
      ) : null}
    </div>
  );
}

export function ConsoleFormToggleRow({
  icon: Icon,
  label,
  description,
  checked,
  onChange,
}: {
  icon: LucideIcon;
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 rounded-2xl border px-4 py-4 transition-all",
        checked
          ? "border-[#93c5fd] bg-[linear-gradient(135deg,#eff6ff_0%,#ffffff_55%,#f8fbff_100%)] shadow-[0_10px_24px_rgb(23_107_206/0.1)] dark:border-sky-800 dark:bg-sky-950/30"
          : "border-[#e2ebf7] bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)] dark:border-slate-700 dark:bg-slate-900/40",
      )}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors",
            checked
              ? "bg-[#176bce] text-white shadow-[0_6px_14px_rgb(23_107_206/0.28)]"
              : "bg-[#eff6ff] text-[#3b82f6] dark:bg-slate-800",
          )}
        >
          <Icon className="size-4" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-navy dark:text-slate-100">
            {label}
          </p>
          <p className="mt-0.5 text-xs text-[#64748b] dark:text-slate-400">
            {description}
          </p>
        </div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-7 w-12 shrink-0 rounded-full transition-colors",
          checked
            ? "bg-[linear-gradient(135deg,#3b82f6_0%,#176bce_100%)] shadow-[0_4px_12px_rgb(23_107_206/0.28)]"
            : "bg-slate-200 dark:bg-slate-700",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 size-6 rounded-full bg-white shadow transition-transform",
            checked && "translate-x-5",
          )}
        />
      </button>
    </div>
  );
}

export function ConsoleFormPhotoUpload({
  imageSrc,
  imageAlt,
  title,
  emptyHint = "Drag & drop or click to browse",
  circular = true,
  onImageFile,
  onRemove,
}: {
  imageSrc: string;
  imageAlt?: string;
  title: string;
  emptyHint?: string;
  circular?: boolean;
  onImageFile: (file: File | null) => void;
  onRemove: () => void;
}) {
  return (
    <>
      <label className="flex cursor-pointer flex-col items-center text-center">
        {imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageSrc}
            alt={imageAlt || "Preview"}
            className={cn(
              "object-cover shadow-[0_10px_28px_rgb(37_99_235/0.18)] ring-4 ring-white",
              circular
                ? "size-[7.25rem] rounded-full"
                : "aspect-[16/10] w-full rounded-2xl",
            )}
          />
        ) : (
          <span
            className={cn(
              "relative flex items-center justify-center border-[1.5px] border-dashed border-[#9ec0ef] bg-white/55 text-[#3b82f6] shadow-[inset_0_1px_0_rgb(255_255_255/0.7)]",
              circular
                ? "size-[7.25rem] rounded-full"
                : "aspect-[16/10] w-full rounded-2xl",
            )}
          >
            <ImageIcon className="size-8 stroke-[1.5]" />
            <span className="absolute top-[1.15rem] right-[1.2rem] flex size-5 items-center justify-center rounded-full bg-[#3b82f6] text-white shadow-sm">
              <Plus className="size-3 stroke-[2.5]" />
            </span>
          </span>
        )}

        <span className="mt-4 text-[0.98rem] font-semibold tracking-tight text-[#0f2742]">
          {title}
        </span>
        <span className="mt-1 text-[0.78rem] text-[#64748b]">
          {imageSrc ? "Click to replace" : emptyHint}
        </span>
        <span className="mt-3 inline-flex rounded-full bg-white/80 px-3 py-1 text-[0.68rem] font-medium tracking-wide text-[#64748b] shadow-sm ring-1 ring-[#dbe7f5]">
          JPG, PNG, WebP (Max 5 MB)
        </span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(event) => onImageFile(event.target.files?.[0] ?? null)}
        />
      </label>

      {imageSrc ? (
        <button
          type="button"
          onClick={onRemove}
          className="mt-3 inline-flex w-full items-center justify-center gap-1.5 text-xs font-medium text-red-500 hover:text-red-600"
        >
          <Trash2 className="size-3" />
          Remove photo
        </button>
      ) : null}
    </>
  );
}

export const consoleFormSelectClass =
  "h-11 w-full cursor-pointer appearance-none rounded-md border border-input bg-background px-3 pr-9 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40";

export const consoleFormToolbarBtn = {
  cancel:
    "h-9 rounded-xl border-[#e2e8f0] bg-white px-3.5 text-slate-600 shadow-none hover:bg-white hover:text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300",
  secondary:
    "h-9 rounded-xl border-[#93c5fd] bg-[#eff6ff] px-3.5 text-[#0b4f8a] shadow-none hover:bg-[#dbeafe] hover:text-[#0b4f8a] dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-200",
  primary:
    "h-9 min-w-[8.5rem] rounded-xl border-0 bg-[linear-gradient(135deg,#3b82f6_0%,#176bce_55%,#0b4f8a_100%)] px-3.5 text-white shadow-[0_8px_18px_rgb(23_107_206/0.32)] hover:brightness-105",
} as const;
