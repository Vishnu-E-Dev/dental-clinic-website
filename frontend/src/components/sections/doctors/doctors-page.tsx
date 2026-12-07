import { DoctorsCta } from "@/components/sections/doctors/doctors-cta";
import { DoctorsDirectory } from "@/components/sections/doctors/doctors-directory";
import { DoctorsFeatured } from "@/components/sections/doctors/doctors-featured";
import { DoctorsHero } from "@/components/sections/doctors/doctors-hero";
import { getPublishedDoctors } from "@/services/cms/doctors";

export async function DoctorsPage() {
  const doctors = await getPublishedDoctors();
  const featured =
    doctors.find((doctor) => doctor.featured) ??
    doctors.find((doctor) => doctor.showOnHomepage) ??
    doctors[0] ??
    null;

  return (
    <>
      <DoctorsHero />
      <DoctorsFeatured doctor={featured} />
      <DoctorsDirectory doctors={doctors} />
      <DoctorsCta />
    </>
  );
}
