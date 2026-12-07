"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { NavLinkItem } from "@/types/navigation";
import { cn } from "@/lib/utils";
import { isRouteActive } from "@/lib/navigation";

type ServicesMegaMenuProps = {
  items: NavLinkItem[];
  pathname: string;
  onNavigate?: () => void;
};

export function ServicesMegaMenu({
  items,
  pathname,
  onNavigate,
}: ServicesMegaMenuProps) {
  const allServices = items[0];
  const treatments = items.slice(1);

  if (!allServices) {
    return null;
  }

  return (
    <div className="grid gap-0 md:grid-cols-[240px_1fr]">
      <div className="border-b border-border/70 bg-[linear-gradient(160deg,var(--dc-light-blue)_0%,#ffffff_72%)] p-6 md:border-r md:border-b-0">
        <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-secondary-foreground uppercase">
          Treatments
        </p>
        <Link
          href={allServices.href}
          onClick={onNavigate}
          className={cn(
            "group mt-4 inline-flex items-center gap-2 font-heading text-xl font-semibold tracking-tight text-primary transition-colors duration-200",
            isRouteActive(pathname, allServices.href) && "underline",
          )}
        >
          {allServices.label}
          <ArrowUpRight
            className="size-4 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </Link>
        <p className="text-small mt-3 max-w-[18ch] leading-relaxed text-muted-foreground">
          {allServices.description}
        </p>
      </div>

      <div className="grid gap-1 p-3 sm:grid-cols-2 xl:grid-cols-3 sm:p-4">
        {treatments.map((item) => {
          const active = isRouteActive(pathname, item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "rounded-xl border border-transparent p-3.5 transition-colors duration-200",
                active
                  ? "border-border/80 bg-surface-blue"
                  : "hover:bg-surface-muted",
              )}
            >
              <p className="text-small font-medium tracking-[0.01em] text-foreground">
                {item.label}
              </p>
              {item.description ? (
                <p className="text-caption mt-1.5 leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              ) : null}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
