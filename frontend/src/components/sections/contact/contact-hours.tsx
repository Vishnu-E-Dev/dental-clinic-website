"use client";

import { useEffect, useState } from "react";
import { Clock3 } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionHeading } from "@/components/common/section-heading";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { contactHoursContent } from "@/data/contact";
import {
  clinicTimezone,
  getClinicOpenStatus,
} from "@/lib/contact/hours";
import { cn } from "@/lib/utils";

export function ContactHours() {
  const [status, setStatus] = useState<ReturnType<
    typeof getClinicOpenStatus
  > | null>(null);

  useEffect(() => {
    const sync = () => setStatus(getClinicOpenStatus());
    sync();
    const timer = window.setInterval(sync, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const resolvedStatus = status ?? {
    isOpen: false,
    today: contactHoursContent.schedule[0]!,
    label: "Closed now" as const,
    summary: contactHoursContent.description,
  };

  return (
    <SectionWrapper
      id="clinic-hours"
      tone="blue"
      className="scroll-mt-28"
      aria-labelledby="clinic-hours-heading"
    >
      <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <ScrollReveal className="lg:sticky lg:top-28">
          <SectionHeading
            eyebrow={contactHoursContent.eyebrow}
            title={contactHoursContent.title}
            titleId="clinic-hours-heading"
            description={contactHoursContent.description}
          />

          <div className="mt-8 overflow-hidden rounded-[1.4rem] border border-sky-200/80 bg-white/90 p-5 shadow-[0_14px_36px_rgb(15_39_66/0.06)]">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-navy text-white">
                <Clock3 className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-primary uppercase">
                  Live status · {clinicTimezone}
                </p>
                <p className="font-heading text-xl font-bold text-navy">
                  {status ? resolvedStatus.label : "Checking…"}
                </p>
              </div>
            </div>
            <p
              className={cn(
                "mt-4 inline-flex rounded-full px-3 py-1 text-xs font-semibold",
                resolvedStatus.isOpen
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-slate-100 text-slate-600",
              )}
            >
              Today · {resolvedStatus.today.label} · {resolvedStatus.today.display}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {contactHoursContent.holidayNote}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              {contactHoursContent.emergencyNote}
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="space-y-2">
          {contactHoursContent.schedule.map((day) => {
            const isToday = status
              ? day.key === resolvedStatus.today.key
              : false;
            return (
              <StaggerItem key={day.key}>
                <div
                  className={cn(
                    "flex items-center justify-between gap-4 rounded-[1.15rem] border px-4 py-4 transition-colors sm:px-5",
                    isToday
                      ? "border-primary/30 bg-navy text-white shadow-[0_14px_30px_rgb(15_39_66/0.18)]"
                      : "border-sky-200/80 bg-white/90 text-navy",
                  )}
                >
                  <div>
                    <p className="font-heading text-base font-bold tracking-tight">
                      {day.label}
                      {isToday ? (
                        <span
                          className={cn(
                            "ml-2 text-[0.68rem] font-semibold tracking-[0.12em] uppercase",
                            isToday ? "text-sky-200" : "text-primary",
                          )}
                        >
                          Today
                        </span>
                      ) : null}
                    </p>
                    <p
                      className={cn(
                        "mt-1 text-sm",
                        isToday ? "text-white/70" : "text-slate-500",
                      )}
                    >
                      {day.isClosed ? "Weekly holiday" : "Open for appointments"}
                    </p>
                  </div>
                  <p className="font-heading text-sm font-semibold sm:text-base">
                    {day.display}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </SectionWrapper>
  );
}
