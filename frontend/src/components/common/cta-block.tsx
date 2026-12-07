import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CtaBlockProps = {
  title: string;
  description?: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  className?: string;
};

export function CtaBlock({
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  className,
}: CtaBlockProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-navy px-6 py-8 text-white shadow-sm md:px-10 md:py-10",
        className,
      )}
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
            {title}
          </h2>
          {description ? (
            <p className="text-body text-white/80">{description}</p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            render={<Link href={primaryHref} />}
            className="bg-white text-primary hover:bg-surface-blue"
          >
            {primaryLabel}
          </Button>
          {secondaryLabel && secondaryHref ? (
            <Button
              variant="outline"
              render={<Link href={secondaryHref} />}
              className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              {secondaryLabel}
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
