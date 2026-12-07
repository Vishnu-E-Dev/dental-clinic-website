"use client";

import type { ReactNode } from "react";
import { useConsoleShell } from "@/components/console/console-shell";
import { cn } from "@/lib/utils";

const DENTAL_SIDEBAR_IMAGE =
  "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80";

export type ConsoleFormStep = {
  id: string;
  label: string;
};

type ConsoleFormStepSidebarProps = {
  steps: ConsoleFormStep[];
  activeStepId: string;
  onStepClick: (stepId: string) => void;
  header: ReactNode;
  ariaLabel?: string;
};

export function ConsoleFormStepSidebar({
  steps,
  activeStepId,
  onStepClick,
  header,
  ariaLabel = "Form sections",
}: ConsoleFormStepSidebarProps) {
  const { sidebarCollapsed } = useConsoleShell();

  return (
    <aside
      className={cn(
        "z-10 xl:fixed xl:top-[9.5rem] xl:w-[300px]",
        sidebarCollapsed ? "xl:left-[7.25rem]" : "xl:left-[20rem]",
      )}
    >
      <div className="overflow-hidden rounded-[1.75rem] border border-[#dbe7f5] bg-white shadow-[0_18px_50px_rgb(37_99_235/0.10)] xl:max-h-[calc(100dvh-11rem)] xl:overflow-y-auto">
        {header}

        <nav className="px-4 pb-5" aria-label={ariaLabel}>
          <ol className="relative space-y-1">
            <span
              aria-hidden
              className="absolute top-4 bottom-4 left-[1.55rem] w-px bg-[#e2e8f0]"
            />
            {steps.map((step, index) => {
              const active = activeStepId === step.id;
              return (
                <li key={step.id} className="relative">
                  <button
                    type="button"
                    onClick={() => onStepClick(step.id)}
                    className={cn(
                      "relative z-10 flex w-full items-center gap-3 rounded-2xl px-2.5 py-2.5 text-left transition-all",
                      active
                        ? "bg-[linear-gradient(90deg,#e8f1ff_0%,#f3f8ff_100%)] shadow-[0_6px_18px_rgb(59_130_246/0.08)]"
                        : "hover:bg-[#f8fafc]",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-full text-[0.78rem] font-semibold transition-all",
                        active
                          ? "bg-[#3b82f6] text-white shadow-[0_0_0_4px_rgb(59_130_246/0.18)]"
                          : "border border-[#e2e8f0] bg-white text-[#64748b]",
                      )}
                    >
                      {index + 1}
                    </span>
                    <span
                      className={cn(
                        "text-[0.92rem]",
                        active
                          ? "font-semibold text-[#0f2742]"
                          : "font-medium text-[#64748b]",
                      )}
                    >
                      {step.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <ConsoleFormSidebarVisual />
      </div>
    </aside>
  );
}

export function ConsoleFormSidebarHero({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative m-4 overflow-hidden rounded-[1.35rem] bg-[linear-gradient(165deg,#eaf3ff_0%,#f4f9ff_48%,#eef5ff_100%)] p-5",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-8 -right-6 size-28 rounded-full bg-[#cfe2ff]/70 blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-10 -left-8 size-32 rounded-full bg-[#dbeafe]/80 blur-2xl"
      />
      <div className="relative z-10 flex flex-col items-center text-center">
        {children}
      </div>
    </div>
  );
}

function ConsoleFormSidebarVisual() {
  return (
    <div aria-hidden className="relative mt-1 h-[150px] overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={DENTAL_SIDEBAR_IMAGE}
        alt=""
        className="h-full w-full object-cover object-[center_35%]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(255_255_255/0.08)_0%,rgb(59_130_246/0.18)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white to-transparent" />
    </div>
  );
}