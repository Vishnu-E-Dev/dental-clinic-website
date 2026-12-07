"use client";

import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ConsoleBlog } from "@/types/console-blog";

type BlogDeleteDialogProps = {
  blog: ConsoleBlog | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  loading?: boolean;
};

export function BlogDeleteDialog({
  blog,
  open,
  onOpenChange,
  onConfirm,
  loading,
}: BlogDeleteDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        overlayClassName="bg-[#0b4f8a]/35 backdrop-blur-sm"
        closeButtonClassName="top-3 right-3 text-slate-400 hover:bg-white hover:text-navy"
        className="z-[60] w-full max-w-md gap-0 overflow-hidden rounded-2xl border border-[#dbe7f5] bg-white p-0 shadow-[0_28px_70px_rgb(15_39_66/0.28)] sm:max-w-md"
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
              Delete this blog?
            </DialogTitle>
            <DialogDescription className="max-w-[22rem] text-sm leading-relaxed text-[#64748b] dark:text-slate-400">
              This permanently removes the article from the admin list. This
              cannot be undone.
            </DialogDescription>
          </DialogHeader>

          {blog ? (
            <div className="relative mx-auto mt-4 w-full rounded-2xl border border-red-100 bg-white/90 p-3 shadow-[0_8px_20px_rgb(15_39_66/0.06)] dark:border-red-900/40 dark:bg-slate-900">
              <p className="font-heading truncate font-semibold text-[#0f2742] dark:text-slate-100">
                {blog.title}
              </p>
              <p className="mt-0.5 truncate text-xs text-[#64748b] dark:text-slate-400">
                {blog.category}
                <span className="mx-1.5 text-slate-300">·</span>
                {blog.slug}
              </p>
            </div>
          ) : null}
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-sky-100 px-6 py-4 sm:flex-row sm:justify-end dark:border-slate-800">
          <Button
            type="button"
            variant="outline"
            className="h-10 rounded-full"
            disabled={loading}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            className="h-10 rounded-full bg-gradient-to-br from-red-500 via-red-600 to-red-700 text-white hover:brightness-105"
            disabled={!blog || loading}
            onClick={onConfirm}
          >
            {loading ? "Deleting…" : "Delete blog"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
