import Link from "next/link";
import { CheckCircle2, FileText, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function DoctorActiveBadge({ active }: { active: boolean }) {
  return (
    <Badge
      className={cn(
        "border-0 font-medium",
        active
          ? "bg-emerald-50 text-emerald-700"
          : "bg-orange-100 text-orange-700",
      )}
    >
      {active ? "Active" : "Inactive"}
    </Badge>
  );
}

export function DoctorAvailabilityBadge({ available }: { available: boolean }) {
  return (
    <Badge
      className={cn(
        "border-0 font-medium",
        available
          ? "bg-sky-50 text-sky-700"
          : "bg-amber-50 text-amber-700",
      )}
    >
      {available ? "Available" : "Unavailable"}
    </Badge>
  );
}

export function DoctorPublishBadge({
  status,
  className,
}: {
  status: "draft" | "published";
  className?: string;
}) {
  const isPublished = status === "published";

  return (
    <Badge
      className={cn(
        "gap-1.5 border font-semibold shadow-sm",
        isPublished
          ? "border-indigo-200/80 bg-[linear-gradient(135deg,#eef2ff_0%,#e0e7ff_100%)] text-indigo-800"
          : "border-amber-200/90 bg-[linear-gradient(135deg,#fffbeb_0%,#ffedd5_55%,#fef3c7_100%)] text-amber-900 shadow-[0_2px_10px_rgb(251_191_36/0.18)]",
        className,
      )}
    >
      {isPublished ? (
        <CheckCircle2 className="size-3.5 shrink-0 text-indigo-600" />
      ) : (
        <FileText className="size-3.5 shrink-0 text-amber-700" />
      )}
      {isPublished ? "Published" : "Draft"}
    </Badge>
  );
}

export function DoctorDraftNotice({
  doctorName,
  editHref,
  className,
}: {
  doctorName: string;
  editHref: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-amber-200/70 bg-[linear-gradient(135deg,#fffbeb_0%,#fff7ed_42%,#ffffff_100%)] p-5 shadow-[0_14px_40px_rgb(251_191_36/0.12)] md:p-6",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 -right-8 size-32 rounded-full bg-amber-200/40 blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-12 left-0 size-28 rounded-full bg-orange-100/60 blur-2xl"
      />
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#fbbf24_0%,#f59e0b_100%)] text-white shadow-[0_8px_20px_rgb(245_158_11/0.35)] ring-4 ring-white">
            <Sparkles className="size-5" />
          </span>
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-amber-800/80 uppercase">
              Draft profile
            </p>
            <h2 className="font-heading mt-1 text-lg font-bold text-[#0f2742]">
              {doctorName} is not live on the website yet
            </h2>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-amber-950/70">
              Finish required fields, add a photo if publishing, and save as
              published when you are ready for patients to see this doctor.
            </p>
          </div>
        </div>
        <Link
          href={editHref}
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#3b82f6_0%,#176bce_55%,#0b4f8a_100%)] px-5 text-sm font-semibold text-white shadow-[0_8px_18px_rgb(23_107_206/0.28)] transition-all hover:brightness-105"
        >
          Continue editing
        </Link>
      </div>
    </div>
  );
}
