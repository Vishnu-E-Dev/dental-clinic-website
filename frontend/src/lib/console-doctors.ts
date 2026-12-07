import type {
  ConsoleDoctor,
  ConsoleDoctorInput,
  DoctorListFilters,
  DoctorSortKey,
  DoctorStats,
} from "@/types/console-doctor";

export function slugifyDoctorName(name: string) {
  return name
    .toLowerCase()
    .replace(/^dr\.?\s+/i, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

export function initialsFromName(name: string) {
  const parts = name
    .replace(/^dr\.?\s+/i, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "DR";
  return parts
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export function experienceLabelFrom(years: number, isDemo = true) {
  const base = `${years} year${years === 1 ? "" : "s"}`;
  return isDemo ? `${base} · Demonstration profile` : base;
}

export function normalizeDoctorInput(
  input: ConsoleDoctorInput,
  existing?: ConsoleDoctor,
): ConsoleDoctor {
  const now = new Date().toISOString();
  const name = input.name.trim();
  const slug =
    input.slug.trim() ||
    existing?.slug ||
    slugifyDoctorName(name) ||
    `doctor-${Date.now()}`;
  const yearsExperience = Math.max(0, Number(input.yearsExperience) || 0);

  return {
    id: existing?.id ?? input.id ?? `doc_${slug}_${Date.now()}`,
    slug,
    name,
    designation:
      input.designation.trim() ||
      (input.specialty.trim()
        ? `Consultant · ${input.specialty.trim()}`
        : "Consultant Dentist"),
    qualification: input.qualification.trim() || "BDS",
    specialty: input.specialty.trim() || "General Dentistry",
    yearsExperience,
    experienceLabel:
      input.experienceLabel?.trim() ||
      experienceLabelFrom(yearsExperience),
    initials: input.initials?.trim() || initialsFromName(name),
    imageSrc: input.imageSrc.trim(),
    imageAlt:
      input.imageAlt.trim() ||
      `Portrait of ${name || "dental specialist"}`,
    portraitSrc: input.portraitSrc?.trim() || undefined,
    additionalImages: input.additionalImages.filter(Boolean),
    shortBio: input.shortBio.trim(),
    bio: input.bio.trim(),
    philosophy: input.philosophy.trim(),
    focusAreas: cleanList(input.focusAreas),
    education: cleanList(input.education),
    clinicalExpertise: cleanList(input.clinicalExpertise),
    certifications: cleanList(input.certifications),
    achievements: cleanList(input.achievements),
    languages: cleanList(input.languages),
    memberships: cleanList(input.memberships),
    workingDays: [...input.workingDays],
    consultationHours: input.consultationHours.trim(),
    availabilityNote: input.availabilityNote.trim(),
    isAvailable: input.isAvailable,
    isFeatured: input.isFeatured,
    showOnHomepage: input.showOnHomepage,
    sortOrder: Number.isFinite(input.sortOrder) ? input.sortOrder : 0,
    isActive: input.isActive,
    publishStatus: input.publishStatus,
    metaTitle: input.metaTitle.trim() || `${name} · ${input.specialty}`,
    metaDescription: input.metaDescription.trim() || input.shortBio.trim(),
    ogImageSrc:
      input.ogImageSrc.trim() ||
      input.portraitSrc?.trim() ||
      input.imageSrc.trim(),
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
}

function cleanList(values: string[]) {
  return values.map((value) => value.trim()).filter(Boolean);
}

export function computeDoctorStats(doctors: ConsoleDoctor[]): DoctorStats {
  const specialties = new Set(doctors.map((doctor) => doctor.specialty));
  const active = doctors.filter((doctor) => doctor.isActive).length;
  return {
    total: doctors.length,
    active,
    inactive: doctors.length - active,
    specializations: specialties.size,
  };
}

export function filterAndSortDoctors(
  doctors: ConsoleDoctor[],
  filters: DoctorListFilters,
) {
  const query = filters.search.trim().toLowerCase();

  const filtered = doctors.filter((doctor) => {
    if (filters.specialty !== "all" && doctor.specialty !== filters.specialty) {
      return false;
    }
    if (filters.status === "active" && !doctor.isActive) return false;
    if (filters.status === "inactive" && doctor.isActive) return false;
    if (!query) return true;
    const haystack = [
      doctor.name,
      doctor.designation,
      doctor.specialty,
      doctor.qualification,
      doctor.slug,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });

  return [...filtered].sort((a, b) => compareDoctors(a, b, filters.sort));
}

function compareDoctors(
  a: ConsoleDoctor,
  b: ConsoleDoctor,
  sort: DoctorSortKey,
) {
  switch (sort) {
    case "name-asc":
      return a.name.localeCompare(b.name);
    case "name-desc":
      return b.name.localeCompare(a.name);
    case "experience-desc":
      return b.yearsExperience - a.yearsExperience;
    case "experience-asc":
      return a.yearsExperience - b.yearsExperience;
    case "order-asc":
      return a.sortOrder - b.sortOrder;
    case "order-desc":
      return b.sortOrder - a.sortOrder;
    case "updated-asc":
      return a.updatedAt.localeCompare(b.updatedAt);
    case "updated-desc":
      return b.updatedAt.localeCompare(a.updatedAt);
    case "created-desc":
    default:
      return b.createdAt.localeCompare(a.createdAt);
  }
}

export function paginateDoctors<T>(items: T[], page: number, pageSize: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;
  return {
    page: safePage,
    totalPages,
    totalItems: items.length,
    items: items.slice(start, start + pageSize),
  };
}

export function formatDoctorDate(iso: string) {
  // UTC + en-GB keeps SSR/CSR markup aligned.
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

export function duplicateDoctor(doctor: ConsoleDoctor): ConsoleDoctor {
  const now = new Date().toISOString();
  const slugBase = `${doctor.slug}-copy`;
  return {
    ...doctor,
    id: `doc_${slugBase}_${Date.now()}`,
    slug: `${slugBase}-${Date.now().toString(36).slice(-4)}`,
    name: `${doctor.name} (Copy)`,
    isFeatured: false,
    showOnHomepage: false,
    publishStatus: "draft",
    isActive: false,
    sortOrder: doctor.sortOrder + 1,
    createdAt: now,
    updatedAt: now,
  };
}
