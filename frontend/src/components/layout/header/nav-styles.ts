import { cn } from "@/lib/utils";

/** Shared premium nav label styling (Manrope + dual underline). */
export const navItemClassName = cn(
  "nav-menu-link inline-flex h-10 shrink-0 items-center whitespace-nowrap px-2.5",
  "font-heading text-[0.9rem] font-semibold tracking-[0.03em]",
  "text-foreground/75 transition-colors duration-200",
);

export const navMobileItemClassName = cn(
  "font-heading text-[0.9375rem] font-semibold tracking-[0.03em]",
);
