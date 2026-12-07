"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

export function ConsolePageToolbarSlot({
  className,
}: {
  className?: string;
}) {
  return <div id="console-page-toolbar" className={className} />;
}

export function ConsolePageToolbar({ children }: { children: ReactNode }) {
  const [slot, setSlot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const existing = document.getElementById("console-page-toolbar");
    if (existing) {
      setSlot(existing);
      return;
    }

    const timer = window.setInterval(() => {
      const found = document.getElementById("console-page-toolbar");
      if (!found) return;
      setSlot(found);
      window.clearInterval(timer);
    }, 30);

    return () => window.clearInterval(timer);
  }, []);

  if (!slot) return null;
  return createPortal(children, slot);
}
