"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

function shouldOpenUp(trigger: HTMLElement, menuHeight: number) {
  const rect = trigger.getBoundingClientRect();
  const spaceBelow = window.innerHeight - rect.bottom;
  const spaceAbove = rect.top;
  const needed = menuHeight + 8;

  if (rect.bottom + menuHeight > window.innerHeight - 8) {
    return spaceAbove >= needed || spaceAbove > spaceBelow;
  }
  if (spaceBelow < needed) {
    return spaceAbove >= needed || spaceAbove > spaceBelow;
  }
  return false;
}

type Coords = {
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
};

type ConsoleRowActionsMenuProps = {
  ariaLabel: string;
  align?: "left" | "right";
  menuOpensUp?: boolean;
  estimatedHeight?: number;
  widthClassName?: string;
  children: ReactNode;
};

export function ConsoleRowActionsMenu({
  ariaLabel,
  align = "right",
  menuOpensUp,
  estimatedHeight = 188,
  widthClassName = "w-48",
  children,
}: ConsoleRowActionsMenuProps) {
  const [open, setOpen] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const [coords, setCoords] = useState<Coords>({});
  const [mounted, setMounted] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useLayoutEffect(() => {
    if (!open || !rootRef.current) return;

    function place() {
      const trigger = rootRef.current;
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      const menuHeight = menuRef.current?.offsetHeight ?? estimatedHeight;
      const up =
        menuOpensUp === true || shouldOpenUp(trigger, menuHeight);
      setOpenUp(up);
      setCoords(
        align === "right"
          ? {
              top: up ? undefined : rect.bottom,
              bottom: up ? window.innerHeight - rect.top : undefined,
              right: window.innerWidth - rect.right,
            }
          : {
              top: up ? undefined : rect.bottom,
              bottom: up ? window.innerHeight - rect.top : undefined,
              left: rect.left,
            },
      );
    }

    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, align, estimatedHeight, menuOpensUp]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (rootRef.current?.contains(target)) return;
      if (menuRef.current?.contains(target)) return;
      setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function toggleOpen() {
    if (!open && rootRef.current) {
      const trigger = rootRef.current;
      const rect = trigger.getBoundingClientRect();
      const up =
        menuOpensUp === true || shouldOpenUp(trigger, estimatedHeight);
      setOpenUp(up);
      setCoords(
        align === "right"
          ? {
              top: up ? undefined : rect.bottom,
              bottom: up ? window.innerHeight - rect.top : undefined,
              right: window.innerWidth - rect.right,
            }
          : {
              top: up ? undefined : rect.bottom,
              bottom: up ? window.innerHeight - rect.top : undefined,
              left: rect.left,
            },
      );
    }
    setOpen((value) => !value);
  }

  const menu = open ? (
    <div
      ref={menuRef}
      role="menu"
      style={{
        position: "fixed",
        top: coords.top,
        bottom: coords.bottom,
        left: coords.left,
        right: coords.right,
      }}
      className={cn("z-[120]", widthClassName)}
    >
      {!openUp ? (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute -top-[6px] z-10 size-3 rotate-45 border border-sky-100 border-b-0 border-r-0 bg-white dark:border-slate-700 dark:bg-slate-950",
            align === "right" ? "right-2.5" : "left-2.5",
          )}
        />
      ) : (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute -bottom-[6px] z-10 size-3 rotate-45 border border-sky-100 border-l-0 border-t-0 bg-white dark:border-slate-700 dark:bg-slate-950",
            align === "right" ? "right-2.5" : "left-2.5",
          )}
        />
      )}
      <div
        className="overflow-hidden rounded-lg border border-sky-100 bg-white py-1 shadow-[0_14px_32px_rgb(15_39_66/0.12)] dark:border-slate-700 dark:bg-slate-950 dark:shadow-none"
        onClick={() => setOpen(false)}
      >
        {children}
      </div>
    </div>
  ) : null;

  return (
    <div ref={rootRef} className="relative">
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        className="text-muted-foreground"
        aria-label={ariaLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={toggleOpen}
      >
        <MoreHorizontal className="size-4" />
      </Button>
      {mounted && menu ? createPortal(menu, document.body) : null}
    </div>
  );
}

export function RowMenuLink({
  href,
  icon: Icon,
  label,
  onClick,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      role="menuitem"
      onClick={onClick}
      className="flex items-center gap-2.5 px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-sky-50 hover:text-[#0b4f8a]"
    >
      <Icon className="size-3.5" />
      {label}
    </Link>
  );
}

export function RowMenuButton({
  icon: Icon,
  label,
  onClick,
  tone = "default",
}: {
  icon?: LucideIcon;
  label: string;
  onClick: () => void;
  tone?: "default" | "warning" | "destructive";
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm transition-colors",
        tone === "destructive" &&
          "text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40",
        tone === "warning" &&
          "text-orange-700 hover:bg-orange-50 dark:text-orange-300 dark:hover:bg-orange-950/40",
        tone === "default" &&
          "text-slate-700 hover:bg-sky-50 hover:text-[#0b4f8a] dark:text-slate-200 dark:hover:bg-slate-800",
      )}
    >
      {Icon ? <Icon className="size-3.5 shrink-0" /> : null}
      {label}
    </button>
  );
}

export function RowMenuDivider() {
  return <div className="my-1 border-t border-slate-100 dark:border-slate-800" />;
}
