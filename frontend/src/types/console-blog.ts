import type { BlogCategory } from "@/types/blog";

export const BLOG_STATUSES = ["published", "draft", "archived"] as const;
export type BlogStatus = (typeof BLOG_STATUSES)[number];

export const BLOG_STATUS_LABELS: Record<BlogStatus, string> = {
  published: "Published",
  draft: "Draft",
  archived: "Archived",
};

export const BLOG_CATEGORIES: BlogCategory[] = [
  "Oral Health & Hygiene",
  "Cosmetic Dentistry",
  "Dental Implants",
  "Orthodontics & Clear Aligners",
  "Pediatric Dentistry",
  "Preventive Dentistry",
  "Dental Technology",
  "Treatment Aftercare",
  "Clinic News & Updates",
];

export type ConsoleBlog = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: BlogCategory;
  authorName: string;
  authorRole: string;
  authorImageSrc: string;
  tags: string[];
  imageSrc: string;
  imagePublicId?: string;
  imageAlt: string;
  contentHtml: string;
  readingTimeMinutes: number;
  featured: boolean;
  trending: boolean;
  status: BlogStatus;
  seoTitle: string;
  seoDescription: string;
  publishedAt: string | null;
  updatedAt: string;
  createdAt: string;
};

export type BlogStats = {
  total: number;
  published: number;
  draft: number;
  archived: number;
};

export type BlogSortKey =
  | "newest"
  | "oldest"
  | "title-asc"
  | "title-desc"
  | "status-asc";
