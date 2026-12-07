"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth/auth-provider";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Bell,
  ChevronDown,
  ChevronRight,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  UserRound,
} from "lucide-react";
import { useConsoleShell } from "@/components/console/console-shell";
import { ConsolePageToolbarSlot } from "@/components/console/console-page-toolbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { consoleNavigation } from "@/config/console-navigation";
import { consoleRoutes } from "@/config/console-routes";
import { useDashboardQuery } from "@/hooks/use-dashboard-queries";
import { cn } from "@/lib/utils";
import { useDashboardUIStore } from "@/stores/dashboardUI.store";

function useConsoleBreadcrumb() {
  const pathname = usePathname();
  const items = consoleNavigation.flatMap((section) => section.items);
  const current =
    items.find((item) => item.href === pathname) ??
    items
      .filter((item) => item.href !== consoleRoutes.dashboard)
      .find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));

  const crumbs = [
    { label: "Console", href: consoleRoutes.dashboard },
    {
      label: current?.label ?? "Dashboard",
      href: current?.href ?? consoleRoutes.dashboard,
    },
  ];

  if (pathname === consoleRoutes.doctorsNew) {
    crumbs.push({ label: "Add Doctor", href: pathname });
  } else if (pathname === consoleRoutes.patientsAdd) {
    crumbs.push({ label: "Add Patient", href: pathname });
  } else if (
    pathname.startsWith(`${consoleRoutes.patients}/`) &&
    pathname !== consoleRoutes.patientsAdd
  ) {
    crumbs.push({ label: "Patient Details", href: pathname });
  } else if (pathname === consoleRoutes.appointmentsAdd) {
    crumbs.push({ label: "Add Appointment", href: pathname });
  } else if (pathname.match(/^\/admin\/doctors\/[^/]+\/edit$/)) {
    crumbs.push({ label: "Edit Doctor", href: pathname });
  } else if (
    pathname.startsWith(`${consoleRoutes.doctors}/`) &&
    pathname !== consoleRoutes.doctorsNew
  ) {
    crumbs.push({ label: "Doctor Details", href: pathname });
  }

  return crumbs;
}

type ConsoleTopbarProps = {
  adminName: string;
};

export function ConsoleTopbar({ adminName }: ConsoleTopbarProps) {
  const { logout } = useAuth();
  const { openMobileNav, sidebarCollapsed, toggleSidebarCollapsed } =
    useConsoleShell();
  const breadcrumbs = useConsoleBreadcrumb();
  const range = useDashboardUIStore((s) => s.range);
  const dashboardQuery = useDashboardQuery(range);
  const notifications = dashboardQuery.data?.notifications ?? [];
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (!notifRef.current?.contains(target)) setNotifOpen(false);
      if (!profileRef.current?.contains(target)) setProfileOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setNotifOpen(false);
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const initials = adminName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  return (
    <header className="sticky top-0 z-20 border-b border-sky-100/80 bg-white/75 backdrop-blur-xl">
      <div className="flex flex-wrap items-center gap-3 px-4 py-3 md:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            className="lg:hidden"
            onClick={openMobileNav}
            aria-label="Open navigation"
          >
            <Menu className="size-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="hidden text-muted-foreground lg:inline-flex"
            onClick={toggleSidebarCollapsed}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="size-4" />
            ) : (
              <PanelLeftClose className="size-4" />
            )}
          </Button>
        </div>

        <div className="relative min-w-0 flex-1 md:max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            type="search"
            placeholder="Search appointments, patients, doctors…"
            className="h-11 rounded-xl border-sky-100 bg-white/90 pl-10 shadow-xs"
            aria-label="Global search"
          />
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="relative" ref={notifRef}>
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              className="relative rounded-xl"
              aria-label="Notifications"
              aria-expanded={notifOpen}
              onClick={() => {
                setNotifOpen((open) => !open);
                setProfileOpen(false);
              }}
            >
              <Bell className="size-4" />
              {notifications.length > 0 ? (
                <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-accent text-[0.6rem] font-semibold text-white">
                  {notifications.length}
                </span>
              ) : null}
            </Button>
            <div
              className={cn(
                "absolute right-0 mt-2 w-80 origin-top-right rounded-2xl border border-sky-100 bg-white p-2 shadow-lg transition-all dark:border-slate-800 dark:bg-slate-950",
                notifOpen
                  ? "pointer-events-auto scale-100 opacity-100"
                  : "pointer-events-none scale-95 opacity-0",
              )}
            >
              <p className="px-3 py-2 text-xs font-semibold tracking-[0.08em] text-muted-foreground uppercase">
                Notifications
              </p>
              {notifications.length === 0 ? (
                <p className="px-3 py-4 text-sm text-muted-foreground">
                  No alerts right now.
                </p>
              ) : (
                <ul className="space-y-1">
                  {notifications.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={item.href || consoleRoutes.dashboard}
                        className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-surface-blue dark:hover:bg-slate-900"
                        onClick={() => setNotifOpen(false)}
                      >
                        <p className="text-sm font-medium text-foreground">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {item.time}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="relative" ref={profileRef}>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-xl border border-sky-100 bg-white px-2.5 py-1.5 shadow-xs transition-colors hover:bg-surface-blue"
              aria-expanded={profileOpen}
              onClick={() => {
                setProfileOpen((open) => !open);
                setNotifOpen(false);
              }}
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#0b4f8a,#0ea5e9)] text-xs font-semibold text-white">
                {initials || "CA"}
              </span>
              <span className="hidden text-left sm:block">
                <span className="block text-sm font-semibold text-foreground">
                  {adminName}
                </span>
                <span className="block text-xs text-muted-foreground">
                  Clinic Admin
                </span>
              </span>
              <ChevronDown className="size-4 text-muted-foreground" aria-hidden />
            </button>
            <div
              className={cn(
                "absolute right-0 mt-2 w-56 origin-top-right rounded-2xl border border-sky-100 bg-white p-2 shadow-lg transition-all",
                profileOpen
                  ? "pointer-events-auto scale-100 opacity-100"
                  : "pointer-events-none scale-95 opacity-0",
              )}
            >
              <Link
                href={consoleRoutes.settings}
                className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm hover:bg-surface-blue"
                onClick={() => setProfileOpen(false)}
              >
                <UserRound className="size-4 text-primary" aria-hidden />
                Profile
              </Link>
              <Link
                href={consoleRoutes.settings}
                className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm hover:bg-surface-blue"
                onClick={() => setProfileOpen(false)}
              >
                <Settings className="size-4 text-primary" aria-hidden />
                Settings
              </Link>
              <button
                type="button"
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-destructive hover:bg-red-50"
                onClick={() => {
                  setProfileOpen(false);
                  void logout();
                }}
              >
                <LogOut className="size-4" aria-hidden />
                Sign out
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-sky-50 px-4 py-2.5 md:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5"
        >
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            return (
              <span
                key={crumb.href + crumb.label}
                className="flex items-center gap-1.5"
              >
                {index > 0 ? (
                  <ChevronRight
                    className="size-3.5 text-muted-foreground/70"
                    aria-hidden
                  />
                ) : null}
                {isLast ? (
                  <span
                    className="text-sm font-semibold text-[#0b4f8a]"
                    aria-current="page"
                  >
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {crumb.label}
                  </Link>
                )}
              </span>
            );
          })}
        </nav>
        <ConsolePageToolbarSlot className="flex flex-wrap items-center justify-end gap-2" />
      </div>
    </header>
  );
}
