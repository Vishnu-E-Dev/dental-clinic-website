import type { Metadata } from "next";
import { DoctorsPage } from "@/components/sections/doctors/doctors-page";

export const metadata: Metadata = {
  title: "Our Doctors",
  description:
    "Meet DentalCare Clinic’s demonstration dental specialists. Browse by specialty, view profiles and request a consultation with a clinician preselected.",
};

export default function Page() {
  return <DoctorsPage />;
}
