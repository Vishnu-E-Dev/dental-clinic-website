import type {
  ConsoleTestimonial,
  TestimonialSortKey,
  TestimonialStatus,
} from "@/types/console-testimonial";

export function formatTestimonialDate(iso: string): string {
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

export function filterAndSortTestimonials(
  items: ConsoleTestimonial[],
  opts: {
    search: string;
    status: TestimonialStatus | "all";
    featured: "all" | "featured" | "standard";
    sort: TestimonialSortKey;
  },
): ConsoleTestimonial[] {
  const q = opts.search.trim().toLowerCase();
  let rows = items.filter((item) => {
    if (opts.status !== "all" && item.status !== opts.status) return false;
    if (opts.featured === "featured" && !item.featured) return false;
    if (opts.featured === "standard" && item.featured) return false;
    if (!q) return true;
    const hay = [item.patientName, item.treatment, item.quote]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });

  rows = [...rows].sort((a, b) => {
    switch (opts.sort) {
      case "oldest":
        return (
          new Date(a.submittedAt).getTime() - new Date(b.submittedAt).getTime()
        );
      case "rating-desc":
        return b.rating - a.rating;
      case "name-asc":
        return a.patientName.localeCompare(b.patientName);
      case "status-asc":
        return a.status.localeCompare(b.status);
      case "newest":
      default:
        return (
          new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
        );
    }
  });

  return rows;
}

export function paginateTestimonials<T>(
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
