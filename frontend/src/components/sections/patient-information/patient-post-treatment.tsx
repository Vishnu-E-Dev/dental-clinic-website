"use client";

import Image from "next/image";
import { Download } from "lucide-react";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Button } from "@/components/ui/button";
import {
  patientInfoSectionIds,
  patientPostTreatment,
} from "@/data/patient-information";
import { cn } from "@/lib/utils";

export function PatientPostTreatment() {
  const [activeId, setActiveId] = useState<string>(
    patientPostTreatment.topics[0]?.id ?? "oral-hygiene",
  );
  const active =
    patientPostTreatment.topics.find((topic) => topic.id === activeId) ??
    patientPostTreatment.topics[0];

  return (
    <SectionWrapper
      id={patientInfoSectionIds.postTreatment}
      tone="default"
      className="relative scroll-mt-[7.5rem] lg:scroll-mt-[9.5rem] overflow-hidden"
      aria-labelledby="post-treatment-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgb(14_165_233/0.09),transparent_45%)]"
        aria-hidden
      />

      <div className="relative">
        <ScrollReveal>
          <SectionHeading
            eyebrow={patientPostTreatment.eyebrow}
            title={patientPostTreatment.title}
            titleId="post-treatment-heading"
            description={patientPostTreatment.description}
          />
          <p className="mt-4 max-w-2xl text-sm text-slate-500">
            {patientPostTreatment.clinicalReviewNote}
          </p>
        </ScrollReveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <ScrollReveal>
            <div className="overflow-hidden rounded-[1.6rem] border border-sky-200/80 bg-white shadow-[0_20px_48px_rgb(15_39_66/0.08)]">
              <div className="relative aspect-[16/10]">
                <Image
                  key={active.id}
                  src={active.imageSrc}
                  alt={active.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(15_39_66/0.6)_100%)]" />
                <div className="absolute right-5 bottom-5 left-5">
                  <p className="font-heading text-2xl font-bold text-white">
                    {active.label}
                  </p>
                  <p className="mt-1 max-w-lg text-sm text-white/80">
                    {active.summary}
                  </p>
                </div>
              </div>
              <div className="space-y-3 p-6 sm:p-7">
                {active.instructions.map((instruction) => (
                  <p
                    key={instruction}
                    className="rounded-xl border border-sky-100 bg-sky-50/50 px-4 py-3 text-sm leading-relaxed text-slate-600"
                  >
                    {instruction}
                  </p>
                ))}
                <Button
                  variant="outline"
                  className="mt-2 rounded-full border-sky-200"
                  render={
                    <a
                      href={active.guideHref}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  <Download className="size-4" />
                  Download related guide
                </Button>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="lg:hidden">
              <div className="flex gap-2 overflow-x-auto pb-2">
                {patientPostTreatment.topics.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setActiveId(topic.id)}
                    className={cn(
                      "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                      topic.id === activeId
                        ? "border-navy bg-navy text-white"
                        : "border-sky-200 bg-white text-navy",
                    )}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="hidden lg:block">
              <Accordion
                value={[activeId]}
                onValueChange={(value) => {
                  const next = value[0];
                  if (next) setActiveId(next);
                }}
              >
                {patientPostTreatment.topics.map((topic, index) => (
                  <AccordionItem
                    key={topic.id}
                    value={topic.id}
                    className="border-sky-100"
                  >
                    <AccordionTrigger
                      className="rounded-xl px-3 py-4 text-left font-heading text-base font-bold text-navy hover:no-underline data-open:bg-sky-50/80"
                      onClick={() => setActiveId(topic.id)}
                    >
                      <span className="flex items-center gap-3">
                        <span className="inline-flex size-7 items-center justify-center rounded-full bg-sky-100 text-[0.7rem] font-bold text-primary">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {topic.label}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="px-3 pb-4 text-sm leading-relaxed text-slate-600">
                      {topic.summary}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </SectionWrapper>
  );
}
