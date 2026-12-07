"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Inbox,
  MessageCircle,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { EnquiriesTable } from "@/components/console/enquiries/enquiries-table";
import { EnquiryDeleteDialog } from "@/components/console/enquiries/enquiry-delete-dialog";
import { EnquiryDetailDrawer } from "@/components/console/enquiries/enquiry-detail-drawer";
import { EnquiryReplyDialog } from "@/components/console/enquiries/enquiry-reply-dialog";
import { KpiCard } from "@/components/console/dashboard/kpi-card";
import { adminToast } from "@/components/providers/admin-toaster";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import {
  useEnquiriesListQuery,
  useEnquiryDetailQuery,
  useEnquiryMutations,
  useEnquiryStatsQuery,
} from "@/hooks/use-enquiries-queries";
import { inquiryTypeLabels, inquiryTypes } from "@/lib/contact/schema";
import { ENQUIRY_SOURCE_LABELS } from "@/lib/console-enquiries";
import { cn } from "@/lib/utils";
import { useEnquiriesListUi } from "@/stores/enquiriesUI.store";
import {
  ENQUIRY_STATUSES,
  ENQUIRY_STATUS_LABELS,
  type ConsoleEnquiry,
  type EnquirySource,
  type EnquirySortKey,
  type EnquiryStatus,
} from "@/types/console-enquiry";

const PAGE_SIZE = 8;
const SOURCE_OPTIONS = Object.keys(ENQUIRY_SOURCE_LABELS) as EnquirySource[];

export function EnquiriesListPage() {
  const reduceMotion = useReducedMotion();
  const {
    search,
    debouncedSearch,
    status,
    inquiryType,
    source,
    sort,
    page,
    selectedIds,
    filtersOpen,
    setSearch,
    setDebouncedSearch,
    setStatus,
    setInquiryType,
    setSource,
    setSort,
    setPage,
    toggleSelected,
    toggleSelectAll,
    clearSelection,
    setFiltersOpen,
    resetFilters,
  } = useEnquiriesListUi();

  const [detailId, setDetailId] = useState<string | null>(null);
  const [replyTarget, setReplyTarget] = useState<ConsoleEnquiry | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ConsoleEnquiry | null>(null);

  const delayedSearch = useDebouncedValue(search, 300);
  useEffect(() => {
    if (delayedSearch !== debouncedSearch) setDebouncedSearch(delayedSearch);
  }, [delayedSearch, debouncedSearch, setDebouncedSearch]);

  const listParams = useMemo(
    () => ({
      search: debouncedSearch,
      status,
      inquiryType,
      source,
      sort,
      page,
      pageSize: PAGE_SIZE,
    }),
    [debouncedSearch, status, inquiryType, source, sort, page],
  );

  const listQuery = useEnquiriesListQuery(listParams);
  const statsQuery = useEnquiryStatsQuery();
  const detailQuery = useEnquiryDetailQuery(detailId ?? "", Boolean(detailId));
  const { setStatus: statusMutation, update, reply, remove } =
    useEnquiryMutations();

  const enquiries = listQuery.data?.data ?? [];
  const meta = listQuery.data?.meta;
  const stats = statsQuery.data ?? {
    total: 0,
    newCount: 0,
    pending: 0,
    contacted: 0,
    resolved: 0,
    closed: 0,
  };
  const loading = listQuery.isPending && !listQuery.data;
  const refreshing = listQuery.isFetching && Boolean(listQuery.data);
  const error = listQuery.error;

  useEffect(() => {
    if (meta && page > meta.totalPages) setPage(meta.totalPages);
  }, [meta, page, setPage]);

  const selectedIdSet = useMemo(() => new Set(selectedIds), [selectedIds]);
  const detailEnquiry =
    detailQuery.data ??
    enquiries.find((row) => row.id === detailId) ??
    null;

  const hasActiveFilters =
    Boolean(debouncedSearch.trim()) ||
    status !== "all" ||
    inquiryType !== "all" ||
    source !== "all";

  function refresh() {
    void listQuery.refetch();
    void statsQuery.refetch();
  }

  function openView(enquiry: ConsoleEnquiry) {
    setDetailId(enquiry.id);
  }

  function openReply(enquiry: ConsoleEnquiry) {
    setReplyTarget(enquiry);
  }

  async function handleStatus(enquiry: ConsoleEnquiry, next: EnquiryStatus) {
    try {
      await statusMutation.mutateAsync({ id: enquiry.id, status: next });
      adminToast.success(
        `${enquiry.referenceId} marked ${ENQUIRY_STATUS_LABELS[next]}`,
      );
    } catch (e) {
      adminToast.error(e instanceof Error ? e.message : "Status update failed");
    }
  }

  async function handleReply(enquiryId: string, body: string) {
    try {
      const updated = await reply.mutateAsync({
        id: enquiryId,
        body,
        sendEmail: true,
      });
      const latest = updated.replies[0];
      if (latest && latest.emailSent === false) {
        adminToast.message(
          latest.emailError
            ? `Reply saved, but email failed: ${latest.emailError}`
            : "Reply saved (email not sent)",
        );
      } else {
        adminToast.success("Reply emailed to the patient");
      }
      setReplyTarget(null);
    } catch (e) {
      adminToast.error(e instanceof Error ? e.message : "Reply failed");
    }
  }

  async function handleNotes(enquiryId: string, internalNotes: string) {
    try {
      await update.mutateAsync({ id: enquiryId, input: { internalNotes } });
      adminToast.success("Internal notes saved");
    } catch (e) {
      adminToast.error(e instanceof Error ? e.message : "Could not save notes");
    }
  }

  async function handleDelete(enquiry: ConsoleEnquiry) {
    try {
      await remove.mutateAsync(enquiry.id);
      if (detailId === enquiry.id) setDetailId(null);
      clearSelection();
      adminToast.success(`${enquiry.referenceId} deleted`);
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
              Website inbox
            </p>
            <h1 className="font-heading mt-2 text-[clamp(1.7rem,3vw,2.2rem)] font-bold tracking-[-0.03em] text-white">
              Enquiry Management
            </h1>
            <p className="mt-2 max-w-xl text-sm text-sky-50/90">
              Review contact and treatment enquiries submitted from the public
              website — including name, email, phone, subject, inquiry type, and
              message.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => void refresh()}
              disabled={loading || refreshing}
              className="size-11 border-white/40 bg-white/10 text-white hover:bg-white/20"
              aria-label="Refresh enquiries"
            >
              <RefreshCw
                className={cn("size-4", refreshing && "animate-spin")}
              />
            </Button>
          </div>
        </div>
      </motion.section>

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
          {error instanceof Error ? error.message : "Failed to load enquiries."}{" "}
          <button type="button" className="underline" onClick={() => void refresh()}>
            Retry
          </button>
        </div>
      ) : null}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        <KpiCard
          label="Total enquiries"
          value={stats.total}
          hint="All submissions"
          icon={Inbox}
        />
        <KpiCard
          label="New"
          value={stats.newCount}
          hint="Awaiting first review"
          icon={Sparkles}
          accent="accent"
          delay={0.04}
        />
        <KpiCard
          label="Pending"
          value={stats.pending}
          hint="Follow-up in progress"
          icon={CircleDot}
          accent="warning"
          delay={0.08}
        />
        <KpiCard
          label="Contacted"
          value={stats.contacted}
          hint="Reply already sent"
          icon={MessageCircle}
          accent="primary"
          delay={0.12}
        />
        <KpiCard
          label="Resolved"
          value={stats.resolved}
          hint="Outcome confirmed"
          icon={CheckCircle2}
          accent="success"
          delay={0.16}
        />
        <KpiCard
          label="Closed"
          value={stats.closed}
          hint="Archived conversations"
          icon={Inbox}
          accent="primary"
          delay={0.2}
        />
      </section>

      <section className="rounded-2xl border border-sky-100 bg-white/90 p-3 md:p-4 dark:border-slate-800 dark:bg-slate-950/50">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-slate-400" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, phone, subject, reference…"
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
          <div className="mt-3 grid gap-2 border-t border-sky-100 pt-3 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800">
            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as EnquiryStatus | "all")
              }
              className="h-9 rounded-md border border-input bg-transparent px-2.5 text-xs dark:bg-slate-950"
            >
              <option value="all">All statuses</option>
              {ENQUIRY_STATUSES.map((value) => (
                <option key={value} value={value}>
                  {ENQUIRY_STATUS_LABELS[value]}
                </option>
              ))}
            </select>
            <select
              value={inquiryType}
              onChange={(e) =>
                setInquiryType(e.target.value as typeof inquiryType)
              }
              className="h-9 rounded-md border border-input bg-transparent px-2.5 text-xs dark:bg-slate-950"
            >
              <option value="all">All inquiry types</option>
              {inquiryTypes.map((value) => (
                <option key={value} value={value}>
                  {inquiryTypeLabels[value]}
                </option>
              ))}
            </select>
            <select
              value={source}
              onChange={(e) =>
                setSource(e.target.value as EnquirySource | "all")
              }
              className="h-9 rounded-md border border-input bg-transparent px-2.5 text-xs dark:bg-slate-950"
            >
              <option value="all">All sources</option>
              {SOURCE_OPTIONS.map((value) => (
                <option key={value} value={value}>
                  {ENQUIRY_SOURCE_LABELS[value]}
                </option>
              ))}
            </select>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as EnquirySortKey)}
              className="h-9 rounded-md border border-input bg-transparent px-2.5 text-xs dark:bg-slate-950"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="name-asc">Name A–Z</option>
              <option value="status-asc">Status A–Z</option>
              <option value="type-asc">Type A–Z</option>
            </select>
          </div>
        ) : null}
      </section>

      {loading ? (
        <EnquiriesLoadingSkeleton />
      ) : (meta?.total ?? 0) === 0 ? (
        <EnquiriesEmptyState
          hasFilters={hasActiveFilters}
          onClear={resetFilters}
        />
      ) : (
        <>
          <EnquiriesTable
            enquiries={enquiries}
            selectedIds={selectedIdSet}
            onToggleSelect={toggleSelected}
            onToggleSelectAll={() =>
              toggleSelectAll(enquiries.map((item) => item.id))
            }
            onView={openView}
            onReply={openReply}
            onStatus={(enquiry, next) => void handleStatus(enquiry, next)}
            onDelete={setDeleteTarget}
          />
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
            <p>
              {meta?.total ?? 0} enquir
              {(meta?.total ?? 0) === 1 ? "y" : "ies"} · Page {meta?.page ?? page}{" "}
              of {meta?.totalPages ?? 1}
              {selectedIds.length > 0
                ? ` · ${selectedIds.length} selected`
                : ""}
            </p>
            <div className="flex gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                disabled={(meta?.page ?? page) <= 1}
                onClick={() => setPage(page - 1)}
              >
                <ChevronLeft className="size-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                disabled={(meta?.page ?? page) >= (meta?.totalPages ?? 1)}
                onClick={() => setPage(page + 1)}
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </>
      )}

      <EnquiryDetailDrawer
        enquiry={detailEnquiry}
        open={Boolean(detailId)}
        onOpenChange={(open) => {
          if (!open) setDetailId(null);
        }}
        onReply={openReply}
        onStatus={(enquiry, next) => void handleStatus(enquiry, next)}
        onDelete={setDeleteTarget}
        onSaveNotes={(enquiry, notes) => void handleNotes(enquiry.id, notes)}
        notesSaving={update.isPending}
      />

      <EnquiryReplyDialog
        enquiry={replyTarget}
        open={Boolean(replyTarget)}
        onOpenChange={(open) => {
          if (!open) setReplyTarget(null);
        }}
        submitting={reply.isPending}
        onSubmit={(enquiryId, body) => void handleReply(enquiryId, body)}
      />

      <EnquiryDeleteDialog
        enquiry={deleteTarget}
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        loading={remove.isPending}
        onConfirm={(enquiry) => void handleDelete(enquiry)}
      />
    </div>
  );
}

function EnquiriesLoadingSkeleton() {
  return (
    <div className="space-y-3 rounded-2xl border border-sky-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/50">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="size-4 shrink-0 animate-pulse rounded bg-slate-100 dark:bg-slate-800" />
          <div className="h-12 flex-1 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
        </div>
      ))}
    </div>
  );
}

function EnquiriesEmptyState({
  hasFilters,
  onClear,
}: {
  hasFilters: boolean;
  onClear: () => void;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-sky-200 bg-white px-6 py-16 text-center shadow-sm dark:border-slate-700 dark:bg-slate-950/40">
      <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-sky-50 text-[#0b4f8a] dark:bg-sky-950/50 dark:text-sky-300">
        <Inbox className="size-6" />
      </div>
      <h2 className="font-heading mt-4 text-xl font-semibold text-navy dark:text-slate-100">
        {hasFilters ? "No enquiries match your filters" : "No enquiries yet"}
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        {hasFilters
          ? "Try clearing search or filters to see the full inbox."
          : "Website contact and treatment enquiry submissions will appear here."}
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
