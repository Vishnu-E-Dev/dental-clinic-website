"use client";

import { TreatmentAftercare } from "@/components/sections/treatments/treatment-aftercare";
import { TreatmentAudience } from "@/components/sections/treatments/treatment-audience";
import { TreatmentBeforeAfter } from "@/components/sections/treatments/treatment-before-after";
import { TreatmentBenefits } from "@/components/sections/treatments/treatment-benefits";
import { TreatmentCta } from "@/components/sections/treatments/treatment-cta";
import { TreatmentFaq } from "@/components/sections/treatments/treatment-faq";
import { TreatmentHero } from "@/components/sections/treatments/treatment-hero";
import { TreatmentOverview } from "@/components/sections/treatments/treatment-overview";
import { TreatmentProcedure } from "@/components/sections/treatments/treatment-procedure";
import { TreatmentRecovery } from "@/components/sections/treatments/treatment-recovery";
import { TreatmentRelated } from "@/components/sections/treatments/treatment-related";
import { TreatmentSpecialists } from "@/components/sections/treatments/treatment-specialists";
import type { DoctorProfile } from "@/types/home";
import type { TreatmentDetail } from "@/types/treatment";

type TreatmentPageProps = {
  treatment: TreatmentDetail;
  doctors?: DoctorProfile[];
};

export function TreatmentPage({ treatment, doctors }: TreatmentPageProps) {
  return (
    <>
      <TreatmentHero treatment={treatment} />
      <TreatmentOverview treatment={treatment} />
      <TreatmentAudience treatment={treatment} />
      <TreatmentBenefits treatment={treatment} />
      <TreatmentProcedure treatment={treatment} />
      <TreatmentRecovery treatment={treatment} />
      <TreatmentBeforeAfter treatment={treatment} />
      <TreatmentSpecialists treatment={treatment} doctors={doctors ?? []} />
      <TreatmentAftercare treatment={treatment} />
      <TreatmentFaq treatment={treatment} />
      <TreatmentRelated slug={treatment.slug} />
      <TreatmentCta treatment={treatment} />
    </>
  );
}
