import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DoctorDetailPageView } from "@/components/sections/doctors/doctor-detail-page";
import {
  getPublishedDoctorBySlug,
  getPublishedDoctors,
} from "@/services/cms/doctors";

type DoctorPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const doctors = await getPublishedDoctors();
  return doctors.map((doctor) => ({ slug: doctor.slug }));
}

export async function generateMetadata({
  params,
}: DoctorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const doctor = await getPublishedDoctorBySlug(slug);

  if (!doctor) {
    return {
      title: "Doctor Profile",
    };
  }

  return {
    title: doctor.name,
    description: `${doctor.specialty} · ${doctor.qualification}. ${doctor.bio.slice(0, 140)}`,
  };
}

export default async function DoctorDetailPage({ params }: DoctorPageProps) {
  const { slug } = await params;
  const [doctor, allDoctors] = await Promise.all([
    getPublishedDoctorBySlug(slug),
    getPublishedDoctors(),
  ]);

  if (!doctor) {
    notFound();
  }

  return (
    <DoctorDetailPageView doctor={doctor} relatedDoctors={allDoctors} />
  );
}
