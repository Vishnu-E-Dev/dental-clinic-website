"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { FaqAccordion } from "@/components/common/faq-accordion";
import { SectionHeading } from "@/components/common/section-heading";
import { SectionWrapper } from "@/components/common/section-wrapper";
import {
  patientFaqCategories,
  patientFaqs,
  patientInfoSectionIds,
  type PatientFaqCategory,
} from "@/data/patient-information";
import { cn } from "@/lib/utils";

export function PatientFaqs() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<PatientFaqCategory | "all">("all");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return patientFaqs.filter((faq) => {
      const matchesCategory = category === "all" || faq.category === category;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        faq.question.toLowerCase().includes(normalized) ||
        faq.answer.toLowerCase().includes(normalized)
      );
    });
  }, [category, query]);

  return (
    <SectionWrapper
      id={patientInfoSectionIds.faqs}
      tone="blue"
      className="scroll-mt-[7.5rem] lg:scroll-mt-[9.5rem]"
      aria-labelledby="patient-faqs-heading"
    >
      <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.2fr] lg:gap-14">
        <ScrollReveal className="lg:sticky lg:top-28">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title="Answers organized by the moments that matter most."
            titleId="patient-faqs-heading"
            description="Search across visit, treatment, payment and aftercare topics. Policies remain provisional until clinic confirmation."
          />

          <label className="relative mt-8 block">
            <span className="sr-only">Search FAQs</span>
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-400"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search questions…"
              className="h-12 w-full rounded-full border border-sky-200/90 bg-white/90 pr-4 pl-11 text-sm text-navy shadow-[0_10px_28px_rgb(15_39_66/0.06)] outline-none transition-[border-color,box-shadow] focus:border-primary/40 focus:ring-4 focus:ring-primary/10"
            />
          </label>

          <div
            className="mt-5 flex flex-wrap gap-2"
            role="tablist"
            aria-label="FAQ categories"
          >
            {patientFaqCategories.map((item) => {
              const active = item.id === category;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(item.id)}
                  className={cn(
                    "rounded-full border px-3.5 py-2 text-xs font-semibold tracking-wide transition-[transform,background-color,border-color,color] duration-300 sm:text-[0.8rem]",
                    active
                      ? "border-navy bg-navy text-white shadow-[0_10px_22px_rgb(15_39_66/0.18)]"
                      : "border-sky-200 bg-white/85 text-slate-600 hover:-translate-y-0.5 hover:border-primary/30 hover:text-primary",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal>
          {filtered.length > 0 ? (
            <FaqAccordion
              key={`${category}-${query}-${filtered.map((f) => f.id).join(",")}`}
              variant="premium"
              items={filtered}
              defaultValue={filtered[0] ? [filtered[0].id] : []}
            />
          ) : (
            <div className="rounded-[1.35rem] border border-dashed border-sky-200 bg-white/80 px-6 py-12 text-center">
              <p className="font-heading text-lg font-bold text-navy">
                No matching questions
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Try another keyword or category. You can also contact the clinic
                for personalized guidance.
              </p>
            </div>
          )}
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}
