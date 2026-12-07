import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

type PageBannerProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
};

export function PageBanner({
  eyebrow,
  title,
  description,
  actions,
  className,
}: PageBannerProps) {
  return (
    <div className={cn("border-b border-border bg-surface-blue", className)}>
      <Container className="section-y space-y-4">
        {eyebrow ? (
          <p className="text-caption font-medium tracking-[0.08em] text-secondary-foreground uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="text-h1 max-w-3xl">{title}</h1>
        {description ? (
          <p className="text-body-lg max-w-2xl text-muted-foreground">
            {description}
          </p>
        ) : null}
        {actions ? <div className="flex flex-wrap gap-3 pt-2">{actions}</div> : null}
      </Container>
    </div>
  );
}
