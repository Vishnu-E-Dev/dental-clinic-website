export const TESTIMONIAL_STATUSES = [
  "published",
  "pending",
  "hidden",
] as const;
export type TestimonialStatus = (typeof TESTIMONIAL_STATUSES)[number];

export const TESTIMONIAL_STATUS_LABELS: Record<TestimonialStatus, string> = {
  published: "Published",
  pending: "Pending",
  hidden: "Hidden",
};

export const TESTIMONIAL_MEDIA_TYPES = ["image", "video"] as const;
export type TestimonialMediaType = (typeof TESTIMONIAL_MEDIA_TYPES)[number];

export type ConsoleTestimonial = {
  id: string;
  patientName: string;
  treatment: string;
  quote: string;
  rating: number;
  imageSrc: string;
  imagePublicId?: string;
  mediaType: TestimonialMediaType;
  videoUrl: string;
  featured: boolean;
  status: TestimonialStatus;
  consentGiven?: boolean;
  sortOrder?: number;
  submittedAt: string;
  updatedAt: string;
  createdAt?: string | null;
};

export type TestimonialStats = {
  total: number;
  published: number;
  pending: number;
  hidden: number;
};

export type TestimonialSortKey =
  | "newest"
  | "oldest"
  | "rating-desc"
  | "name-asc"
  | "status-asc";
