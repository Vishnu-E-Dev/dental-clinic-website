import { cn } from "@/lib/utils";
import {
  TESTIMONIAL_STATUS_LABELS,
  type TestimonialStatus,
} from "@/types/console-testimonial";

const styles: Record<TestimonialStatus, string> = {
  published:
    "bg-emerald-50 text-emerald-800 ring-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-200 dark:ring-emerald-800/60",
  pending:
    "bg-amber-50 text-amber-800 ring-amber-200/80 dark:bg-amber-950/40 dark:text-amber-200 dark:ring-amber-800/60",
  hidden:
    "bg-slate-100 text-slate-600 ring-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700",
};

export function TestimonialStatusBadge({
  status,
  className,
}: {
  status: TestimonialStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.68rem] font-semibold tracking-wide uppercase ring-1 ring-inset",
        styles[status],
        className,
      )}
    >
      {TESTIMONIAL_STATUS_LABELS[status]}
    </span>
  );
}
