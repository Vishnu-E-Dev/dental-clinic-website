"use client";

import Image from "next/image";
import Link from "next/link";
import { BlogActionsMenu } from "@/components/console/blogs/blog-actions-menu";
import { BlogStatusBadge } from "@/components/console/blogs/blog-status-badge";
import { formatBlogDate } from "@/lib/console-blogs";
import { consoleRoutes } from "@/config/console-routes";
import { cn } from "@/lib/utils";
import type { ConsoleBlog } from "@/types/console-blog";

type BlogsTableProps = {
  blogs: ConsoleBlog[];
  loading?: boolean;
  onPreview: (blog: ConsoleBlog) => void;
  onDelete: (blog: ConsoleBlog) => void;
};

export function BlogsTable({
  blogs,
  loading,
  onPreview,
  onDelete,
}: BlogsTableProps) {
  if (loading) {
    return (
      <div className="space-y-2 rounded-2xl border border-sky-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/50">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="flex animate-pulse items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-900/60"
          >
            <div className="size-12 rounded-lg bg-slate-200 dark:bg-slate-800" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-3 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (blogs.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-sky-200 bg-sky-50/40 px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900/40">
        <p className="font-heading text-lg font-semibold text-navy dark:text-slate-100">
          No blogs found
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Adjust filters or create a new article for the public Blog page.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-sky-100 bg-white/90 dark:border-slate-800 dark:bg-slate-950/50">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-sky-100 bg-[#f5faff] text-[0.7rem] font-semibold tracking-[0.08em] text-slate-500 uppercase dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
            <tr>
              <th className="px-4 py-3">Article</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Author</th>
              <th className="px-4 py-3">Published</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((blog, index) => (
              <tr
                key={blog.id}
                className={cn(
                  "border-b border-sky-50 last:border-0 dark:border-slate-900",
                  index % 2 === 1 && "bg-sky-50/30 dark:bg-slate-900/30",
                )}
              >
                <td className="px-4 py-3">
                  <div className="flex min-w-[16rem] items-center gap-3">
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-lg border border-sky-100 bg-sky-50 dark:border-slate-700">
                      {blog.imageSrc ? (
                        <Image
                          src={blog.imageSrc}
                          alt={blog.imageAlt || blog.title}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      ) : null}
                    </div>
                    <div className="min-w-0">
                      <Link
                        href={consoleRoutes.blogEdit(blog.id)}
                        className="font-heading line-clamp-1 font-semibold text-navy hover:text-primary dark:text-slate-100"
                      >
                        {blog.title}
                      </Link>
                      <p className="mt-0.5 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                        /{blog.slug}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-sky-800 ring-1 ring-sky-200/80 dark:bg-sky-950/40 dark:text-sky-200 dark:ring-sky-800/60">
                    {blog.category}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <p className="font-medium text-navy dark:text-slate-100">
                    {blog.authorName}
                  </p>
                  <p className="text-xs text-slate-500">{blog.authorRole}</p>
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-slate-600 dark:text-slate-300">
                  {formatBlogDate(blog.publishedAt)}
                </td>
                <td className="px-4 py-3">
                  <BlogStatusBadge status={blog.status} />
                </td>
                <td className="px-4 py-3 text-right">
                  <BlogActionsMenu
                    blog={blog}
                    onPreview={onPreview}
                    onDelete={onDelete}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
