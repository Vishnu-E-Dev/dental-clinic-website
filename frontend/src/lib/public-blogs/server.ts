import "server-only";

import { getBackendBaseUrl } from "@/lib/auth/cookies";
import { htmlToBlogContentBlocks } from "@/lib/public-blogs/html-to-blocks";
import type { BlogArticle, BlogCategory } from "@/types/blog";
import type { BlogPreview } from "@/types/home";

type PublicBlogDto = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  publishedAt: string | null;
  updatedAt: string | null;
  readingTimeMinutes: number;
  imageSrc: string;
  imageAlt: string;
  author: {
    name: string;
    role: string;
    imageSrc: string;
    imageAlt: string;
  };
  tags: string[];
  featured?: boolean;
  trending?: boolean;
  contentHtml: string;
  seoTitle?: string;
  seoDescription?: string;
  relatedTreatmentSlugs?: string[];
};

type ApiSuccess<T> = { success: true; data: T };
type ApiFailure = { success: false; message?: string };

function formatDateLabel(iso: string | null | undefined) {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

function mapPublicBlog(dto: PublicBlogDto): BlogArticle {
  const publishedAt = dto.publishedAt || dto.updatedAt || new Date().toISOString();
  return {
    id: dto.id,
    slug: dto.slug,
    title: dto.title,
    excerpt: dto.excerpt,
    category: dto.category,
    dateLabel: formatDateLabel(dto.publishedAt),
    publishedAt,
    updatedAt: dto.updatedAt || publishedAt,
    readingTimeMinutes: dto.readingTimeMinutes || 5,
    imageSrc: dto.imageSrc,
    imageAlt: dto.imageAlt || dto.title,
    author: {
      name: dto.author?.name || "DentalCare Clinic",
      role: dto.author?.role || "Clinical team",
      imageSrc: dto.author?.imageSrc || "",
      imageAlt: dto.author?.imageAlt || dto.author?.name || "Author",
    },
    reviewer: {
      name: "DentalCare Clinical Desk",
      role: "Clinical review",
      imageSrc: "",
      imageAlt: "Clinical review",
    },
    featured: Boolean(dto.featured),
    trending: Boolean(dto.trending),
    relatedTreatmentSlugs: dto.relatedTreatmentSlugs || [],
    tags: dto.tags || [],
    content: htmlToBlogContentBlocks(dto.contentHtml || ""),
    contentHtml: dto.contentHtml || "",
    seoTitle: dto.seoTitle,
    seoDescription: dto.seoDescription,
    isDemonstration: false,
  };
}

function toPreview(article: BlogArticle): BlogPreview {
  return {
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    category: article.category,
    dateLabel: article.dateLabel,
    imageSrc: article.imageSrc,
    imageAlt: article.imageAlt,
    isDemonstration: false,
  };
}

async function fetchPublicJson<T>(path: string): Promise<T | null> {
  const base = getBackendBaseUrl();
  try {
    const response = await fetch(`${base}${path}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 30 },
    });
    const body = (await response.json()) as ApiSuccess<T> | ApiFailure;
    if (!response.ok || !body.success || !("data" in body)) {
      console.error("[public-blogs]", !body.success ? body.message : response.status);
      return null;
    }
    return body.data;
  } catch (error) {
    console.error("[public-blogs]", error);
    return null;
  }
}

export async function fetchPublishedBlogArticles(params?: {
  search?: string;
  category?: string;
  limit?: number;
}): Promise<BlogArticle[]> {
  const search = new URLSearchParams();
  if (params?.search) search.set("search", params.search);
  if (params?.category) search.set("category", params.category);
  if (params?.limit) search.set("limit", String(params.limit));
  const qs = search.toString();
  const data = await fetchPublicJson<PublicBlogDto[]>(
    `/api/blogs/public${qs ? `?${qs}` : ""}`,
  );
  return (data || []).map(mapPublicBlog);
}

export async function fetchHomeBlogPreviews(limit = 3): Promise<BlogPreview[]> {
  const data = await fetchPublicJson<PublicBlogDto[]>(
    `/api/blogs/public?homepage=true&limit=${limit}`,
  );
  return (data || []).map(mapPublicBlog).map(toPreview);
}

export async function fetchPublishedBlogBySlug(
  slug: string,
): Promise<BlogArticle | null> {
  const data = await fetchPublicJson<PublicBlogDto>(
    `/api/blogs/public/${encodeURIComponent(slug)}`,
  );
  return data ? mapPublicBlog(data) : null;
}

export async function fetchRelatedBlogArticles(
  slug: string,
  limit = 3,
): Promise<BlogArticle[]> {
  const data = await fetchPublicJson<PublicBlogDto[]>(
    `/api/blogs/public/${encodeURIComponent(slug)}/related?limit=${limit}`,
  );
  return (data || []).map(mapPublicBlog);
}

export async function fetchAdjacentBlogArticles(slug: string): Promise<{
  previous: BlogArticle | null;
  next: BlogArticle | null;
}> {
  const data = await fetchPublicJson<{
    previous: PublicBlogDto | null;
    next: PublicBlogDto | null;
  }>(`/api/blogs/public/${encodeURIComponent(slug)}/adjacent`);
  if (!data) return { previous: null, next: null };
  return {
    previous: data.previous ? mapPublicBlog(data.previous) : null,
    next: data.next ? mapPublicBlog(data.next) : null,
  };
}
