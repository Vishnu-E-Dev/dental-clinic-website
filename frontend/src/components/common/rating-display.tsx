import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type RatingDisplayProps = {
  value: number;
  max?: number;
  label?: string;
  className?: string;
};

export function RatingDisplay({
  value,
  max = 5,
  label,
  className,
}: RatingDisplayProps) {
  const clamped = Math.max(0, Math.min(value, max));

  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <div className="flex items-center gap-0.5" aria-hidden>
        {Array.from({ length: max }).map((_, index) => (
          <Star
            key={index}
            className={cn(
              "size-4",
              index < Math.round(clamped)
                ? "fill-warning text-warning"
                : "text-border",
            )}
          />
        ))}
      </div>
      <span className="text-small text-muted-foreground">
        {label ?? `${clamped.toFixed(1)} / ${max}`}
      </span>
      <span className="sr-only">
        Rating {clamped} out of {max}
      </span>
    </div>
  );
}
