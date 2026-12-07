"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type ConsoleSlidePanelProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  /** `half` = 50vw (edit forms). Other sizes keep a narrower detail drawer. */
  size?: "md" | "lg" | "xl" | "half";
};

export function ConsoleSlidePanel({
  open,
  onOpenChange,
  title,
  description,
  children,
  className,
  size = "lg",
}: ConsoleSlidePanelProps) {
  const width =
    size === "half"
      ? "w-full max-w-none sm:w-1/2 sm:max-w-none"
      : size === "xl"
        ? "w-full max-w-[min(100vw,48rem)] sm:max-w-3xl"
        : size === "md"
          ? "w-full max-w-[min(100vw,28rem)] sm:max-w-md"
          : "w-full max-w-[min(100vw,42rem)] sm:max-w-2xl";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        className={cn(
          "fixed inset-y-0 top-0 right-0 bottom-0 left-auto flex h-dvh max-h-dvh translate-x-0 translate-y-0 flex-col gap-0 overflow-hidden rounded-none border-l border-sky-100 bg-white p-0 data-closed:slide-out-to-right data-closed:zoom-out-100 data-open:slide-in-from-right data-open:zoom-in-100 sm:rounded-none dark:border-slate-800 dark:bg-slate-950",
          width,
          className,
        )}
        overlayClassName="bg-navy/40 backdrop-blur-[2px]"
      >
        <DialogHeader className="shrink-0 border-b border-sky-100 px-5 py-4 text-left dark:border-slate-800">
          <DialogTitle className="font-heading text-lg font-bold text-navy dark:text-slate-100">
            {title}
          </DialogTitle>
          {description ? (
            <DialogDescription className="text-sm text-muted-foreground">
              {description}
            </DialogDescription>
          ) : null}
        </DialogHeader>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">{children}</div>
      </DialogContent>
    </Dialog>
  );
}