import type { Metadata } from "next";
import { AboutPage } from "@/components/sections/about/about-page";
import { getPublishedDoctors } from "@/services/cms/doctors";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about DentalCare Clinic’s story, mission, facilities, technology and dental experts. Demonstration content pending clinic confirmation.",
};

export default async function Page() {
  const doctors = await getPublishedDoctors();
  return <AboutPage doctors={doctors} />;
}
