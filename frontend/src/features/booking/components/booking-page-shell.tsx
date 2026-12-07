"use client";

import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { useAppointmentStore } from "@/stores/appointment.store";
import { cn } from "@/lib/utils";

type BookingPageShellProps = {
  heading: string;
  description: string;
  children: ReactNode;
};

export function BookingPageShell({
  heading,
  description,
  children,
}: BookingPageShellProps) {
  const step = useAppointmentStore((s) => s.step);
  const success = useAppointmentStore((s) => s.success);
  // Hero title only on treatment step — hide on doctor / schedule / details / review.
  const showIntro = step === 1 && !success;

  return (
    <div className="relative overflow-hidden bg-[linear-gradient(165deg,#e8f3fc_0%,#f4f9fd_38%,#ffffff_100%)]">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_0%,rgb(14_165_233/0.16),transparent_42%),radial-gradient(ellipse_at_90%_10%,rgb(11_79_138/0.1),transparent_40%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgb(255_255_255/0.35),transparent)]"
        aria-hidden
      />

      <Container
        className={cn(
          "relative pb-12 md:pb-16 lg:pb-20",
          showIntro ? "pt-5 md:pt-6 lg:pt-8" : "pt-8 md:pt-10 lg:pt-12",
        )}
      >
        {showIntro ? (
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[0.75rem] font-semibold tracking-[0.16em] text-primary uppercase">
              Book appointment
            </p>
            <h1 className="font-heading mt-2 text-[clamp(1.9rem,3.4vw,2.9rem)] font-bold tracking-[-0.035em] text-navy">
              {heading}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 md:text-lg">
              {description}
            </p>
          </div>
        ) : null}

        <div
          className={cn(
            "mx-auto max-w-6xl",
            showIntro ? "mt-6 md:mt-8" : "mt-0",
          )}
        >
          {children}
        </div>
      </Container>
    </div>
  );
}
