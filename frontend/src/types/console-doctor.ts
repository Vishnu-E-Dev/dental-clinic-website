/**
 * Admin Doctors Management types.
 * Aligned with public `DoctorProfile` + Prisma Doctor extras.
 * Swap mock store for REST later without changing UI contracts.
 */

export type DoctorPublishStatus = "draft" | "published";

export type DoctorWorkingDay =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export type ConsoleDoctor = {
  id: string;
  slug: string;
  name: string;
  /** Role line shown in admin (e.g. Senior Consultant). */
  designation: string;
  qualification: string;
  specialty: string;
  experienceLabel: string;
  yearsExperience: number;
  initials: string;
  imageSrc: string;
  imageAlt: string;
  imagePublicId?: string;
  imageWidth?: number | null;
  imageHeight?: number | null;
  portraitSrc?: string;
  portraitPublicId?: string;
  additionalImages: string[];
  shortBio: string;
  bio: string;
  philosophy: string;
  focusAreas: string[];
  education: string[];
  clinicalExpertise: string[];
  certifications: string[];
  achievements: string[];
  languages: string[];
  memberships: string[];
  workingDays: DoctorWorkingDay[];
  consultationHours: string;
  availabilityNote: string;
  isAvailable: boolean;
  isFeatured: boolean;
  showOnHomepage: boolean;
  sortOrder: number;
  isActive: boolean;
  publishStatus: DoctorPublishStatus;
  metaTitle: string;
  metaDescription: string;
  ogImageSrc: string;
  createdAt: string;
  updatedAt: string;
};

export type ConsoleDoctorInput = Omit<
  ConsoleDoctor,
  "id" | "createdAt" | "updatedAt" | "initials" | "experienceLabel"
> & {
  id?: string;
  initials?: string;
  experienceLabel?: string;
};

export type DoctorListView = "table" | "grid";

export type DoctorSortKey =
  | "name-asc"
  | "name-desc"
  | "experience-desc"
  | "experience-asc"
  | "order-asc"
  | "order-desc"
  | "created-desc"
  | "updated-desc"
  | "updated-asc";

export type DoctorStatusFilter = "all" | "active" | "inactive";

export type DoctorListFilters = {
  search: string;
  specialty: string;
  status: DoctorStatusFilter;
  sort: DoctorSortKey;
};

export type DoctorStats = {
  total: number;
  active: number;
  inactive: number;
  specializations: number;
};
