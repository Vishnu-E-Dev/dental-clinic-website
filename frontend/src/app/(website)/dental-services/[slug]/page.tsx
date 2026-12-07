import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TreatmentPage } from "@/components/sections/treatments/treatment-page";
import {
  getTreatmentDetailBySlug,
  treatmentDetailSlugs,
} from "@/data/treatment-details";
import { getPublishedDoctors } from "@/services/cms/doctors";

type TreatmentPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return treatmentDetailSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: TreatmentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatmentDetailBySlug(slug);

  if (!treatment) {
    return { title: "Treatment" };
  }

  return {
    title: treatment.name,
    description: `${treatment.shortDescription} Illustrative treatment information pending clinic confirmation.`,
  };
}

export default async function TreatmentDetailPage({
  params,
}: TreatmentPageProps) {
  const { slug } = await params;
  const treatment = getTreatmentDetailBySlug(slug);

  if (!treatment) {
    notFound();
  }

  const doctors = await getPublishedDoctors();
  return <TreatmentPage treatment={treatment} doctors={doctors} />;
}
