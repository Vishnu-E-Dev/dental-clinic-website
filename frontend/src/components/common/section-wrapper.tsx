import type { ComponentProps } from "react";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

type SectionWrapperProps = ComponentProps<"section"> & {
  contained?: boolean;
  tone?: "default" | "muted" | "blue";
};

export function SectionWrapper({
  className,
  contained = true,
  tone = "default",
  children,
  ...props
}: SectionWrapperProps) {
  return (
    <section
      className={cn(
        "section-y",
        tone === "muted" && "bg-surface-muted",
        tone === "blue" && "bg-surface-blue",
        className,
      )}
      {...props}
    >
      {contained ? <Container>{children}</Container> : children}
    </section>
  );
}
