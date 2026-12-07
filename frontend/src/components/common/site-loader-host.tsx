"use client";

import { SiteLoader, SiteLoaderShell } from "@/components/common/site-loader";

export function SiteLoaderHost() {
  return <SiteLoader />;
}

/** Optional static shell if a Suspense boundary is needed elsewhere. */
export function SiteLoaderFallback() {
  return <SiteLoaderShell visible={false} />;
}
