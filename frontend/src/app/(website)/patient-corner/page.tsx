import type { Metadata } from "next";
import { PatientCornerView } from "@/components/sections/patient-information/patient-corner-view";
import { fetchPublishedTestimonials } from "@/lib/public-testimonials/server";

export const metadata: Metadata = {
  title: "Patient Corner",
  description:
    "Stories, visit pathways, appointment guidance, payment and insurance notes, care guidance and FAQs for DentalCare Clinic.",
};

export const dynamic = "force-dynamic";

export default async function Page() {
  const testimonials = await fetchPublishedTestimonials({ limit: 12 });
  return <PatientCornerView testimonials={testimonials} />;
}
