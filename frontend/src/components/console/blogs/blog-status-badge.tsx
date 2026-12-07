import { cn } from "@/lib/utils";
import {
  BLOG_STATUS_LABELS,
  type BlogStatus,
} from "@/types/console-blog";

const styles: Record<BlogStatus, string> = {
  published:
    "bg-emerald-50 text-emerald-800 ring-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-200 dark:ring-emerald-800/60",
  draft:
    "bg-amber-50 text-amber-800 ring-amber-200/80 dark:bg-amber-950/40 dark:text-amber-200 dark:ring-amber-800/60",
  archived:
    "bg-slate-100 text-slate-600 ring-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700",
};

export function BlogStatusBadge({
  status,
  className,
}: {
  status: BlogStatus;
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
      {BLOG_STATUS_LABELS[status]}
    </span>
  );
}
