"use client";

import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/components/auth/auth-provider";
import { consoleRoutes } from "@/config/console-routes";

export function AdminAuthGate({ children }: { children: React.ReactNode }) {
  const { loading, isAuthenticated } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (loading || isAuthenticated) return;
    const next = pathname
      ? `?next=${encodeURIComponent(
          pathname +
            (searchParams?.toString() ? `?${searchParams.toString()}` : ""),
        )}`
      : "";
    // #region agent log
    fetch(
      "http://127.0.0.1:7648/ingest/dd6499de-e8ef-4b4b-aa6b-3ae2209820ec",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Debug-Session-Id": "7fe686",
        },
        body: JSON.stringify({
          sessionId: "7fe686",
          hypothesisId: "A",
          location: "admin-auth-gate.tsx:redirect",
          message: "unauthenticated panel; redirect login",
          data: { pathname, next },
          timestamp: Date.now(),
        }),
      },
    ).catch(() => {});
    // #endregion
    router.replace(`${consoleRoutes.login}${next}`);
  }, [isAuthenticated, loading, pathname, router, searchParams]);

  if (loading || !isAuthenticated) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-surface-blue">
        <Loader2 className="size-8 animate-spin text-primary" aria-label="Loading" />
      </div>
    );
  }

  return children;
}