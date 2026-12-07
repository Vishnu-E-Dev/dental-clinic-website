import { PatientDetailPage } from "@/components/console/patients/patient-detail-page";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminPatientDetailPage({ params }: PageProps) {
  const { id } = await params;
  return <PatientDetailPage patientId={id} />;
}