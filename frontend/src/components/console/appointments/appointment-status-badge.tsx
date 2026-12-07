import { cn } from "@/lib/utils";
import type { AppointmentStatus } from "@/types/console-appointment";

const styles: Record<AppointmentStatus, string> = {
  pending: "bg-amber-50 text-amber-800 ring-amber-200/80",
  confirmed: "bg-sky-50 text-sky-800 ring-sky-200/80",
  completed: "bg-emerald-50 text-emerald-800 ring-emerald-200/80",
  cancelled: "bg-red-50 text-red-700 ring-red-200/80",
  rescheduled: "bg-violet-50 text-violet-800 ring-violet-200/80",
  no_show: "bg-slate-100 text-slate-600 ring-slate-200/80",
};

const labels: Record<AppointmentStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
  rescheduled: "Rescheduled",
  no_show: "No show",
};

export function AppointmentStatusBadge({
  status,
  className,
}: {
  status: AppointmentStatus;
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
      {labels[status]}
    </span>
  );
}