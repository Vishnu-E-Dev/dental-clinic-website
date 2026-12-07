import type { ConsoleDoctor, DoctorWorkingDay } from "@/types/console-doctor";

const DEFAULT_WORKING_DAYS: DoctorWorkingDay[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

/** Weekday labels for admin availability UI (not doctor records). */
export const DOCTOR_WORKING_DAY_OPTIONS: {
  value: DoctorWorkingDay;
  label: string;
}[] = [
  { value: "monday", label: "Monday" },
  { value: "tuesday", label: "Tuesday" },
  { value: "wednesday", label: "Wednesday" },
  { value: "thursday", label: "Thursday" },
  { value: "friday", label: "Friday" },
  { value: "saturday", label: "Saturday" },
  { value: "sunday", label: "Sunday" },
];

/** Blank draft for Add Doctor — all values come from the form / API after save. */
export function createEmptyDoctorDraft(
  sortOrder = 1,
): Omit<ConsoleDoctor, "id" | "createdAt" | "updatedAt"> {
  return {
    slug: "",
    name: "",
    designation: "",
    qualification: "",
    specialty: "",
    experienceLabel: "",
    yearsExperience: 0,
    initials: "",
    imageSrc: "",
    imageAlt: "",
    imagePublicId: "",
    portraitSrc: "",
    portraitPublicId: "",
    additionalImages: [],
    shortBio: "",
    bio: "",
    philosophy: "",
    focusAreas: [],
    education: [],
    clinicalExpertise: [],
    certifications: [],
    achievements: [],
    languages: [],
    memberships: [],
    workingDays: [...DEFAULT_WORKING_DAYS],
    consultationHours: "",
    availabilityNote: "",
    isAvailable: true,
    isFeatured: false,
    showOnHomepage: false,
    sortOrder,
    isActive: true,
    publishStatus: "draft",
    metaTitle: "",
    metaDescription: "",
    ogImageSrc: "",
  };
}