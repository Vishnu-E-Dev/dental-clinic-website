import { cn } from "@/lib/utils";

export function DoctorProfileCardSkeleton({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-[0.9rem] border border-sky-200/80 bg-white shadow-[0_14px_36px_rgb(15_39_66/0.07)]",
        className,
      )}
      aria-hidden
    >
      <div
        className={cn(
          "animate-pulse bg-slate-200/80",
          compact ? "h-[12rem]" : "h-[13.5rem] sm:h-[14.5rem]",
        )}
      />
      <div className="flex flex-1 flex-col gap-3 border-t border-sky-100/90 px-4 py-4 sm:px-5 sm:py-5">
        <div className="h-3 w-24 animate-pulse rounded bg-slate-200/80" />
        <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200/80" />
        <div className="h-3 w-full animate-pulse rounded bg-slate-100" />
        <div className="mt-auto grid grid-cols-2 gap-2 pt-2">
          <div className="h-9 animate-pulse rounded-md bg-slate-100" />
          <div className="h-9 animate-pulse rounded-md bg-slate-100" />
        </div>
      </div>
    </article>
  );
}