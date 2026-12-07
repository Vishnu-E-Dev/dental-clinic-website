"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { Mail, Phone, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BrandLogo } from "@/components/common/brand-logo";
import { AppointmentCta } from "@/components/cards/appointment-cta";
import { NavCaret } from "@/components/layout/header/nav-caret";
import { navMobileItemClassName } from "@/components/layout/header/nav-styles";
import { Separator } from "@/components/ui/separator";
import { brandConfig } from "@/config/brand";
import { primaryNavigation } from "@/config/navigation";
import { useLockedBody } from "@/hooks/use-locked-body";
import { isGroupActive, isRouteActive } from "@/lib/navigation";
import { isNavGroup } from "@/types/navigation";
import { cn } from "@/lib/utils";

type MobileNavProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pathname: string;
};

export function MobileNav({ open, onOpenChange, pathname }: MobileNavProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const reduceMotion = useReducedMotion();

  useLockedBody(open);

  useEffect(() => {
    if (!open) return;

    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onOpenChange(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setExpandedId(null);
    }
    onOpenChange(nextOpen);
  };

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <motion.button
            type="button"
            className="absolute inset-0 bg-navy/45 backdrop-blur-[2px]"
            aria-label="Close navigation overlay"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => handleOpenChange(false)}
          />
          <motion.div
            className="absolute inset-y-0 right-0 flex w-full max-w-[min(100%,24rem)] flex-col bg-background shadow-[0_0_60px_rgb(15_23_42/0.18)]"
            initial={reduceMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduceMotion ? undefined : { x: "100%" }}
            transition={{
              type: "tween",
              duration: reduceMotion ? 0 : 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="flex items-center justify-between border-b border-border/80 px-4 py-3.5 sm:px-5 sm:py-4">
              <div id={titleId} className="min-w-0">
                <BrandLogo
                  variant="wordmark"
                  className="[&_img]:h-9 [&_img]:w-9 [&_p]:text-base"
                />
              </div>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close menu"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-surface-muted"
                onClick={() => handleOpenChange(false)}
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-3 py-4 sm:px-4 sm:py-5">
              <ul className="space-y-1">
                {primaryNavigation.map((item) => {
                  if (!isNavGroup(item)) {
                    const active = isRouteActive(pathname, item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => handleOpenChange(false)}
                          className={cn(
                            navMobileItemClassName,
                            "block rounded-xl px-3.5 py-3.5 transition-colors",
                            active
                              ? "bg-surface-blue text-primary"
                              : "hover:bg-surface-muted",
                          )}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  }

                  const expanded = expandedId === item.id;
                  const active = isGroupActive(
                    pathname,
                    item.children.map((child) => child.href),
                  );

                  return (
                    <li
                      key={item.id}
                      className="overflow-hidden rounded-xl border border-border/80"
                    >
                      <button
                        type="button"
                        className={cn(
                          navMobileItemClassName,
                          "flex min-h-11 w-full items-center justify-between px-3.5 py-3.5 text-left",
                          active && "text-primary",
                        )}
                        aria-expanded={expanded}
                        onClick={() =>
                          setExpandedId(expanded ? null : item.id)
                        }
                      >
                        {item.label}
                        <NavCaret open={expanded} />
                      </button>
                      <AnimatePresence initial={false}>
                        {expanded ? (
                          <motion.ul
                            className="space-y-0.5 overflow-hidden border-t border-border/80 bg-surface-muted/40 px-2 py-2"
                            initial={
                              reduceMotion ? false : { height: 0, opacity: 0 }
                            }
                            animate={{ height: "auto", opacity: 1 }}
                            exit={
                              reduceMotion
                                ? undefined
                                : { height: 0, opacity: 0 }
                            }
                            transition={{
                              duration: 0.22,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          >
                            {item.children.map((child) => {
                              const childActive = isRouteActive(
                                pathname,
                                child.href,
                              );
                              return (
                                <li key={child.href}>
                                  <Link
                                    href={child.href}
                                    aria-current={
                                      childActive ? "page" : undefined
                                    }
                                    onClick={() => handleOpenChange(false)}
                                    className={cn(
                                      "block rounded-lg px-3 py-2.5 text-sm transition-colors",
                                      childActive
                                        ? "bg-background text-primary shadow-xs"
                                        : "hover:bg-background/80",
                                    )}
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              );
                            })}
                          </motion.ul>
                        ) : null}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>

              <Separator className="my-6" />

              <div className="space-y-3 px-1">
                <a
                  href={brandConfig.contact.phoneHref}
                  className="flex min-h-11 items-center gap-3 text-small text-foreground/85 transition-colors hover:text-primary"
                >
                  <Phone className="size-4 text-primary" aria-hidden />
                  {brandConfig.contact.phoneDisplay}
                </a>
                <a
                  href={brandConfig.contact.emailHref}
                  className="flex min-h-11 items-center gap-3 text-small text-foreground/85 transition-colors hover:text-primary"
                >
                  <Mail className="size-4 text-primary" aria-hidden />
                  {brandConfig.contact.emailDisplay}
                </a>
                <p className="text-caption pl-7 text-muted-foreground">
                  {brandConfig.hours.display}
                </p>
              </div>
            </div>

            <div className="border-t border-border/80 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <div onClick={() => handleOpenChange(false)}>
                <AppointmentCta fullWidth className="min-h-11 rounded-lg shadow-sm" />
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
