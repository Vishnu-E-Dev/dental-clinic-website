import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Clinic Admin",
    template: "%s · Clinic Admin",
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

import { Suspense } from "react";
import { AuthProvider } from "@/components/auth/auth-provider";
import { QueryProvider } from "@/providers/QueryProvider";

export default function ConsoleRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Suspense fallback={null}>
      <QueryProvider>
        <AuthProvider>{children}</AuthProvider>
      </QueryProvider>
    </Suspense>
  );
}
