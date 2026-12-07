"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Archive,
  ChevronLeft,
  ChevronRight,
  FileText,
  FilePenLine,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { BlogDeleteDialog } from "@/components/console/blogs/blog-delete-dialog";
import { BlogPreviewDialog } from "@/components/console/blogs/blog-preview-dialog";
import { BlogsTable } from "@/components/console/blogs/blogs-table";
import { KpiCard } from "@/components/console/dashboard/kpi-card";
import { adminToast } from "@/components/providers/admin-toaster";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { consoleRoutes } from "@/config/console-routes";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import {
  useBlogMutations,
  useBlogStatsQuery,
  useBlogsListQuery,
} from "@/hooks/use-blogs-queries";
import { cn } from "@/lib/utils";
import { useBlogsUIStore } from "@/stores/blogsUI.store";
import type { BlogCategory } from "@/types/blog";
import {
  BLOG_CATEGORIES,
  BLOG_STATUSES,
  BLOG_STATUS_LABELS,
  type BlogSortKey,
  type BlogStatus,
  type ConsoleBlog,
} from "@/types/console-blog";

const PAGE_SIZE = 8;

export function BlogsListPage() {
  const reduceMotion = useReducedMotion();
  const {
    search,
    debouncedSearch,
    status,
    category,
    sort,
    page,
    filtersOpen,
    setSearch,
    setDebouncedSearch,
    setStatus,
    setCategory,
    setSort,
    setPage,
    setFiltersOpen,
    resetFilters,
  } = useBlogsUIStore();

  const [preview, setPreview] = useState<ConsoleBlog | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ConsoleBlog | null>(null);

  const delayedSearch = useDebouncedValue(search, 300);
  useEffect(() => {
    if (delayedSearch !== debouncedSearch) setDebouncedSearch(delayedSearch);
  }, [delayedSearch, debouncedSearch, setDebouncedSearch]);

  const listParams = useMemo(
    () => ({
      search: debouncedSearch,
      status,
      category,
      sort,
      page,
      pageSize: PAGE_SIZE,
    }),
    [debouncedSearch, status, category, sort, page],
  );

  const listQuery = useBlogsListQuery(listParams);
  const statsQuery = useBlogStatsQuery();
  const { remove } = useBlogMutations();

  const blogs = listQuery.data?.data ?? [];
  const meta = listQuery.data?.meta;
  const stats = statsQuery.data ?? {
    total: 0,
    published: 0,
    draft: 0,
    archived: 0,
  };
  const loading = listQuery.isPending && !listQuery.data;
  const error = listQuery.error;

  useEffect(() => {
    if (meta && page > meta.totalPages) setPage(meta.totalPages);
  }, [meta, page, setPage]);

  const hasActiveFilters =
    Boolean(debouncedSearch.trim()) ||
    status !== "all" ||
    category !== "all";

  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      await remove.mutateAsync(deleteTarget.id);
      adminToast.success(`Deleted “${deleteTarget.title}”`);
      setDeleteTarget(null);
    } catch (e) {
      adminToast.error(e instanceof Error ? e.message : "Delete failed");
    }
  }

  return (
    <div className="space-y-6">
      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[1.5rem] border border-sky-100 bg-[linear-gradient(135deg,#0f2742_0%,#0b4f8a_48%,#176bce_100%)] p-6 text-white shadow-[0_20px_50px_rgb(15_39_66/0.18)] md:p-7 dark:border-slate-800"
      >
        <div
          className="pointer-events-none absolute -top-16 right-0 size-56 rounded-full bg-sky-300/20 blur-3xl"
          aria-hidden
        />
        <div className="relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-sky-100/85 uppercase">
              Content library
            </p>
            <h1 className="font-heading mt-2 text-[clamp(1.7rem,3vw,2.2rem)] font-bold tracking-[-0.03em] text-white">
              Blog Management
            </h1>
            <p className="mt-2 max-w-xl text-sm text-sky-50/90">
              Create and manage educational articles shown on the public Blog
              page — including featured imagery, categories, authors and SEO.
            </p>
          </div>
          <Button
            type="button"
            className="h-11 gap-1.5 rounded-lg border border-white/45 bg-white/12 px-4 text-sm font-semibold text-white hover:bg-white/20"
            render={<Link href={consoleRoutes.blogsAdd} />}
          >
            <Plus className="size-3.5" />
            Add Blog
          </Button>
        </div>
      </motion.section>

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
          {error instanceof Error ? error.message : "Failed to load blogs."}{" "}
          <button
            type="button"
            className="underline"
            onClick={() => void listQuery.refetch()}
          >
            Retry
          </button>
        </div>
      ) : null}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Total blogs" value={stats.total} hint="All articles" icon={FileText} />
        <KpiCard
          label="Published"
          value={stats.published}
          hint="Live on website"
          icon={Sparkles}
          accent="success"
          delay={0.05}
        />
        <KpiCard
          label="Draft"
          value={stats.draft}
          hint="Work in progress"
          icon={FilePenLine}
          accent="warning"
          delay={0.1}
        />
        <KpiCard
          label="Archived"
          value={stats.archived}
          hint="Hidden from site"
          icon={Archive}
          accent="primary"
          delay={0.15}
        />
      </section>

      <section className="rounded-2xl border border-sky-100 bg-white/90 p-3 md:p-4 dark:border-slate-800 dark:bg-slate-950/50">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-slate-400" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title, slug, author, tags…"
              className="h-9 pl-8 text-xs md:text-sm"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 rounded-full gap-1 px-3 text-xs"
              onClick={() => setFiltersOpen(!filtersOpen)}
            >
              <SlidersHorizontal className="size-3.5" />
              Filters
            </Button>
            {hasActiveFilters ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-8 rounded-full px-3 text-xs"
                onClick={resetFilters}
              >
                Clear
              </Button>
            ) : null}
          </div>
        </div>

        {filtersOpen ? (
          <div className="mt-3 grid gap-2 border-t border-sky-100 pt-3 sm:grid-cols-3 dark:border-slate-800">
            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as BlogStatus | "all")
              }
              className="h-9 rounded-md border border-input bg-transparent px-2.5 text-xs dark:bg-slate-950"
            >
              <option value="all">All statuses</option>
              {BLOG_STATUSES.map((value) => (
                <option key={value} value={value}>
                  {BLOG_STATUS_LABELS[value]}
                </option>
              ))}
            </select>
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as BlogCategory | "all")
              }
              className="h-9 rounded-md border border-input bg-transparent px-2.5 text-xs dark:bg-slate-950"
            >
              <option value="all">All categories</option>
              {BLOG_CATEGORIES.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as BlogSortKey)}
              className="h-9 rounded-md border border-input bg-transparent px-2.5 text-xs dark:bg-slate-950"
            >
              <option value="newest">Sort: recently updated</option>
              <option value="oldest">Sort: oldest first</option>
              <option value="title-asc">Sort: title A–Z</option>
              <option value="title-desc">Sort: title Z–A</option>
              <option value="status-asc">Sort: status</option>
            </select>
          </div>
        ) : null}
      </section>

      {loading ? (
        <BlogsTable blogs={[]} loading onPreview={setPreview} onDelete={setDeleteTarget} />
      ) : (meta?.total ?? 0) === 0 ? (
        <BlogsEmptyState hasFilters={hasActiveFilters} onClear={resetFilters} />
      ) : (
        <>
          <BlogsTable
            blogs={blogs}
            onPreview={setPreview}
            onDelete={setDeleteTarget}
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              {meta?.total ?? 0} article{(meta?.total ?? 0) === 1 ? "" : "s"} ·
              Page {meta?.page ?? page} of {meta?.totalPages ?? 1}
            </p>
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="size-8 rounded-full"
                disabled={(meta?.page ?? page) <= 1}
                onClick={() => setPage(page - 1)}
              >
                <ChevronLeft className="size-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className={cn("size-8 rounded-full")}
                disabled={(meta?.page ?? page) >= (meta?.totalPages ?? 1)}
                onClick={() => setPage(page + 1)}
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </>
      )}

      <BlogPreviewDialog
        blog={preview}
        open={Boolean(preview)}
        onOpenChange={(open) => {
          if (!open) setPreview(null);
        }}
      />
      <BlogDeleteDialog
        blog={deleteTarget}
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        loading={remove.isPending}
        onConfirm={() => void confirmDelete()}
      />
    </div>
  );
}

function BlogsEmptyState({
  hasFilters,
  onClear,
}: {
  hasFilters: boolean;
  onClear: () => void;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-sky-200 bg-white px-6 py-16 text-center shadow-sm dark:border-slate-700 dark:bg-slate-950/40">
      <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-sky-50 text-[#0b4f8a] dark:bg-sky-950/50 dark:text-sky-300">
        <FileText className="size-6" />
      </div>
      <h2 className="font-heading mt-4 text-xl font-semibold text-navy dark:text-slate-100">
        {hasFilters ? "No blogs match your filters" : "No blogs yet"}
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        {hasFilters
          ? "Try clearing search or filters to see all articles."
          : "Create your first article for the public Blog page."}
      </p>
      {hasFilters ? (
        <Button
          type="button"
          variant="outline"
          className="mt-5 rounded-full"
          onClick={onClear}
        >
          Clear filters
        </Button>
      ) : null}
    </div>
  );
}