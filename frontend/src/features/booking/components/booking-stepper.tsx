"use client";

import { Check } from "lucide-react";
import { BOOKING_STEPS, type BookingStepId } from "@/features/booking/types";
import { cn } from "@/lib/utils";

type BookingStepperProps = {
  currentStep: BookingStepId;
  onJump?: (step: BookingStepId) => void;
};

export function BookingStepper({ currentStep, onJump }: BookingStepperProps) {
  const visibleSteps = BOOKING_STEPS.filter((step) => step.id <= 5);

  return (
    <nav aria-label="Booking progress" className="w-full">
      <ol className="flex items-center gap-1 overflow-x-auto pb-1 sm:gap-2">
        {visibleSteps.map((step, index) => {
          const complete = currentStep > step.id;
          const active = currentStep === step.id;
          const clickable = complete && onJump;

          return (
            <li key={step.id} className="flex min-w-0 flex-1 items-center gap-1 sm:gap-2">
              <button
                type="button"
                disabled={!clickable}
                onClick={() => clickable && onJump?.(step.id)}
                className={cn(
                  "group flex min-w-0 items-center gap-2 rounded-full px-1 py-1 text-left transition-colors",
                  clickable && "hover:bg-sky-50",
                )}
                aria-current={active ? "step" : undefined}
              >
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                    complete && "bg-primary text-white",
                    active && "bg-navy text-white shadow-[0_8px_20px_rgb(11_79_138/0.28)]",
                    !complete && !active && "border border-sky-200 bg-white text-slate-500",
                  )}
                >
                  {complete ? <Check className="size-3.5" aria-hidden /> : step.id}
                </span>
                <span
                  className={cn(
                    "hidden truncate text-[0.7rem] font-semibold tracking-wide uppercase sm:inline md:text-[0.72rem]",
                    active ? "text-navy" : "text-slate-500",
                  )}
                >
                  {step.label}
                </span>
              </button>
              {index < visibleSteps.length - 1 ? (
                <span
                  className={cn(
                    "hidden h-px flex-1 sm:block",
                    currentStep > step.id ? "bg-primary/50" : "bg-sky-100",
                  )}
                  aria-hidden
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}