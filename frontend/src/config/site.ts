import { brandConfig } from "@/config/brand";
import { appointmentCta } from "@/config/navigation";
import { routes } from "@/config/routes";

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_APP_NAME ?? brandConfig.name,
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  tagline: brandConfig.tagline,
  description: brandConfig.description,
  brand: brandConfig,
  routes,
  appointmentCta,
} as const;

export type SiteConfig = typeof siteConfig;
