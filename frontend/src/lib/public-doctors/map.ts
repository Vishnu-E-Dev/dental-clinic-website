import type { ConsoleDoctor } from "@/types/console-doctor";
import type { DoctorProfile } from "@/types/home";

/** Map admin/Mongo doctor records to public website `DoctorProfile`. */
export function mapConsoleDoctorToProfile(doc: ConsoleDoctor): DoctorProfile {
  const imageSrc = doc.imageSrc?.trim() || doc.portraitSrc?.trim() || "";
  const portraitSrc = doc.portraitSrc?.trim() || doc.imageSrc?.trim() || "";

  return {
    id: doc.id,
    slug: doc.slug,
    name: doc.name,
    designation: doc.designation,
    qualification: doc.qualification,
    specialty: doc.specialty,
    experienceLabel: doc.experienceLabel,
    yearsExperience: doc.yearsExperience,
    initials: doc.initials,
    imageSrc,
    imageAlt: doc.imageAlt || `Portrait of ${doc.name}`,
    portraitSrc: portraitSrc || undefined,
    bio: doc.bio?.trim() || doc.shortBio?.trim() || "",
    shortBio: doc.shortBio?.trim() || undefined,
    focusAreas: doc.focusAreas ?? [],
    education: doc.education ?? [],
    clinicalExpertise: doc.clinicalExpertise ?? [],
    languages: doc.languages ?? [],
    philosophy: doc.philosophy?.trim() || "",
    featured: doc.isFeatured,
    showOnHomepage: doc.showOnHomepage,
    sortOrder: doc.sortOrder,
    imagePublicId: doc.imagePublicId,
    workingDays: doc.workingDays ?? [],
    availabilityNote: doc.availabilityNote ?? null,
  };
}

export function isPublicDoctor(doc: ConsoleDoctor): boolean {
  return Boolean(doc.isActive && doc.publishStatus === "published");
}

export function sortPublicDoctors(a: DoctorProfile, b: DoctorProfile) {
  const orderA = a.sortOrder ?? 0;
  const orderB = b.sortOrder ?? 0;
  if (orderA !== orderB) return orderA - orderB;
  return a.name.localeCompare(b.name);
}