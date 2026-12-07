"use client";

import type { ReactNode } from "react";
import { QueryProvider } from "@/providers/QueryProvider";

export function WebsiteProviders({ children }: { children: ReactNode }) {
  return <QueryProvider>{children}</QueryProvider>;
}