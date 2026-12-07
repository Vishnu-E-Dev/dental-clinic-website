import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { siteConfig } from "@/config/site";
import {
  SITE_LOADER_BOOT_SCRIPT,
  SITE_LOADER_BOOT_STYLE,
} from "@/lib/home-loader-boot";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <style
          dangerouslySetInnerHTML={{ __html: SITE_LOADER_BOOT_STYLE }}
        />
        <script
          dangerouslySetInnerHTML={{ __html: SITE_LOADER_BOOT_SCRIPT }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-background font-sans">
        {/* Instant cover — styled by inlined CSS, before navbar paints */}
        <div
          id="dc-boot-loader"
          className="dc-boot-loader"
          aria-hidden="true"
        />
        {children}
      </body>
    </html>
  );
}
