import Image from "next/image";
import { brandConfig } from "@/config/brand";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  variant?: "mark" | "wordmark" | "lockup";
  className?: string;
  priority?: boolean;
};

export function BrandLogo({
  variant = "lockup",
  className,
  priority = false,
}: BrandLogoProps) {
  if (variant === "mark") {
    return (
      <Image
        src={brandConfig.logo.mark}
        alt={brandConfig.logo.alt}
        width={40}
        height={40}
        priority={priority}
        className={cn("h-10 w-10", className)}
      />
    );
  }

  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 text-primary",
        className,
      )}
    >
      <Image
        src={brandConfig.logo.mark}
        alt=""
        width={40}
        height={40}
        priority={priority}
        className="h-10 w-10 shrink-0"
        aria-hidden
      />
      <div className="min-w-0">
        <p className="font-heading text-[1.125rem] leading-none font-bold tracking-[-0.02em] md:text-[1.25rem]">
          {brandConfig.shortName}
        </p>
        {variant === "lockup" ? (
          <p className="mt-1.5 text-[0.6875rem] tracking-[0.04em] text-muted-foreground">
            {brandConfig.tagline}
          </p>
        ) : null}
      </div>
    </div>
  );
}
