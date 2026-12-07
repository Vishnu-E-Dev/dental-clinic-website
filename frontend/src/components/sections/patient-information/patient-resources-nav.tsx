"use client";

import {
  CalendarDays,
  ClipboardList,
  HeartPulse,
  HelpCircle,
  MessageSquareQuote,
  ShieldCheck,
  Sparkles,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionHeading } from "@/components/common/section-heading";
import { SectionWrapper } from "@/components/common/section-wrapper";
import {
  patientInfoSectionIds,
  patientResources,
} from "@/data/patient-information";

const iconMap: Record<(typeof patientResources)[number]["icon"], LucideIcon> = {
  quote: MessageSquareQuote,
  sparkles: Sparkles,
  calendar: CalendarDays,
  wallet: Wallet,
  shield: ShieldCheck,
  clipboard: ClipboardList,
  heart: HeartPulse,
  help: HelpCircle,
};

export function PatientResourcesNav() {
  return (
    <SectionWrapper
      id={patientInfoSectionIds.resources}
      tone="muted"
      className="scroll-mt-[7.5rem] lg:scroll-mt-[9.5rem]"
      aria-labelledby="patient-resources-heading"
    >
      <ScrollReveal>
        <SectionHeading
          eyebrow="Patient Information & FAQs"
          title="Choose a topic and move straight to the guidance you need."
          titleId="patient-resources-heading"
          description="Interactive navigation across visit preparation, payment conversations, aftercare and searchable FAQs."
        />
      </ScrollReveal>

      <StaggerContainer className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {patientResources.map((resource, index) => {
          const Icon = iconMap[resource.icon];
          const featured = index === 0 || index === 7;

          return (
            <StaggerItem key={resource.id} className={featured ? "sm:col-span-2 xl:col-span-2" : ""}>
              <a
                href={resource.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-sky-200/80 bg-[linear-gradient(165deg,#ffffff_0%,#f7fbff_100%)] p-5 shadow-[0_14px_36px_rgb(15_39_66/0.06)] transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_22px_48px_rgb(11_79_138/0.14)] focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:outline-none sm:p-6"
              >
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden
                />
                <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-navy text-white shadow-[0_12px_24px_rgb(15_39_66/0.2)] transition-transform duration-500 group-hover:scale-105">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="font-heading mt-4 text-lg font-bold tracking-tight text-navy">
                  {resource.label}
                </span>
                <span className="mt-2 text-sm leading-relaxed text-slate-600">
                  {resource.description}
                </span>
                <span className="mt-4 text-sm font-semibold text-primary transition-colors group-hover:text-navy">
                  View section
                </span>
              </a>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </SectionWrapper>
  );
}
