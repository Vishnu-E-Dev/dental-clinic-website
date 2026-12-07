"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ServicesMegaMenu } from "@/components/layout/header/services-mega-menu";
import { NavCaret } from "@/components/layout/header/nav-caret";
import { NavLink } from "@/components/layout/header/nav-link";
import { navItemClassName } from "@/components/layout/header/nav-styles";
import { primaryNavigation } from "@/config/navigation";
import { dropdownPanelVariants } from "@/lib/motion";
import { isGroupActive, isRouteActive } from "@/lib/navigation";
import { isNavGroup } from "@/types/navigation";
import { cn } from "@/lib/utils";

type DesktopNavProps = {
  pathname: string;
};

export function DesktopNav({ pathname }: DesktopNavProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const baseId = useId();
  const reduceMotion = useReducedMotion();

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMenu = (id: string) => {
    clearCloseTimer();
    setOpenId(id);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpenId(null), 140);
  };

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpenId(null);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenId(null);
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      clearCloseTimer();
    };
  }, []);

  return (
    <nav
      ref={navRef}
      aria-label="Primary"
      className="hidden shrink-0 items-center gap-0 whitespace-nowrap xl:flex"
    >
      {primaryNavigation.map((item) => {
        if (!isNavGroup(item)) {
          return (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              pathname={pathname}
            />
          );
        }

        const panelId = `${baseId}-${item.id}`;
        const open = openId === item.id;
        const active = isGroupActive(
          pathname,
          item.children.map((child) => child.href),
        );

        return (
          <div
            key={item.id}
            className="relative"
            onMouseEnter={() => openMenu(item.id)}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              className={cn(
                navItemClassName,
                "gap-1.5 hover:text-primary",
                (active || open) && "is-active text-primary",
              )}
              aria-expanded={open}
              aria-controls={panelId}
              aria-haspopup="true"
              onClick={() => setOpenId(open ? null : item.id)}
              onFocus={() => openMenu(item.id)}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown") {
                  event.preventDefault();
                  openMenu(item.id);
                }
              }}
            >
              {item.label}
              <NavCaret open={open} />
            </button>

            <AnimatePresence>
              {open ? (
                <div
                  className={cn(
                    "absolute top-full z-50 pt-3",
                    item.mega
                      ? "left-1/2 w-[min(920px,calc(100vw-3rem))] -translate-x-1/2"
                      : "left-0 min-w-[17.5rem]",
                  )}
                  onMouseEnter={() => openMenu(item.id)}
                  onMouseLeave={scheduleClose}
                >
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-label={`${item.label} menu`}
                    initial={reduceMotion ? false : "hidden"}
                    animate="visible"
                    exit={reduceMotion ? undefined : "exit"}
                    variants={
                      reduceMotion ? undefined : dropdownPanelVariants
                    }
                    className="overflow-hidden rounded-2xl border border-border/80 bg-background shadow-[0_18px_50px_rgb(15_23_42/0.12)] ring-1 ring-black/5"
                  >
                    {item.mega ? (
                      <ServicesMegaMenu
                        items={item.children}
                        pathname={pathname}
                        onNavigate={() => setOpenId(null)}
                      />
                    ) : (
                      <ul className="max-h-[min(70vh,34rem)] overflow-y-auto p-2.5">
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
                                onClick={() => setOpenId(null)}
                                className={cn(
                                  "block rounded-xl px-3.5 py-3 transition-colors duration-200",
                                  childActive
                                    ? "bg-surface-blue text-primary"
                                    : "hover:bg-surface-muted",
                                )}
                              >
                                <span className="font-heading text-small font-semibold tracking-[0.02em]">
                                  {child.label}
                                </span>
                                {child.description ? (
                                  <span className="text-caption mt-1 block leading-relaxed text-muted-foreground">
                                    {child.description}
                                  </span>
                                ) : null}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </motion.div>
                </div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </nav>
  );
}
