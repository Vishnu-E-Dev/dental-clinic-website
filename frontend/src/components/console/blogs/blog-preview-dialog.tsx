"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { BlogStatusBadge } from "@/components/console/blogs/blog-status-badge";
import { formatBlogDate } from "@/lib/console-blogs";
import type { ConsoleBlog } from "@/types/console-blog";

type BlogPreviewDialogProps = {
  blog: ConsoleBlog | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function BlogPreviewDialog({
  blog,
  open,
  onOpenChange,
}: BlogPreviewDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        overlayClassName="bg-[#0b4f8a]/35 backdrop-blur-sm"
        className="z-[60] max-h-[90vh] w-full max-w-2xl gap-0 overflow-hidden rounded-2xl border border-sky-100 p-0 sm:max-w-2xl dark:border-slate-800"
      >
        <div className="border-b border-sky-100 bg-[linear-gradient(135deg,#0f2742_0%,#0b4f8a_55%,#176bce_100%)] px-6 py-5 text-white dark:border-slate-800">
          <DialogHeader className="text-left">
            <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-sky-100/85 uppercase">
              Article preview
            </p>
            <DialogTitle className="font-heading text-xl font-bold text-white">
              {blog?.title ?? "Blog preview"}
            </DialogTitle>
            <DialogDescription className="text-sky-50/90">
              How this article will read on the public Blog page.
            </DialogDescription>
          </DialogHeader>
        </div>

        {blog ? (
          <div className="max-h-[65vh] space-y-4 overflow-y-auto px-6 py-5">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-sky-100 dark:border-slate-800">
              <Image
                src={blog.imageSrc}
                alt={blog.imageAlt || blog.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 640px"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <BlogStatusBadge status={blog.status} />
              <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-sky-800 dark:bg-sky-950/40 dark:text-sky-200">
                {blog.category}
              </span>
              <span className="text-xs text-slate-500">
                {formatBlogDate(blog.publishedAt)} · {blog.readingTimeMinutes}{" "}
                min read
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {blog.excerpt}
            </p>
            <div
              className="prose prose-sm max-w-none text-slate-700 dark:prose-invert dark:text-slate-300"
              dangerouslySetInnerHTML={{ __html: blog.contentHtml }}
            />
            <div className="rounded-xl border border-sky-100 bg-sky-50/60 px-4 py-3 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-300">
              <p>
                <span className="font-semibold text-navy dark:text-slate-100">
                  SEO title:
                </span>{" "}
                {blog.seoTitle || "—"}
              </p>
              <p className="mt-1">
                <span className="font-semibold text-navy dark:text-slate-100">
                  Meta description:
                </span>{" "}
                {blog.seoDescription || "—"}
              </p>
            </div>
          </div>
        ) : null}

        <div className="flex justify-end border-t border-sky-100 px-6 py-4 dark:border-slate-800">
          <Button
            type="button"
            variant="outline"
            className="rounded-full"
            onClick={() => onOpenChange(false)}
          >
            Close preview
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
