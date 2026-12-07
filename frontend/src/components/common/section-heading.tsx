import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  titleId?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  titleId,
  description,
  align = "left",
  className,
  children,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex max-w-3xl flex-col gap-3",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="text-caption font-medium tracking-[0.08em] text-secondary-foreground uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 id={titleId} className="text-h2">
        {title}
      </h2>
      {description ? (
        <p className="text-body-lg text-muted-foreground">{description}</p>
      ) : null}
      {children}
    </div>
  );
}
