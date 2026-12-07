"use client";

import Image from "next/image";
import { Quote, Star, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TestimonialStatusBadge } from "@/components/console/testimonials/testimonial-status-badge";
import { formatTestimonialDate } from "@/lib/console-testimonials";
import type { ConsoleTestimonial } from "@/types/console-testimonial";

type TestimonialPreviewDialogProps = {
  testimonial: ConsoleTestimonial | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function TestimonialPreviewDialog({
  testimonial,
  open,
  onOpenChange,
}: TestimonialPreviewDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        overlayClassName="bg-[#0b4f8a]/35 backdrop-blur-sm"
        className="z-[60] w-full max-w-lg gap-0 overflow-hidden rounded-2xl border border-sky-100 p-0 sm:max-w-lg dark:border-slate-800"
      >
        <div className="border-b border-sky-100 bg-[linear-gradient(135deg,#0f2742_0%,#0b4f8a_55%,#176bce_100%)] px-6 py-5 text-white">
          <DialogHeader className="text-left">
            <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-sky-100/85 uppercase">
              Patient story preview
            </p>
            <DialogTitle className="font-heading text-xl font-bold text-white">
              {testimonial?.patientName ?? "Testimonial"}
            </DialogTitle>
            <DialogDescription className="text-sky-50/90">
              Card-style preview matching homepage and Patient Corner stories.
            </DialogDescription>
          </DialogHeader>
        </div>

        {testimonial ? (
          <div className="space-y-4 px-6 py-5">
            <div className="relative overflow-hidden rounded-2xl border border-sky-200/80 bg-[linear-gradient(165deg,#e8f4ff_0%,#f5faff_45%,#ffffff_100%)] p-5 shadow-[0_14px_36px_rgb(15_39_66/0.07)] dark:border-slate-700 dark:bg-slate-900">
              <Quote className="absolute top-4 right-4 size-8 text-sky-200 dark:text-slate-700" />
              <div className="flex items-center gap-3">
                <div className="relative size-12 overflow-hidden rounded-full border border-sky-100 bg-sky-50">
                  {testimonial.imageSrc ? (
                    <Image
                      src={testimonial.imageSrc}
                      alt={testimonial.patientName}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  ) : null}
                </div>
                <div>
                  <p className="font-heading font-semibold text-navy dark:text-slate-100">
                    {testimonial.patientName}
                  </p>
                  <p className="text-xs text-slate-500">{testimonial.treatment}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={
                      i < testimonial.rating
                        ? "size-3.5 fill-amber-400 text-amber-400"
                        : "size-3.5 text-slate-300"
                    }
                  />
                ))}
              </div>
              <blockquote className="font-heading mt-3 text-base leading-snug font-semibold text-navy dark:text-slate-100">
                “{testimonial.quote}”
              </blockquote>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <TestimonialStatusBadge status={testimonial.status} />
                {testimonial.featured ? (
                  <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[0.68rem] font-semibold tracking-wide text-sky-800 uppercase ring-1 ring-sky-200/80">
                    Featured
                  </span>
                ) : null}
                {testimonial.mediaType === "video" ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2.5 py-0.5 text-[0.68rem] font-semibold tracking-wide text-violet-800 uppercase ring-1 ring-violet-200/80">
                    <Video className="size-3" />
                    Video
                  </span>
                ) : null}
              </div>
              {testimonial.mediaType === "video" && testimonial.videoUrl ? (
                <p className="mt-3 truncate text-xs text-sky-700">
                  Video: {testimonial.videoUrl}
                </p>
              ) : null}
              <p className="mt-3 text-xs text-slate-400">
                Submitted {formatTestimonialDate(testimonial.submittedAt)}
              </p>
            </div>
          </div>
        ) : null}

        <div className="flex justify-end border-t border-sky-100 px-6 py-4 dark:border-slate-800">
          <Button
            type="button"
            variant="outline"
            className="rounded-full"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
