import type { BlogStats, ConsoleBlog } from "@/types/console-blog";

/** Mock seed removed — admin blogs load from the API. */
export const consoleBlogsMock: ConsoleBlog[] = [];

export function computeBlogStats(blogs: ConsoleBlog[]): BlogStats {
  return {
    total: blogs.length,
    published: blogs.filter((b) => b.status === "published").length,
    draft: blogs.filter((b) => b.status === "draft").length,
    archived: blogs.filter((b) => b.status === "archived").length,
  };
}
