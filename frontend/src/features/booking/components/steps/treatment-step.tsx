"use client";

import { useMemo, useState } from "react";
import {
  Baby,
  Check,
  Search,
  Shield,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Input } from "@/components/ui/input";
import {
  getBookingTreatmentCategories,
  getBookingTreatments,
} from "@/features/booking/data/booking-treatments";
import type { BookingTreatmentOption } from "@/features/booking/types";
import { cn } from "@/lib/utils";

const ICONS = {
  sparkles: Sparkles,
  shield: Shield,
  smile: Smile,
  tooth: Stethoscope,
  child: Baby,
  syringe: Syringe,
  general: Stethoscope,
} as const;

type TreatmentStepProps = {
  treatments?: BookingTreatmentOption[];
  selectedSlug: string;
  onSelect: (slug: string) => void;
  isLoading?: boolean;
};

export function TreatmentStep({
  treatments,
  selectedSlug,
  onSelect,
  isLoading,
}: TreatmentStepProps) {
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const catalogue = useMemo(() => getBookingTreatments(), []);
  const source = treatments && treatments.length > 0 ? treatments : catalogue;
  const categories = useMemo(() => {
    if (treatments && treatments.length > 0) {
      return ["All", ...Array.from(new Set(treatments.map((t) => t.category)))];
    }
    return getBookingTreatmentCategories();
  }, [treatments]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return source.filter((item) => {
      const catOk = category === "All" || item.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [source, query, category]);

  if (isLoading && (!treatments || treatments.length === 0)) {
    return (
      <div className="space-y-4">
        <Header />
        <div className="space-y-1.5">
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className="h-12 animate-pulse rounded-xl border border-sky-100 bg-sky-50/70"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Header />

      <div className="space-y-2">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-slate-400" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search care options"
            className="h-10 rounded-xl border-sky-200 bg-white pl-9 text-sm"
            aria-label="Search treatments"
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={cn(
                "shrink-0 rounded-lg border px-2.5 py-1 text-[0.68rem] font-semibold tracking-wide transition-colors",
                category === item
                  ? "border-[#0b4f8a] bg-[#0b4f8a] text-white"
                  : "border-sky-200/90 bg-white text-slate-600 hover:border-[#0b4f8a]/35 hover:text-[#0b4f8a]",
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-sky-200/90 bg-white">
        {filtered.map((treatment, index) => {
          const selected = selectedSlug === treatment.slug;
          const Icon = ICONS[treatment.icon] ?? Stethoscope;
          return (
            <motion.button
              key={treatment.slug}
              type="button"
              onClick={() => onSelect(treatment.slug)}
              whileTap={reduceMotion ? undefined : { scale: 0.995 }}
              transition={{ type: "spring", stiffness: 480, damping: 32 }}
              className={cn(
                "flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors sm:px-3.5",
                index > 0 && "border-t border-sky-100",
                selected
                  ? "bg-[#0b4f8a]/[0.06]"
                  : "hover:bg-sky-50/70",
                treatment.isGeneralConsultation && !selected && "bg-sky-50/40",
              )}
              aria-pressed={selected}
            >
              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-lg",
                  selected
                    ? "bg-[#0b4f8a] text-white"
                    : "bg-sky-50 text-[#0b4f8a]",
                )}
              >
                <Icon className="size-4" aria-hidden />
              </span>

              <span className="min-w-0 flex-1">
                <span className="font-heading block truncate text-[0.92rem] font-bold text-navy">
                  {treatment.name}
                </span>
                <span className="mt-0.5 block truncate text-[0.68rem] text-slate-500">
                  {treatment.isGeneralConsultation
                    ? "Recommended if you’re unsure"
                    : treatment.category}
                </span>
              </span>

              <span
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full border",
                  selected
                    ? "border-[#0b4f8a] bg-[#0b4f8a] text-white"
                    : "border-sky-200 text-transparent",
                )}
              >
                <Check className="size-3" aria-hidden />
              </span>
            </motion.button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed border-sky-200 bg-sky-50/50 px-4 py-6 text-center text-sm text-slate-600">
          No matches. Try another search or category.
        </p>
      ) : null}
    </div>
  );
}

function Header() {
  return (
    <div>
      <h2 className="font-heading text-xl font-bold tracking-tight text-navy sm:text-2xl">
        Choose your care
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Tap a treatment to continue. Start with a consultation if you’re unsure.
      </p>
    </div>
  );
}
