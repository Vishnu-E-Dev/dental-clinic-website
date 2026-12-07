"use client";

import { PatientInformationPage } from "@/components/sections/patient-information/patient-information-page";
import type { TestimonialProfile } from "@/types/home";

type PatientCornerViewProps = {
  testimonials?: TestimonialProfile[];
};

export function PatientCornerView({
  testimonials = [],
}: PatientCornerViewProps) {
  return <PatientInformationPage testimonials={testimonials} />;
}
