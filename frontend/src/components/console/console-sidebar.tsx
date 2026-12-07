"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { BrandLogo } from "@/components/common/brand-logo";
import { Badge } from "@/components/ui/badge";
import { consoleNavigation } from "@/config/console-navigation";
import { consoleRoutes } from "@/config/console-routes";
import { routes } from "@/config/routes";
import { fetchAdminDoctors } from "@/lib/doctors-admin-api";
import { writeDoctorsListCache } from "@/lib/doctors-cache";
import { queryKeys } from "@/lib/queryKeys";
import { cn } from "@/lib/utils";

type ConsoleSidebarProps = {
  collapsed?: boolean;
  onNavigate?: () => void;
};

function isActive(pathname: string, href: string) {
  if (href === consoleRoutes.dashboard) {
    return pathname === href || pathname === consoleRoutes.root;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function ConsoleSidebar({
  collapsed = false,
  onNavigate,
}: ConsoleSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full flex-col border-r border-white/10 bg-[linear-gradient(180deg,#0f2742_0%,#0b4f8a_58%,#176bce_100%)] text-white shadow-[0_20px_50px_rgb(15_39_66/0.22)]">
      <div
        className={cn(
          "border-b border-white/10 px-4 py-5",
          collapsed && "px-3",
        )}
      >
        <Link
          href={consoleRoutes.dashboard}
          onClick={onNavigate}
          className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/50"
        >
          {collapsed ? (
            <BrandLogo variant="mark" className="mx-auto brightness-0 invert" />
          ) : (
            <div>
              <BrandLogo
                variant="lockup"
                className="[&_p]:text-white [&_p:last-child]:text-sky-100/80"
              />
              <p className="mt-3 text-[0.68rem] font-semibold tracking-[0.16em] text-sky-100/80 uppercase">
                Clinic Console
              </p>
            </div>
          )}
        </Link>
      </div>

      <nav
        aria-label="Console"
        className="flex-1 space-y-5 overflow-y-auto px-3 py-5"
      >
        {consoleNavigation.map((section) => (
          <div key={section.label}>
            {!collapsed ? (
              <p className="mb-2 px-3 text-[0.65rem] font-semibold tracking-[0.14em] text-sky-100/70 uppercase">
                {section.label}
              </p>
            ) : null}
            <ul className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(pathname, item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.soon ? consoleRoutes.dashboard : item.href}
                      onClick={onNavigate}
                      title={collapsed ? item.label : undefined}
                      className={cn(
                        "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                        active
                          ? "bg-white/15 text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]"
                          : "text-sky-50/85 hover:bg-white/10 hover:text-white",
                        collapsed && "justify-center px-2",
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors",
                          active
                            ? "bg-sky-400/25 text-white"
                            : "bg-white/5 text-sky-100 group-hover:bg-white/10",
                        )}
                      >
                        <Icon className="size-4" aria-hidden />
                      </span>
                      {!collapsed ? (
                        <>
                          <span className="flex-1 truncate">{item.label}</span>
                          {item.soon ? (
                            <Badge className="h-5 border-0 bg-white/10 px-1.5 text-[0.6rem] text-sky-50">
                              Soon
                            </Badge>
                          ) : null}
                        </>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {!collapsed ? (
        <div className="border-t border-white/10 px-4 py-4">
          <Link
            href={routes.home}
            onClick={onNavigate}
            className="text-sm text-sky-100/80 transition-colors hover:text-white"
          >
            ← View public website
          </Link>
        </div>
      ) : null}
    </aside>
  );
}
