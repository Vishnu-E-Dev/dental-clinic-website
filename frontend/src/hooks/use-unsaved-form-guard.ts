"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export function useUnsavedFormGuard(dirty: boolean) {
  const router = useRouter();
  const [discardOpen, setDiscardOpen] = useState(false);
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  useEffect(() => {
    function onBeforeUnload(event: BeforeUnloadEvent) {
      if (!dirty) return;
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  function requestNavigate(href: string) {
    if (dirty) {
      setPendingHref(href);
      setDiscardOpen(true);
      return;
    }
    router.push(href);
  }

  function confirmDiscard() {
    setDiscardOpen(false);
    const href = pendingHref;
    setPendingHref(null);
    if (href) router.push(href);
  }

  function cancelNavigate() {
    setDiscardOpen(false);
    setPendingHref(null);
  }

  return {
    discardOpen,
    setDiscardOpen,
    requestNavigate,
    confirmDiscard,
    cancelNavigate,
  };
}