export type TrustStat = {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  note: string;
};

export type ClinicHighlight = {
  id: string;
  title: string;
  description: string;
};

export type WhyChooseItem = {
  id: string;
  title: string;
  description: string;
  icon: "users" | "scan" | "clipboard" | "heart" | "shield" | "leaf";
};

export type TechnologyItem = {
  id: string;
  title: string;
  description: string;
};

export type JourneyStep = {
  id: string;
  step: number;
  title: string;
  description: string;
  icon: "calendar" | "map" | "stethoscope" | "file" | "sparkles";
  imageSrc: string;
  imageAlt: string;
};

export type DoctorProfile = {
  id?: string;
  slug: string;
  name: string;
  designation?: string;
  qualification: string;
  specialty: string;
  experienceLabel: string;
  yearsExperience: number;
  initials: string;
  imageSrc: string;
  imageAlt: string;
  /** Optional wider portrait used on detail/hero compositions. */
  portraitSrc?: string;
  shortBio?: string;
  bio: string;
  focusAreas: string[];
  education: string[];
  clinicalExpertise: string[];
  languages: string[];
  philosophy: string;
  featured?: boolean;
  showOnHomepage?: boolean;
  sortOrder?: number;
  imagePublicId?: string;
  workingDays?: string[];
  availabilityNote?: string | null;
};

export type TestimonialProfile = {
  id: string;
  quote: string;
  name: string;
  treatment: string;
  rating: number;
  imageSrc?: string;
  mediaType?: "image" | "video";
  videoUrl?: string;
  featured?: boolean;
  isDemonstration?: boolean;
};

export type BlogPreview = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  dateLabel: string;
  imageSrc: string;
  imageAlt: string;
  isDemonstration?: boolean;
};

export type SmileCasePreview = {
  id: string;
  title: string;
  category: string;
  description: string;
  beforeSrc: string;
  afterSrc: string;
  isDemonstration: true;
};

export type HomeFaq = {
  id: string;
  question: string;
  answer: string;
};
