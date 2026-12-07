"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  EyeOff,
  MessageSquareQuote,
  Plus,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { KpiCard } from "@/components/console/dashboard/kpi-card";
import { TestimonialDeleteDialog } from "@/components/console/testimonials/testimonial-delete-dialog";
import { TestimonialPreviewDialog } from "@/components/console/testimonials/testimonial-preview-dialog";
import { TestimonialsTable } from "@/components/console/testimonials/testimonials-table";
import { adminToast } from "@/components/providers/admin-toaster";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { consoleRoutes } from "@/config/console-routes";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import {
  useTestimonialMutations,
  useTestimonialStatsQuery,
  useTestimonialsListQuery,
} from "@/hooks/use-testimonials-queries";
import { useTestimonialsUIStore } from "@/stores/testimonialsUI.store";
import {
  TESTIMONIAL_STATUSES,
  TESTIMONIAL_STATUS_LABELS,
  type ConsoleTestimonial,
  type TestimonialSortKey,
  type TestimonialStatus,
} from "@/types/console-testimonial";

const PAGE_SIZE = 8;

export function TestimonialsListPage() {
  const reduceMotion = useReducedMotion();
  const {
    search,
    debouncedSearch,
    status,
    featured,
    sort,
    page,
    filtersOpen,
    setSearch,
    setDebouncedSearch,
    setStatus,
    setFeatured,
    setSort,
    setPage,
    setFiltersOpen,
    resetFilters,
  } = useTestimonialsUIStore();

  const [preview, setPreview] = useState<ConsoleTestimonial | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ConsoleTestimonial | null>(
    null,
  );

  const delayedSearch = useDebouncedValue(search, 300);
  useEffect(() => {
    if (delayedSearch !== debouncedSearch) setDebouncedSearch(delayedSearch);
  }, [delayedSearch, debouncedSearch, setDebouncedSearch]);

  const listParams = useMemo(
    () => ({
      search: debouncedSearch,
      status,
      featured,
      sort,
      page,
      pageSize: PAGE_SIZE,
    }),
    [debouncedSearch, status, featured, sort, page],
  );

  const listQuery = useTestimonialsListQuery(listParams);
  const statsQuery = useTestimonialStatsQuery();
  const { remove, setStatus: setStatusMutation } = useTestimonialMutations();

  const testimonials = listQuery.data?.data ?? [];
  const meta = listQuery.data?.meta;
  const stats = statsQuery.data ?? {
    total: 0,
    published: 0,
    pending: 0,
    hidden: 0,
  };
  const loading = listQuery.isPending && !listQuery.data;
  const error = listQuery.error;

  useEffect(() => {
    if (meta && page > meta.totalPages) setPage(meta.totalPages);
  }, [meta, page, setPage]);

  const hasActiveFilters =
    Boolean(debouncedSearch.trim()) ||
    status !== "all" ||
    featured !== "all";

  async function handleApprove(item: ConsoleTestimonial) {
    try {
      await setStatusMutation.mutateAsync({
        id: item.id,
        status: "published",
      });
      adminToast.success(`Published testimonial from ${item.patientName}`);
    } catch (e) {
      adminToast.error(e instanceof Error ? e.message : "Could not publish");
    }
  }

  async function handleHide(item: ConsoleTestimonial) {
    try {
      await setStatusMutation.mutateAsync({ id: item.id, status: "hidden" });
      adminToast.message(`Hidden testimonial from ${item.patientName}`);
    } catch (e) {
      adminToast.error(e instanceof Error ? e.message : "Could not hide");
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      await remove.mutateAsync(deleteTarget.id);
      adminToast.success(`Deleted testimonial from ${deleteTarget.patientName}`);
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
              Patient stories
            </p>
            <h1 className="font-heading mt-2 text-[clamp(1.7rem,3vw,2.2rem)] font-bold tracking-[-0.03em] text-white">
              Testimonial Management
            </h1>
            <p className="mt-2 max-w-xl text-sm text-sky-50/90">
              Curate patient feedback for the homepage carousel and Patient
              Corner — including ratings, profile images and video stories.
            </p>
          </div>
          <Button
            type="button"
            className="h-11 gap-1.5 rounded-lg border border-white/45 bg-white/12 px-4 text-sm font-semibold text-white hover:bg-white/20"
            render={<Link href={consoleRoutes.testimonialsAdd} />}
          >
            <Plus className="size-3.5" />
            Add Testimonial
          </Button>
        </div>
      </motion.section>

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
          {error instanceof Error
            ? error.message
            : "Failed to load testimonials."}{" "}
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
        <KpiCard
          label="Total"
          value={stats.total}
          hint="All testimonials"
          icon={MessageSquareQuote}
        />
        <KpiCard
          label="Published"
          value={stats.published}
          hint="Visible on website"
          icon={CheckCircle2}
          accent="success"
          delay={0.05}
        />
        <KpiCard
          label="Pending"
          value={stats.pending}
          hint="Awaiting approval"
          icon={Clock3}
          accent="warning"
          delay={0.1}
        />
        <KpiCard
          label="Hidden"
          value={stats.hidden}
          hint="Not shown publicly"
          icon={EyeOff}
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
              placeholder="Search patient, treatment, review…"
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
                setStatus(e.target.value as TestimonialStatus | "all")
              }
              className="h-9 rounded-md border border-input bg-transparent px-2.5 text-xs dark:bg-slate-950"
            >
              <option value="all">All statuses</option>
              {TESTIMONIAL_STATUSES.map((value) => (
                <option key={value} value={value}>
                  {TESTIMONIAL_STATUS_LABELS[value]}
                </option>
              ))}
            </select>
            <select
              value={featured}
              onChange={(e) =>
                setFeatured(e.target.value as typeof featured)
              }
              className="h-9 rounded-md border border-input bg-transparent px-2.5 text-xs dark:bg-slate-950"
            >
              <option value="all">All visibility</option>
              <option value="featured">Featured only</option>
              <option value="standard">Standard only</option>
            </select>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as TestimonialSortKey)}
              className="h-9 rounded-md border border-input bg-transparent px-2.5 text-xs dark:bg-slate-950"
            >
              <option value="newest">Sort: newest</option>
              <option value="oldest">Sort: oldest</option>
              <option value="rating-desc">Sort: highest rating</option>
              <option value="name-asc">Sort: name A–Z</option>
              <option value="status-asc">Sort: status</option>
            </select>
          </div>
        ) : null}
      </section>

      {loading ? (
        <TestimonialsTable
          testimonials={[]}
          loading
          onPreview={setPreview}
          onApprove={(item) => void handleApprove(item)}
          onHide={(item) => void handleHide(item)}
          onDelete={setDeleteTarget}
        />
      ) : (meta?.total ?? 0) === 0 ? (
        <TestimonialsEmptyState
          hasFilters={hasActiveFilters}
          onClear={resetFilters}
        />
      ) : (
        <>
          <TestimonialsTable
            testimonials={testimonials}
            onPreview={setPreview}
            onApprove={(item) => void handleApprove(item)}
            onHide={(item) => void handleHide(item)}
            onDelete={setDeleteTarget}
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              {meta?.total ?? 0} testimonial
              {(meta?.total ?? 0) === 1 ? "" : "s"} · Page {meta?.page ?? page}{" "}
              of {meta?.totalPages ?? 1}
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
                className="size-8 rounded-full"
                disabled={(meta?.page ?? page) >= (meta?.totalPages ?? 1)}
                onClick={() => setPage(page + 1)}
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </>
      )}

      <TestimonialPreviewDialog
        testimonial={preview}
        open={Boolean(preview)}
        onOpenChange={(open) => {
          if (!open) setPreview(null);
        }}
      />
      <TestimonialDeleteDialog
        testimonial={deleteTarget}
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

function TestimonialsEmptyState({
  hasFilters,
  onClear,
}: {
  hasFilters: boolean;
  onClear: () => void;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-sky-200 bg-white px-6 py-16 text-center shadow-sm dark:border-slate-700 dark:bg-slate-950/40">
      <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-sky-50 text-[#0b4f8a] dark:bg-sky-950/50 dark:text-sky-300">
        <MessageSquareQuote className="size-6" />
      </div>
      <h2 className="font-heading mt-4 text-xl font-semibold text-navy dark:text-slate-100">
        {hasFilters
          ? "No testimonials match your filters"
          : "No testimonials yet"}
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        {hasFilters
          ? "Try clearing search or filters to see all patient stories."
          : "Add a patient story for the homepage and Patient Corner."}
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