import type {
  BlogSortKey,
  BlogStatus,
  ConsoleBlog,
} from "@/types/console-blog";
import type { BlogCategory } from "@/types/blog";

export function formatBlogDate(iso: string | null): string {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function slugifyBlogTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

export function filterAndSortBlogs(
  blogs: ConsoleBlog[],
  opts: {
    search: string;
    status: BlogStatus | "all";
    category: BlogCategory | "all";
    sort: BlogSortKey;
  },
): ConsoleBlog[] {
  const q = opts.search.trim().toLowerCase();
  let rows = blogs.filter((blog) => {
    if (opts.status !== "all" && blog.status !== opts.status) return false;
    if (opts.category !== "all" && blog.category !== opts.category) return false;
    if (!q) return true;
    const hay = [
      blog.title,
      blog.slug,
      blog.excerpt,
      blog.category,
      blog.authorName,
      blog.tags.join(" "),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });

  rows = [...rows].sort((a, b) => {
    switch (opts.sort) {
      case "oldest":
        return (
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
      case "title-asc":
        return a.title.localeCompare(b.title);
      case "title-desc":
        return b.title.localeCompare(a.title);
      case "status-asc":
        return a.status.localeCompare(b.status);
      case "newest":
      default:
        return (
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        );
    }
  });

  return rows;
}

export function paginateBlogs<T>(
  items: T[],
  page: number,
  pageSize: number,
): { items: T[]; totalPages: number; page: number } {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    totalPages,
    page: safePage,
  };
}
