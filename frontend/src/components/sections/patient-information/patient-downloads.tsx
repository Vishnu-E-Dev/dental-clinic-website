"use client";

import { Download, FileText } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionHeading } from "@/components/common/section-heading";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Button } from "@/components/ui/button";
import {
  patientDownloads,
  patientInfoSectionIds,
} from "@/data/patient-information";

export function PatientDownloads() {
  return (
    <SectionWrapper
      id={patientInfoSectionIds.downloads}
      tone="default"
      className="scroll-mt-[7.5rem] lg:scroll-mt-[9.5rem]"
      aria-labelledby="patient-downloads-heading"
    >
      <ScrollReveal>
        <SectionHeading
          eyebrow={patientDownloads.eyebrow}
          title={patientDownloads.title}
          titleId="patient-downloads-heading"
          description={patientDownloads.description}
        />
        <p className="mt-4 max-w-2xl text-sm text-slate-500">
          {patientDownloads.note}
        </p>
      </ScrollReveal>

      <StaggerContainer className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {patientDownloads.items.map((item, index) => (
          <StaggerItem
            key={item.id}
            className={index === 0 ? "md:col-span-2 xl:col-span-1" : undefined}
          >
            <article className="group flex h-full flex-col rounded-[1.4rem] border border-sky-200/80 bg-[linear-gradient(165deg,#ffffff_0%,#f7fbff_100%)] p-6 shadow-[0_14px_36px_rgb(15_39_66/0.06)] transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_22px_48px_rgb(11_79_138/0.12)]">
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-navy text-white shadow-[0_12px_24px_rgb(15_39_66/0.2)] transition-transform duration-500 group-hover:scale-105">
                  <FileText className="size-5" aria-hidden />
                </span>
                <span className="rounded-full border border-sky-200 bg-white px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.08em] text-primary uppercase">
                  {item.type}
                </span>
              </div>
              <h3 className="font-heading mt-5 text-xl font-bold tracking-tight text-navy">
                {item.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
              <Button
                className="mt-6 w-full rounded-full sm:w-auto"
                render={
                  <a
                    href={item.href}
                    download={item.fileName}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <Download className="size-4" />
                Download
              </Button>
            </article>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  );
}
