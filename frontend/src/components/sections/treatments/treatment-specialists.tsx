"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Button } from "@/components/ui/button";
import { doctorHref } from "@/lib/public-doctors/links";
import { getDoctorCardImageUrl } from "@/lib/public-doctors/image-url";
import type { DoctorProfile } from "@/types/home";
import type { TreatmentDetail } from "@/types/treatment";
import { routes } from "@/config/routes";

type TreatmentSpecialistsProps = {
  treatment: TreatmentDetail;
  doctors: DoctorProfile[];
};

export function TreatmentSpecialists({
  treatment,
  doctors,
}: TreatmentSpecialistsProps) {
  const specialists = doctors
    .filter((doctor) =>
      treatment.specialistSpecialties.includes(doctor.specialty),
    )
    .slice(0, 3);

  if (specialists.length === 0) return null;

  return (
    <SectionWrapper
      className="relative overflow-x-clip"
      aria-labelledby="treatment-specialists-heading"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <ScrollReveal className="max-w-2xl">
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
            Related specialists
          </p>
          <h2
            id="treatment-specialists-heading"
            className="font-heading mt-4 text-[clamp(1.7rem,3vw,2.45rem)] leading-[1.12] font-bold tracking-[-0.035em] text-navy"
          >
            Clinicians linked to this pathway
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Demonstration profiles only. Replace with verified biographies before
            launch.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <Button
            variant="outline"
            className="rounded-full border-sky-200 px-5"
            render={<Link href={routes.doctors} />}
          >
            View all doctors
            <ArrowRight />
          </Button>
        </ScrollReveal>
      </div>

      <StaggerContainer className="mt-10 grid gap-5 md:grid-cols-3">
        {specialists.map((doctor) => (
          <StaggerItem key={doctor.slug}>
            <article className="group overflow-hidden rounded-[1.35rem] border border-sky-200/80 bg-white shadow-[0_14px_34px_rgb(15_39_66/0.06)] transition-transform duration-400 hover:-translate-y-1">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={getDoctorCardImageUrl(doctor)}
                  alt={doctor.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 30vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(15_39_66/0.55)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="font-heading text-lg font-bold text-white">
                    {doctor.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold tracking-wide text-sky-100 uppercase">
                    {doctor.specialty}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 p-4">
                <p className="truncate text-sm text-slate-500">
                  {doctor.qualification}
                </p>
                <Link
                  href={doctorHref(doctor.slug)}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-sky-200 text-navy transition-colors hover:border-primary/40 hover:bg-sky-50 hover:text-primary"
                  aria-label={`View profile for ${doctor.name}`}
                >
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  );
}
