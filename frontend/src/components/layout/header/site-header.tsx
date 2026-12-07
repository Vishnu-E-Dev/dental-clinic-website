"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { BrandLogo } from "@/components/common/brand-logo";
import { AppointmentCta } from "@/components/cards/appointment-cta";
import { DesktopNav } from "@/components/layout/header/desktop-nav";
import { MobileNav } from "@/components/layout/header/mobile-nav";
import { TopBar } from "@/components/layout/header/top-bar";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useWebsiteNavUi } from "@/stores/websiteUI.store";

/**
 * Shared site header — same structure, position, and chrome on every page.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const { mobileNavOpen, setMobileNavOpen } = useWebsiteNavUi();
  const [elevated, setElevated] = useState(false);

  useEffect(() => {
    const onScroll = () => setElevated(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change without remounting the header.
  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname, setMobileNavOpen]);

  return (
    <>
      <header
        className={cn(
          "dc-site-header sticky top-0 z-40 border-b bg-background transition-[border-color,box-shadow] duration-300",
          elevated
            ? "border-border/80 shadow-[0_8px_30px_rgb(15_23_42/0.06)]"
            : "border-border/60 shadow-none",
        )}
      >
        <TopBar />
        <Container className="dc-site-header-main flex h-[var(--header-main-h)] items-center justify-between gap-3 sm:gap-4 xl:gap-5">
          <Link
            href="/"
            className="min-w-0 shrink transition-opacity duration-200 hover:opacity-90"
            aria-label="DentalCare Clinic home"
          >
            <BrandLogo
              variant="wordmark"
              priority
              className="max-w-none gap-2.5 [&_img]:h-9 [&_img]:w-9 sm:gap-3 sm:[&_img]:h-10 sm:[&_img]:w-10 [&_p]:whitespace-nowrap [&_p]:text-base sm:[&_p]:text-[1.125rem] md:[&_p]:text-[1.25rem]"
            />
          </Link>

          <DesktopNav pathname={pathname} />

          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <div className="hidden sm:block">
              <AppointmentCta className="rounded-lg px-4 shadow-sm xl:px-5" />
            </div>
            <Button
              type="button"
              size="icon"
              variant="outline"
              className="size-11 rounded-lg border-border/80 xl:hidden"
              aria-label="Open menu"
              aria-expanded={mobileNavOpen}
              onClick={() => setMobileNavOpen(true)}
            >
              <Menu />
            </Button>
          </div>
        </Container>
      </header>

      <MobileNav
        open={mobileNavOpen}
        onOpenChange={setMobileNavOpen}
        pathname={pathname}
      />
    </>
  );
}
