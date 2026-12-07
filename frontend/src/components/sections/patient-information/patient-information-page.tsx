"use client";

import { useEffect } from "react";
import { PatientAppointmentGuidelines } from "@/components/sections/patient-information/patient-appointment-guidelines";
import { PatientCareGuide } from "@/components/sections/patient-information/patient-care-guide";
import { PatientCornerStickyNav } from "@/components/sections/patient-information/patient-corner-sticky-nav";
import { PatientFaqs } from "@/components/sections/patient-information/patient-faqs";
import { PatientFirstVisit } from "@/components/sections/patient-information/patient-first-visit";
import { PatientInfoCta } from "@/components/sections/patient-information/patient-info-cta";
import { PatientInfoHero } from "@/components/sections/patient-information/patient-info-hero";
import { PatientPaymentInsurance } from "@/components/sections/patient-information/patient-payment-insurance";
import { PatientStoriesFeedback } from "@/components/sections/patient-information/patient-stories-feedback";
import type { TestimonialProfile } from "@/types/home";

const SCROLL_OFFSET_PX = 164;

type PatientInformationPageProps = {
  testimonials?: TestimonialProfile[];
};

function scrollToHashTarget() {
  const hash = window.location.hash.replace("#", "");
  if (!hash) return;
  const target = document.getElementById(hash);
  if (!target) return;
  window.requestAnimationFrame(() => {
    const top =
      target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET_PX;
    window.scrollTo({ top, behavior: "smooth" });
  });
}

export function PatientInformationPage({
  testimonials = [],
}: PatientInformationPageProps) {
  useEffect(() => {
    scrollToHashTarget();
    const onHashChange = () => scrollToHashTarget();
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return (
    <>
      <PatientInfoHero />
      <PatientCornerStickyNav />
      <PatientStoriesFeedback testimonials={testimonials} />
      <PatientFirstVisit />
      <PatientAppointmentGuidelines />
      <PatientPaymentInsurance />
      <PatientCareGuide />
      <PatientFaqs />
      <PatientInfoCta />
    </>
  );
}

/** @deprecated Prefer PatientInformationPage — same consolidated Patient Corner experience */
export const PatientCornerPage = PatientInformationPage;
