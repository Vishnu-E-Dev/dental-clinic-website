"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { LiquidGlassToothLoader } from "@/components/common/liquid-glass-tooth-loader";
import { SITE_LOADER_SEEN_KEY } from "@/lib/home-loader-boot";
import { routes } from "@/config/routes";

const HOME_LOADER_MS = 3000;
const OTHER_PAGE_LOADER_MS = 1500;

type SiteLoaderShellProps = {
  visible: boolean;
};

export function SiteLoaderShell({ visible }: SiteLoaderShellProps) {
  return (
    <div
      className="dc-site-loader fixed inset-0 z-[100000] flex h-dvh w-screen items-center justify-center bg-[radial-gradient(circle,#d0e9fa,#f1f9ff)]"
      data-visible={visible ? "true" : "false"}
      aria-hidden={!visible}
    >
      <LiquidGlassToothLoader />
    </div>
  );
}

function clearBootLoader() {
  document.documentElement.classList.remove("dc-show-site-loader");
  document.documentElement.classList.remove("dc-show-home-loader");
  document.documentElement.classList.add("dc-boot-ready");
}

/**
 * Shows the tooth loader on the first site open in a session (any page).
 * Home: 3s · Other pages: 1.5s
 */
export function SiteLoader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const hideFrame = useRef<number | null>(null);
  const ran = useRef(false);

  useLayoutEffect(() => {
    if (ran.current) return;
    ran.current = true;

    const shouldShow = document.documentElement.classList.contains(
      "dc-show-site-loader",
    );

    if (!shouldShow) {
      clearBootLoader();
      setVisible(false);
      return;
    }

    try {
      sessionStorage.setItem(SITE_LOADER_SEEN_KEY, "1");
    } catch {
      // ignore
    }

    setVisible(true);

    const durationMs =
      pathname === routes.home ? HOME_LOADER_MS : OTHER_PAGE_LOADER_MS;

    const timer = window.setTimeout(() => {
      hideFrame.current = requestAnimationFrame(() => {
        setVisible(false);
        clearBootLoader();
      });
    }, durationMs);

    return () => {
      window.clearTimeout(timer);
      if (hideFrame.current) cancelAnimationFrame(hideFrame.current);
    };
  }, [pathname]);

  useLayoutEffect(() => {
    if (!visible) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, [visible]);

  return <SiteLoaderShell visible={visible} />;
}
