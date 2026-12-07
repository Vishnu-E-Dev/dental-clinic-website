"use client";

import {
  CalendarDays,
  FileText,
  RefreshCw,
  type LucideIcon,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { Container } from "@/components/layout/container";
import {
  patientAppointmentGuidelines,
  patientInfoSectionIds,
} from "@/data/patient-information";

const iconMap: Record<
  (typeof patientAppointmentGuidelines.cards)[number]["icon"],
  LucideIcon
> = {
  calendar: CalendarDays,
  file: FileText,
  refresh: RefreshCw,
};

export function PatientAppointmentGuidelines() {
  return (
    <section
      id={patientInfoSectionIds.appointmentGuidelines}
      className="section-y relative isolate scroll-mt-[7.5rem] overflow-hidden bg-[linear-gradient(180deg,#eef6fb_0%,#ffffff_55%,#f5f9fd_100%)] lg:scroll-mt-[9.5rem]"
      aria-labelledby="appointment-guidelines-heading"
    >
      <Container className="relative z-10">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
            {patientAppointmentGuidelines.eyebrow}
          </p>
          <h2
            id="appointment-guidelines-heading"
            className="font-heading mt-4 text-[clamp(1.85rem,3.2vw,2.65rem)] leading-[1.08] font-bold tracking-[-0.035em] text-balance text-navy"
          >
            {patientAppointmentGuidelines.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600">
            {patientAppointmentGuidelines.description}
          </p>
        </ScrollReveal>

        <StaggerContainer className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
          {patientAppointmentGuidelines.cards.map((card, index) => {
            const Icon = iconMap[card.icon];
            return (
              <StaggerItem key={card.id} className="h-full">
                <article className="group flex h-full flex-col rounded-[1.45rem] border border-sky-100/90 bg-white/90 p-5 shadow-[0_14px_36px_rgb(15_39_66/0.05)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgb(11_79_138/0.12)] md:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-sky-50 text-primary ring-1 ring-sky-100 transition-colors group-hover:bg-navy group-hover:text-white group-hover:ring-navy">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <p className="font-heading text-lg font-bold tracking-tight text-sky-200">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                  </div>
                  <h3 className="font-heading mt-5 text-lg font-bold tracking-tight text-navy">
                    {card.title}
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {card.points.map((point) => (
                      <li
                        key={point}
                        className="relative pl-3.5 text-sm leading-relaxed text-slate-600 before:absolute before:top-2 before:left-0 before:size-1.5 before:rounded-full before:bg-primary/70"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
