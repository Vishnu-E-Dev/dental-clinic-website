"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ChevronDown,
  Eye,
  ImagePlus,
  Save,
  Send,
  X,
} from "lucide-react";
import { BlogPreviewDialog } from "@/components/console/blogs/blog-preview-dialog";
import { ConsolePageToolbar } from "@/components/console/console-page-toolbar";
import { ConsoleRichTextEditor } from "@/components/console/shared/console-rich-text-editor";
import { adminToast } from "@/components/providers/admin-toaster";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { consoleRoutes } from "@/config/console-routes";
import {
  useBlogDetailQuery,
  useBlogMutations,
} from "@/hooks/use-blogs-queries";
import { BlogsApiError, type ConsoleBlogInput } from "@/lib/blogs-admin-api";
import { slugifyBlogTitle } from "@/lib/console-blogs";
import type { BlogCategory } from "@/types/blog";
import {
  BLOG_CATEGORIES,
  type BlogStatus,
  type ConsoleBlog,
} from "@/types/console-blog";

type BlogFormValues = {
  title: string;
  slug: string;
  excerpt: string;
  category: BlogCategory;
  authorName: string;
  authorRole: string;
  tags: string;
  imageSrc: string;
  imagePublicId: string;
  imageAlt: string;
  contentHtml: string;
  readingTimeMinutes: number;
  featured: boolean;
  trending: boolean;
  seoTitle: string;
  seoDescription: string;
};

type BlogFormPageProps = {
  mode: "create" | "edit";
  blogId?: string;
};

function emptyForm(): BlogFormValues {
  return {
    title: "",
    slug: "",
    excerpt: "",
    category: "Preventive Dentistry",
    authorName: "Dr. Priya Nair",
    authorRole: "Cosmetic Dentistry",
    tags: "",
    imageSrc: "",
    imagePublicId: "",
    imageAlt: "",
    contentHtml: "",
    readingTimeMinutes: 5,
    featured: false,
    trending: false,
    seoTitle: "",
    seoDescription: "",
  };
}

function fromBlog(blog: ConsoleBlog): BlogFormValues {
  return {
    title: blog.title,
    slug: blog.slug,
    excerpt: blog.excerpt,
    category: blog.category,
    authorName: blog.authorName,
    authorRole: blog.authorRole,
    tags: blog.tags.join(", "),
    imageSrc: blog.imageSrc,
    imagePublicId: blog.imagePublicId ?? "",
    imageAlt: blog.imageAlt,
    contentHtml: blog.contentHtml,
    readingTimeMinutes: blog.readingTimeMinutes,
    featured: blog.featured,
    trending: blog.trending,
    seoTitle: blog.seoTitle,
    seoDescription: blog.seoDescription,
  };
}

export function BlogFormPage({ mode, blogId }: BlogFormPageProps) {
  const router = useRouter();
  const detailQuery = useBlogDetailQuery(
    blogId ?? "",
    mode === "edit" && Boolean(blogId),
  );
  const existing = detailQuery.data ?? null;
  const { create, update, uploadImage } = useBlogMutations();

  const [form, setForm] = useState<BlogFormValues>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof BlogFormValues, string>>>({});
  const [slugTouched, setSlugTouched] = useState(mode === "edit");
  const [formReady, setFormReady] = useState(mode === "create");
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (mode !== "edit" || !existing) return;
    setForm(fromBlog(existing));
    setSlugTouched(true);
    setFormReady(true);
  }, [mode, existing]);

  const saving = create.isPending || update.isPending;
  const loadingEdit = mode === "edit" && detailQuery.isPending && !existing;

  function patch<K extends keyof BlogFormValues>(key: K, value: BlogFormValues[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof BlogFormValues, string>> = {};
    if (form.title.trim().length < 4) next.title = "Enter a title (min 4 characters).";
    if (form.slug.trim().length < 3) next.slug = "Enter a URL slug.";
    if (form.excerpt.trim().length < 12)
      next.excerpt = "Add a short description for cards.";
    if (!form.authorName.trim()) next.authorName = "Author name is required.";
    if (!form.imageSrc.trim()) next.imageSrc = "Add a featured image URL or upload.";
    if (form.contentHtml.trim().length < 20)
      next.contentHtml = "Add article content before saving.";
    if (form.seoDescription.length > 160)
      next.seoDescription = "Meta description should stay under 160 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function buildPreviewBlog(status: BlogStatus): ConsoleBlog {
    return {
      id: existing?.id ?? "preview",
      title: form.title.trim() || "Untitled article",
      slug: form.slug.trim() || "untitled",
      excerpt: form.excerpt.trim(),
      category: form.category,
      authorName: form.authorName.trim(),
      authorRole: form.authorRole.trim(),
      authorImageSrc:
        existing?.authorImageSrc ||
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80",
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      imageSrc:
        form.imageSrc ||
        "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1400&q=85",
      imageAlt: form.imageAlt || form.title,
      contentHtml: form.contentHtml,
      readingTimeMinutes: form.readingTimeMinutes || 5,
      featured: form.featured,
      trending: form.trending,
      status,
      seoTitle: form.seoTitle || form.title,
      seoDescription: form.seoDescription || form.excerpt,
      publishedAt:
        status === "published"
          ? existing?.publishedAt || new Date().toISOString()
          : null,
      updatedAt: new Date().toISOString(),
      createdAt: existing?.createdAt || new Date().toISOString(),
    };
  }

  function buildPayload(status: BlogStatus): ConsoleBlogInput {
    return {
      title: form.title.trim(),
      slug: form.slug.trim(),
      excerpt: form.excerpt.trim(),
      category: form.category,
      authorName: form.authorName.trim(),
      authorRole: form.authorRole.trim(),
      authorImageSrc: existing?.authorImageSrc,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      imageSrc: form.imageSrc.trim(),
      imagePublicId: form.imagePublicId || undefined,
      imageAlt: form.imageAlt.trim() || form.title.trim(),
      contentHtml: form.contentHtml,
      readingTimeMinutes: form.readingTimeMinutes || 5,
      featured: form.featured,
      trending: form.trending,
      status,
      seoTitle: form.seoTitle.trim() || form.title.trim(),
      seoDescription: form.seoDescription.trim() || form.excerpt.trim(),
    };
  }

  async function persist(status: BlogStatus) {
    if (!validate()) {
      adminToast.error("Please fix the highlighted fields.");
      return;
    }
    const payload = buildPayload(status);
    try {
      if (mode === "edit" && blogId) {
        await update.mutateAsync({ id: blogId, input: payload });
        adminToast.success(
          status === "published" ? "Blog published" : "Draft saved",
        );
      } else {
        await create.mutateAsync(payload);
        adminToast.success(
          status === "published"
            ? "Blog created & published"
            : "Draft saved",
        );
      }
      router.push(consoleRoutes.blogs);
    } catch (err) {
      adminToast.error(
        err instanceof BlogsApiError
          ? err.message
          : "Something went wrong while saving.",
      );
    }
  }

  async function onImageFile(file: File | null) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      adminToast.error("Please choose an image file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      adminToast.error("Image must be 5MB or smaller.");
      return;
    }
    try {
      adminToast.message("Uploading image…");
      const uploaded = await uploadImage.mutateAsync(file);
      patch("imageSrc", uploaded.url);
      patch("imagePublicId", uploaded.publicId || uploaded.storageKey);
      if (!form.imageAlt) patch("imageAlt", form.title || file.name);
      adminToast.success("Featured image uploaded");
    } catch (err) {
      adminToast.error(
        err instanceof BlogsApiError
          ? err.message
          : "Image upload failed. Try again.",
      );
    }
  }

  const field = "h-11 rounded-md";
  const selectField =
    "h-11 w-full cursor-pointer appearance-none rounded-md border border-input bg-background px-3 pr-9 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40";
  const areaField = "rounded-md";

  if (mode === "edit" && detailQuery.isError) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-6 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
        {detailQuery.error instanceof Error
          ? detailQuery.error.message
          : "Could not load this blog."}{" "}
        <Link href={consoleRoutes.blogs} className="underline">
          Back to blogs
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-8 [&_input]:placeholder:text-[0.8125rem] [&_input]:placeholder:font-normal [&_textarea]:placeholder:text-[0.8125rem] [&_textarea]:placeholder:font-normal [&_select]:text-sm [&_select]:font-normal">
      {loadingEdit || !formReady ? (
        <p className="text-sm text-muted-foreground">Loading article…</p>
      ) : null}
      <ConsolePageToolbar>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-8 gap-1 rounded-full px-3 text-xs"
          render={<Link href={consoleRoutes.blogs} />}
        >
          <ArrowLeft className="size-3.5" />
          Back
        </Button>
        <div className="ml-auto flex flex-wrap items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 gap-1 rounded-full px-3 text-xs"
            disabled={saving}
            onClick={() => setPreviewOpen(true)}
          >
            <Eye className="size-3.5" />
            Preview
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 gap-1 rounded-full px-3 text-xs"
            disabled={saving || loadingEdit || !formReady}
            onClick={() => void persist("draft")}
          >
            <Save className="size-3.5" />
            Save as Draft
          </Button>
          <Button
            type="button"
            size="sm"
            className="h-8 gap-1 rounded-full px-3 text-xs"
            disabled={saving || loadingEdit || !formReady}
            onClick={() => void persist("published")}
          >
            <Send className="size-3.5" />
            {saving ? "Saving…" : "Publish"}
          </Button>
        </div>
      </ConsolePageToolbar>

      <section className="overflow-hidden rounded-[1.35rem] border border-sky-100 bg-[linear-gradient(135deg,#0f2742_0%,#0b4f8a_55%,#176bce_100%)] p-6 text-white dark:border-slate-800">
        <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-sky-100/85 uppercase">
          {mode === "edit" ? "Edit article" : "New article"}
        </p>
        <h1 className="font-heading mt-2 text-[clamp(1.5rem,2.6vw,2rem)] font-bold tracking-[-0.03em]">
          {mode === "edit" ? "Edit Blog" : "Add Blog"}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-sky-50/90">
          Fields mirror the public Blog cards and article detail — title, excerpt,
          category, featured image, author, tags, body content and SEO.
        </p>
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-5">
          <section className="space-y-4 rounded-2xl border border-sky-100 bg-white/90 p-5 dark:border-slate-800 dark:bg-slate-950/50">
            <h2 className="font-heading text-base font-semibold text-navy dark:text-slate-100">
              Article details
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="blog-title">Title</Label>
                <Input
                  id="blog-title"
                  value={form.title}
                  className={field}
                  onChange={(e) => {
                    const title = e.target.value;
                    patch("title", title);
                    if (!slugTouched) patch("slug", slugifyBlogTitle(title));
                  }}
                />
                {errors.title ? (
                  <p className="text-sm text-red-600">{errors.title}</p>
                ) : null}
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="blog-slug">Slug</Label>
                <Input
                  id="blog-slug"
                  value={form.slug}
                  className={field}
                  onChange={(e) => {
                    setSlugTouched(true);
                    patch("slug", slugifyBlogTitle(e.target.value));
                  }}
                />
                {errors.slug ? (
                  <p className="text-sm text-red-600">{errors.slug}</p>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    Public URL: /blog/{form.slug || "…"}
                  </p>
                )}
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="blog-excerpt">Short description</Label>
                <Textarea
                  id="blog-excerpt"
                  rows={3}
                  value={form.excerpt}
                  className={areaField}
                  onChange={(e) => patch("excerpt", e.target.value)}
                />
                {errors.excerpt ? (
                  <p className="text-sm text-red-600">{errors.excerpt}</p>
                ) : null}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="blog-category">Category</Label>
                <div className="relative">
                  <select
                    id="blog-category"
                    value={form.category}
                    className={selectField}
                    onChange={(e) =>
                      patch("category", e.target.value as BlogCategory)
                    }
                  >
                    {BLOG_CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-400"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="blog-reading">Reading time (minutes)</Label>
                <Input
                  id="blog-reading"
                  type="number"
                  min={1}
                  max={60}
                  value={form.readingTimeMinutes}
                  className={field}
                  onChange={(e) =>
                    patch("readingTimeMinutes", Number(e.target.value) || 1)
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="blog-author">Author name</Label>
                <Input
                  id="blog-author"
                  value={form.authorName}
                  className={field}
                  onChange={(e) => patch("authorName", e.target.value)}
                />
                {errors.authorName ? (
                  <p className="text-sm text-red-600">{errors.authorName}</p>
                ) : null}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="blog-author-role">Author role</Label>
                <Input
                  id="blog-author-role"
                  value={form.authorRole}
                  className={field}
                  onChange={(e) => patch("authorRole", e.target.value)}
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="blog-tags">Tags</Label>
                <Input
                  id="blog-tags"
                  value={form.tags}
                  placeholder="checkups, prevention, oral health"
                  className={field}
                  onChange={(e) => patch("tags", e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Comma-separated tags for filtering and related discovery.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-3 rounded-2xl border border-sky-100 bg-white/90 p-5 dark:border-slate-800 dark:bg-slate-950/50">
            <h2 className="font-heading text-base font-semibold text-navy dark:text-slate-100">
              Blog content
            </h2>
            <ConsoleRichTextEditor
              value={form.contentHtml}
              onChange={(value) => patch("contentHtml", value)}
              error={errors.contentHtml}
            />
          </section>

          <section className="space-y-4 rounded-2xl border border-sky-100 bg-white/90 p-5 dark:border-slate-800 dark:bg-slate-950/50">
            <h2 className="font-heading text-base font-semibold text-navy dark:text-slate-100">
              SEO
            </h2>
            <div className="space-y-1.5">
              <Label htmlFor="blog-seo-title">SEO title</Label>
              <Input
                id="blog-seo-title"
                value={form.seoTitle}
                className={field}
                onChange={(e) => patch("seoTitle", e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="blog-seo-desc">Meta description</Label>
              <Textarea
                id="blog-seo-desc"
                rows={3}
                value={form.seoDescription}
                className={areaField}
                onChange={(e) => patch("seoDescription", e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                {form.seoDescription.length}/160 characters
              </p>
              {errors.seoDescription ? (
                <p className="text-sm text-red-600">{errors.seoDescription}</p>
              ) : null}
            </div>
          </section>
        </div>

        <aside className="space-y-5 xl:sticky xl:top-24 xl:self-start">
          <section className="space-y-3 rounded-2xl border border-sky-100 bg-white/90 p-4 dark:border-slate-800 dark:bg-slate-950/50">
            <h2 className="font-heading text-sm font-semibold text-navy dark:text-slate-100">
              Featured image
            </h2>
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-dashed border-sky-200 bg-sky-50/50 dark:border-slate-700 dark:bg-slate-900/40">
              {form.imageSrc ? (
                <>
                  <Image
                    src={form.imageSrc}
                    alt={form.imageAlt || "Featured preview"}
                    fill
                    className="object-cover"
                    sizes="320px"
                  />
                  <button
                    type="button"
                    className="absolute top-2 right-2 inline-flex size-8 items-center justify-center rounded-full bg-white/90 text-navy shadow"
                    onClick={() => patch("imageSrc", "")}
                    aria-label="Remove image"
                  >
                    <X className="size-4" />
                  </button>
                </>
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-2 px-4 text-center text-xs text-slate-500">
                  <ImagePlus className="size-6 text-sky-600" />
                  Upload or paste an image URL used on Blog cards and detail heroes.
                </div>
              )}
            </div>
            <Input
              value={form.imageSrc}
              placeholder="https://… or upload below"
              className={field}
              onChange={(e) => patch("imageSrc", e.target.value)}
            />
            {errors.imageSrc ? (
              <p className="text-sm text-red-600">{errors.imageSrc}</p>
            ) : null}
            <Input
              value={form.imageAlt}
              placeholder="Image alt text"
              className={field}
              onChange={(e) => patch("imageAlt", e.target.value)}
            />
            <label className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-sky-200 bg-white px-3 text-xs font-medium text-navy hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
              <ImagePlus className="size-3.5" />
              Upload image
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => void onImageFile(e.target.files?.[0] ?? null)}
              />
            </label>
          </section>

          <section className="space-y-3 rounded-2xl border border-sky-100 bg-white/90 p-4 dark:border-slate-800 dark:bg-slate-950/50">
            <h2 className="font-heading text-sm font-semibold text-navy dark:text-slate-100">
              Visibility
            </h2>
            <label className="flex items-center justify-between gap-3 text-sm">
              <span>Featured on Blog</span>
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => patch("featured", e.target.checked)}
                className="size-4 accent-[#0b4f8a]"
              />
            </label>
            <label className="flex items-center justify-between gap-3 text-sm">
              <span>Trending</span>
              <input
                type="checkbox"
                checked={form.trending}
                onChange={(e) => patch("trending", e.target.checked)}
                className="size-4 accent-[#0b4f8a]"
              />
            </label>
          </section>
        </aside>
      </div>

      <BlogPreviewDialog
        blog={buildPreviewBlog(existing?.status ?? "draft")}
        open={previewOpen}
        onOpenChange={setPreviewOpen}
      />
    </div>
  );
}
