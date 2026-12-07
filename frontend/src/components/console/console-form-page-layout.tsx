"use client";

import type { ReactNode } from "react";
import {
  ConsoleFormStepSidebar,
  type ConsoleFormStep,
} from "@/components/console/console-form-step-sidebar";
import { useFormSectionObserver } from "@/hooks/use-form-section-observer";

type ConsoleFormPageLayoutProps = {
  steps: ConsoleFormStep[];
  sidebarHeader: ReactNode;
  children: ReactNode;
};

export function ConsoleFormPageLayout({
  steps,
  sidebarHeader,
  children,
}: ConsoleFormPageLayoutProps) {
  const sectionIds = steps.map((s) => s.id);
  const { activeId, scrollToSection } = useFormSectionObserver(sectionIds);

  return (
    <div className="grid items-start gap-4 xl:grid-cols-[300px_minmax(0,1fr)]">
      <ConsoleFormStepSidebar
        steps={steps}
        activeStepId={activeId}
        onStepClick={scrollToSection}
        header={sidebarHeader}
      />
      <div className="min-w-0 space-y-5 xl:col-start-2">{children}</div>
    </div>
  );
}