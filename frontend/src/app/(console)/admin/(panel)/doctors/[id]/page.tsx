import { DoctorDetailPage } from "@/components/console/doctors/doctor-detail-page";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminDoctorDetailRoute({ params }: PageProps) {
  const { id } = await params;
  return <DoctorDetailPage doctorId={id} />;
}
