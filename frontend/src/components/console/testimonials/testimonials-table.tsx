"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, Video } from "lucide-react";
import { TestimonialActionsMenu } from "@/components/console/testimonials/testimonial-actions-menu";
import { TestimonialStatusBadge } from "@/components/console/testimonials/testimonial-status-badge";
import { consoleRoutes } from "@/config/console-routes";
import { formatTestimonialDate } from "@/lib/console-testimonials";
import { cn } from "@/lib/utils";
import type { ConsoleTestimonial } from "@/types/console-testimonial";

type TestimonialsTableProps = {
  testimonials: ConsoleTestimonial[];
  loading?: boolean;
  onPreview: (item: ConsoleTestimonial) => void;
  onApprove: (item: ConsoleTestimonial) => void;
  onHide: (item: ConsoleTestimonial) => void;
  onDelete: (item: ConsoleTestimonial) => void;
};

export function TestimonialsTable({
  testimonials,
  loading,
  onPreview,
  onApprove,
  onHide,
  onDelete,
}: TestimonialsTableProps) {
  if (loading) {
    return (
      <div className="space-y-2 rounded-2xl border border-sky-100 bg-white p-4 dark:border-slate-800">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="flex animate-pulse items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-900/60"
          >
            <div className="size-10 rounded-full bg-slate-200 dark:bg-slate-800" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-3 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (testimonials.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-sky-200 bg-sky-50/40 px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900/40">
        <p className="font-heading text-lg font-semibold text-navy dark:text-slate-100">
          No testimonials found
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Adjust filters or add a patient story for the homepage and Patient
          Corner.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-sky-100 bg-white/90 dark:border-slate-800 dark:bg-slate-950/50">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-sky-100 bg-[#f5faff] text-[0.7rem] font-semibold tracking-[0.08em] text-slate-500 uppercase dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
            <tr>
              <th className="px-4 py-3">Patient</th>
              <th className="px-4 py-3">Rating</th>
              <th className="px-4 py-3">Review</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {testimonials.map((item, index) => (
              <tr
                key={item.id}
                className={cn(
                  "border-b border-sky-50 last:border-0 dark:border-slate-900",
                  index % 2 === 1 && "bg-sky-50/30 dark:bg-slate-900/30",
                )}
              >
                <td className="px-4 py-3">
                  <div className="flex min-w-[12rem] items-center gap-3">
                    <div className="relative size-10 shrink-0 overflow-hidden rounded-full border border-sky-100 bg-sky-50 dark:border-slate-700">
                      {item.imageSrc ? (
                        <Image
                          src={item.imageSrc}
                          alt={item.patientName}
                          fill
                          className="object-cover"
                          sizes="40px"
                        />
                      ) : null}
                      {item.mediaType === "video" ? (
                        <span className="absolute -right-0.5 -bottom-0.5 inline-flex size-4 items-center justify-center rounded-full bg-violet-600 text-white">
                          <Video className="size-2.5" />
                        </span>
                      ) : null}
                    </div>
                    <div className="min-w-0">
                      <Link
                        href={consoleRoutes.testimonialEdit(item.id)}
                        className="font-heading font-semibold text-navy hover:text-primary dark:text-slate-100"
                      >
                        {item.patientName}
                      </Link>
                      <p className="truncate text-xs text-slate-500">
                        {item.treatment}
                        {item.featured ? " · Featured" : ""}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={
                          i < item.rating
                            ? "size-3.5 fill-amber-400 text-amber-400"
                            : "size-3.5 text-slate-300"
                        }
                      />
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <p className="line-clamp-2 max-w-sm text-slate-600 dark:text-slate-300">
                    {item.quote}
                  </p>
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-slate-600 dark:text-slate-300">
                  {formatTestimonialDate(item.submittedAt)}
                </td>
                <td className="px-4 py-3">
                  <TestimonialStatusBadge status={item.status} />
                </td>
                <td className="px-4 py-3 text-right">
                  <TestimonialActionsMenu
                    testimonial={item}
                    onPreview={onPreview}
                    onApprove={onApprove}
                    onHide={onHide}
                    onDelete={onDelete}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
