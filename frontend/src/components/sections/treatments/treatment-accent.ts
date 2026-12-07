import type { TreatmentAccent } from "@/types/treatment";
import { cn } from "@/lib/utils";

export function accentSurface(accent: TreatmentAccent) {
  switch (accent) {
    case "navy":
      return "bg-[linear-gradient(165deg,#0b4f8a_0%,#0a3d6b_55%,#082f52_100%)] text-white";
    case "clinical":
      return "bg-[linear-gradient(165deg,#e8eef5_0%,#f5f8fb_50%,#ffffff_100%)]";
    case "soft":
      return "bg-[linear-gradient(165deg,#f7fbfd_0%,#eef6fc_45%,#f9fcfe_100%)]";
    case "ice":
      return "bg-[linear-gradient(165deg,#eef8ff_0%,#f4fbff_50%,#ffffff_100%)]";
    default:
      return "bg-[linear-gradient(165deg,#f3f9fd_0%,#eaf4fb_48%,#f8fbfe_100%)]";
  }
}

export function accentGlow(accent: TreatmentAccent) {
  switch (accent) {
    case "navy":
      return "bg-[radial-gradient(ellipse_at_20%_10%,rgb(14_165_233/0.28),transparent_45%)]";
    case "clinical":
      return "bg-[radial-gradient(ellipse_at_80%_0%,rgb(11_79_138/0.1),transparent_40%)]";
    case "soft":
      return "bg-[radial-gradient(ellipse_at_15%_15%,rgb(14_165_233/0.14),transparent_42%)]";
    case "ice":
      return "bg-[radial-gradient(ellipse_at_90%_10%,rgb(56_189_248/0.18),transparent_40%)]";
    default:
      return "bg-[radial-gradient(ellipse_at_18%_12%,rgb(14_165_233/0.16),transparent_42%)]";
  }
}

export function accentEyebrow(accent: TreatmentAccent, className?: string) {
  return cn(
    "text-[0.72rem] font-semibold tracking-[0.16em] uppercase",
    accent === "navy" ? "text-sky-200/85" : "text-primary",
    className,
  );
}

export function accentHeading(accent: TreatmentAccent, className?: string) {
  return cn(
    "font-heading font-bold tracking-[-0.035em] text-balance",
    accent === "navy" ? "text-white" : "text-navy",
    className,
  );
}

export function accentBody(accent: TreatmentAccent, className?: string) {
  return cn(
    "leading-relaxed",
    accent === "navy" ? "text-white/75" : "text-slate-600",
    className,
  );
}
