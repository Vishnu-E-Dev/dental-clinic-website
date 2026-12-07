"use client";

import { useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type KpiCardProps = {
  label: string;
  value: number;
  hint: string;
  icon: LucideIcon;
  accent?: "primary" | "accent" | "success" | "warning";
  delay?: number;
};

const accentMap = {
  primary: "from-[#0b4f8a] to-[#176bce]",
  accent: "from-[#0284c7] to-[#0ea5e9]",
  success: "from-[#166534] to-[#15803d]",
  warning: "from-[#9a3412] to-[#b45309]",
};

export function KpiCard({
  label,
  value,
  hint,
  icon: Icon,
  accent = "primary",
  delay = 0,
}: KpiCardProps) {
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(reduceMotion ? value : 0);

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    const frames = 28;
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = frame / frames;
      const eased = 1 - (1 - progress) ** 3;
      setDisplay(Math.round(value * eased));
      if (frame >= frames) window.clearInterval(timer);
    }, 22);
    return () => window.clearInterval(timer);
  }, [reduceMotion, value]);

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group relative overflow-hidden rounded-2xl border border-sky-100/90 bg-white/90 p-5 shadow-[0_10px_30px_rgb(15_39_66/0.05)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgb(15_39_66/0.1)] dark:border-slate-800 dark:bg-slate-950/60 dark:shadow-none"
    >
      <div
        className="pointer-events-none absolute -top-10 -right-8 size-28 rounded-full bg-sky-200/30 blur-2xl transition-opacity group-hover:opacity-80 dark:bg-sky-500/10"
        aria-hidden
      />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="font-heading mt-2 text-3xl font-bold tracking-tight text-navy tabular-nums dark:text-slate-100">
            {display}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">{hint}</p>
        </div>
        <div
          className={cn(
            "flex size-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md",
            accentMap[accent],
          )}
        >
          <Icon className="size-5" aria-hidden />
        </div>
      </div>
    </motion.article>
  );
}
