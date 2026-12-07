import { WebsiteProviders } from "@/components/providers/website-providers";
import { SiteLoaderHost } from "@/components/common/site-loader-host";
import { SkipToContent } from "@/components/common/skip-to-content";
import { ScrollToTop } from "@/components/common/scroll-to-top";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { SiteHeader } from "@/components/layout/header/site-header";
import { QuickActionBar } from "@/components/layout/mobile-actions/quick-action-bar";

export default function WebsiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <WebsiteProviders>
    <div className="flex min-h-full flex-1 flex-col">
      <SiteLoaderHost />
      <SkipToContent />
      <SiteHeader />
      <main
        id="main-content"
        className="flex min-h-[calc(100dvh-var(--header-total-h))] flex-1 flex-col pb-24 md:pb-0"
      >
        {children}
      </main>
      <SiteFooter />
      <QuickActionBar />
      <ScrollToTop />
    </div>
    </WebsiteProviders>
  );
}
