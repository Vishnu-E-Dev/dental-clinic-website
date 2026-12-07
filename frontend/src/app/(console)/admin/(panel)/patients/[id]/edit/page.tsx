import { PatientEditRedirect } from "@/components/console/patients/patient-edit-redirect";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminPatientEditPage({ params }: PageProps) {
  const { id } = await params;
  return <PatientEditRedirect patientId={id} />;
}