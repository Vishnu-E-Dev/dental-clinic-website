import { adminApiFetch, ApiClientError } from "@/lib/apiClient";
import type {
  BlogSortKey,
  BlogStats,
  BlogStatus,
  ConsoleBlog,
} from "@/types/console-blog";
import type { BlogCategory } from "@/types/blog";

type ApiSuccess<T> = {
  success: true;
  data: T;
  meta?: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
};

type ApiFailure = {
  success: false;
  message: string;
  errors?: Record<string, string[] | string>;
};

export class BlogsApiError extends Error {
  errors?: Record<string, string[] | string>;

  constructor(message: string, errors?: Record<string, string[] | string>) {
    super(message);
    this.name = "BlogsApiError";
    this.errors = errors;
  }
}

async function parseResponse<T>(response: Response): Promise<{
  data: T;
  meta?: ApiSuccess<T>["meta"];
}> {
  const json = (await response.json()) as ApiSuccess<T> | ApiFailure;
  if (!response.ok || !json.success) {
    const failure = json as ApiFailure;
    throw new BlogsApiError(
      failure.message || "Request failed",
      failure.errors,
    );
  }
  return {
    data: (json as ApiSuccess<T>).data,
    meta: (json as ApiSuccess<T>).meta,
  };
}

async function adminRequest<T>(path: string, init?: RequestInit) {
  try {
    const response = await adminApiFetch(`/api/admin/blogs${path}`, init);
    return parseResponse<T>(response);
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw new BlogsApiError(error.message, error.errors);
    }
    throw error;
  }
}

export type BlogListQuery = {
  search: string;
  status: BlogStatus | "all";
  category: BlogCategory | "all";
  sort: BlogSortKey;
  page: number;
  pageSize: number;
};

export type ConsoleBlogInput = {
  title: string;
  slug?: string;
  excerpt: string;
  category: BlogCategory;
  authorName: string;
  authorRole?: string;
  authorImageSrc?: string;
  authorImagePublicId?: string;
  tags?: string[] | string;
  imageSrc: string;
  imagePublicId?: string;
  imageAlt?: string;
  contentHtml: string;
  readingTimeMinutes?: number;
  featured?: boolean;
  trending?: boolean;
  status?: BlogStatus;
  seoTitle?: string;
  seoDescription?: string;
  relatedTreatmentSlugs?: string[];
};

export async function fetchAdminBlogs(params: BlogListQuery) {
  const search = new URLSearchParams({
    search: params.search || "",
    status: params.status,
    category: params.category === "all" ? "all" : params.category,
    sort: params.sort,
    page: String(params.page),
    pageSize: String(params.pageSize),
  });
  return adminRequest<ConsoleBlog[]>(`?${search.toString()}`);
}

export async function fetchAdminBlogStats() {
  const result = await adminRequest<BlogStats>("/stats");
  return result.data;
}

export async function fetchAdminBlogById(id: string) {
  const result = await adminRequest<ConsoleBlog>(`/${id}`);
  return result.data;
}

export async function createAdminBlog(input: ConsoleBlogInput) {
  const result = await adminRequest<ConsoleBlog>("", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return result.data;
}

export async function updateAdminBlog(id: string, input: Partial<ConsoleBlogInput>) {
  const result = await adminRequest<ConsoleBlog>(`/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
  return result.data;
}

export async function deleteAdminBlog(id: string) {
  await adminRequest<{ deleted: boolean }>(`/${id}`, { method: "DELETE" });
}

export async function setAdminBlogStatus(id: string, status: BlogStatus) {
  const result = await adminRequest<ConsoleBlog>(`/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
  return result.data;
}

export async function setAdminBlogFeatured(id: string, featured: boolean) {
  const result = await adminRequest<ConsoleBlog>(`/${id}/featured`, {
    method: "PATCH",
    body: JSON.stringify({ featured }),
  });
  return result.data;
}

export async function setAdminBlogTrending(id: string, trending: boolean) {
  const result = await adminRequest<ConsoleBlog>(`/${id}/trending`, {
    method: "PATCH",
    body: JSON.stringify({ trending }),
  });
  return result.data;
}

export async function uploadAdminBlogImage(file: File) {
  const form = new FormData();
  form.append("image", file);
  const result = await adminRequest<{
    url: string;
    storageKey: string;
    publicId: string;
    width?: number;
    height?: number;
  }>("/upload-image", {
    method: "POST",
    body: form,
  });
  return result.data;
}
