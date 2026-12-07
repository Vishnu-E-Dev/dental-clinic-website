import { cn } from "@/lib/utils";

type DentalOrnamentProps = {
  className?: string;
};

/** Subtle tooth outline decoration — elegant, not cartoonish. */
export function DentalOrnament({ className }: DentalOrnamentProps) {
  return (
    <svg
      viewBox="0 0 64 80"
      fill="none"
      aria-hidden
      className={cn("text-primary/15", className)}
    >
      <path
        d="M32 6c10 0 18 7.5 18 18 0 8-2 14-4 22-1.5 6-2.5 14-5 20-2 4.5-5 8-9 8s-7-3.5-9-8c-2.5-6-3.5-14-5-20-2-8-4-14-4-22C14 13.5 22 6 32 6Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
