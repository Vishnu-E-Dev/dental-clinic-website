"use client";

import { ConsoleSidebar } from "@/components/console/console-sidebar";
import { ConsoleTopbar } from "@/components/console/console-topbar";
import { cn } from "@/lib/utils";
import { useAdminUIStore } from "@/stores/adminUI.store";

export function useConsoleShell() {
  const openMobileNav = useAdminUIStore((s) => s.openMobileNav);
  const sidebarCollapsed = useAdminUIStore((s) => s.sidebarCollapsed);
  const toggleSidebarCollapsed = useAdminUIStore(
    (s) => s.toggleSidebarCollapsed,
  );

  return { openMobileNav, sidebarCollapsed, toggleSidebarCollapsed };
}

type ConsoleShellProps = {
  children: React.ReactNode;
  adminName?: string;
};

export function ConsoleShell({
  children,
  adminName = "Clinic Admin",
}: ConsoleShellProps) {
  const mobileNavOpen = useAdminUIStore((s) => s.mobileNavOpen);
  const setMobileNavOpen = useAdminUIStore((s) => s.setMobileNavOpen);
  const sidebarCollapsed = useAdminUIStore((s) => s.sidebarCollapsed);

  return (
    <div className="relative flex min-h-dvh bg-[linear-gradient(165deg,#f8fafc_0%,#eff6ff_42%,#f8fafc_100%)]">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgb(14_165_233/0.08),transparent_42%)]"
        aria-hidden
      />

      <div
        className={cn(
          "fixed inset-y-0 left-0 z-40 hidden transition-[width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:block",
          sidebarCollapsed ? "w-[5.25rem]" : "w-72",
        )}
      >
        <ConsoleSidebar collapsed={sidebarCollapsed} />
      </div>

      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          mobileNavOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <button
          type="button"
          aria-label="Close navigation"
          className={cn(
            "absolute inset-0 bg-navy/45 backdrop-blur-[2px] transition-opacity",
            mobileNavOpen ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setMobileNavOpen(false)}
        />
        <div
          className={cn(
            "absolute inset-y-0 left-0 w-[18.5rem] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
            mobileNavOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <ConsoleSidebar onNavigate={() => setMobileNavOpen(false)} />
        </div>
      </div>

      <div
        className={cn(
          "relative flex min-w-0 flex-1 flex-col transition-[padding] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          sidebarCollapsed ? "lg:pl-[5.25rem]" : "lg:pl-72",
        )}
      >
        <ConsoleTopbar adminName={adminName} />
        <main className="flex-1 px-4 py-5 md:px-6 md:py-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
