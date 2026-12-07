/** CMS-ready blog types for Next.js + future MongoDB documents. */

export type BlogCategory =
  | "Oral Health & Hygiene"
  | "Cosmetic Dentistry"
  | "Dental Implants"
  | "Orthodontics & Clear Aligners"
  | "Pediatric Dentistry"
  | "Preventive Dentistry"
  | "Dental Technology"
  | "Treatment Aftercare"
  | "Clinic News & Updates";

export type BlogAuthor = {
  name: string;
  role: string;
  imageSrc: string;
  imageAlt: string;
};

export type BlogContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; id: string; text: string }
  | { type: "list"; items: string[] }
  | { type: "tip"; title: string; text: string }
  | {
      type: "image";
      src: string;
      alt: string;
      caption?: string;
    };

export type BlogArticle = {
  /** Stable document id for CMS/MongoDB mapping. */
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  /** Homepage / card date label. */
  dateLabel: string;
  publishedAt: string;
  updatedAt: string;
  readingTimeMinutes: number;
  imageSrc: string;
  imageAlt: string;
  heroImageSrc?: string;
  author: BlogAuthor;
  reviewer: BlogAuthor;
  featured?: boolean;
  trending?: boolean;
  relatedTreatmentSlugs: string[];
  tags: string[];
  content: BlogContentBlock[];
  /** Raw HTML from admin editor when available. */
  contentHtml?: string;
  seoTitle?: string;
  seoDescription?: string;
  isDemonstration?: boolean;
};
