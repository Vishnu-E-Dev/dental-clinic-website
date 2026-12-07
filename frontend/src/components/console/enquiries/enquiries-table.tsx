"use client";

import { EnquiryActionsMenu } from "@/components/console/enquiries/enquiry-actions-menu";
import { EnquiryStatusBadge } from "@/components/console/enquiries/enquiry-status-badge";
import {
  enquiryTypeLabel,
  formatEnquiryDate,
} from "@/lib/console-enquiries";
import { cn } from "@/lib/utils";
import type { ConsoleEnquiry, EnquiryStatus } from "@/types/console-enquiry";

type EnquiriesTableProps = {
  enquiries: ConsoleEnquiry[];
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  onView: (enquiry: ConsoleEnquiry) => void;
  onReply: (enquiry: ConsoleEnquiry) => void;
  onStatus: (enquiry: ConsoleEnquiry, status: EnquiryStatus) => void;
  onDelete: (enquiry: ConsoleEnquiry) => void;
};

export function EnquiriesTable({
  enquiries,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  onView,
  onReply,
  onStatus,
  onDelete,
}: EnquiriesTableProps) {
  const allSelected =
    enquiries.length > 0 && enquiries.every((e) => selectedIds.has(e.id));

  return (
    <div className="overflow-visible rounded-2xl border border-sky-100 bg-white shadow-[0_10px_30px_rgb(15_39_66/0.05)] dark:border-slate-800 dark:bg-slate-950/60 dark:shadow-none">
      <div className="overflow-x-auto overflow-y-visible">
        <table className="w-full min-w-[1080px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-sky-100 bg-slate-50/80 text-[0.7rem] tracking-[0.08em] text-slate-500 uppercase dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400">
              <th className="px-4 py-3.5">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={onToggleSelectAll}
                  className="size-4 accent-[#0b4f8a]"
                  aria-label="Select all enquiries on this page"
                />
              </th>
              <th className="px-3 py-3.5">ID</th>
              <th className="px-3 py-3.5">Contact</th>
              <th className="px-3 py-3.5">Phone</th>
              <th className="px-3 py-3.5">Type</th>
              <th className="px-3 py-3.5">Subject</th>
              <th className="px-3 py-3.5">Source</th>
              <th className="px-3 py-3.5">Status</th>
              <th className="px-3 py-3.5">Received</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {enquiries.length === 0 ? (
              <tr>
                <td
                  colSpan={10}
                  className="px-6 py-14 text-center text-muted-foreground"
                >
                  No enquiries match your filters.
                </td>
              </tr>
            ) : null}
            {enquiries.map((enquiry, rowIndex) => {
              const selected = selectedIds.has(enquiry.id);
              const menuOpensUp =
                enquiries.length >= 2 && rowIndex >= enquiries.length - 2;
              return (
                <tr
                  key={enquiry.id}
                  className={cn(
                    "border-b border-slate-100 transition-colors last:border-0 dark:border-slate-800",
                    "hover:bg-sky-50/50 dark:hover:bg-slate-900/70",
                    selected && "bg-sky-50/70 dark:bg-sky-950/30",
                  )}
                >
                  <td className="px-4 py-3.5">
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => onToggleSelect(enquiry.id)}
                      className="size-4 accent-[#0b4f8a]"
                      aria-label={`Select ${enquiry.referenceId}`}
                    />
                  </td>
                  <td className="px-3 py-3.5 font-mono text-xs text-muted-foreground">
                    {enquiry.referenceId}
                  </td>
                  <td className="px-3 py-3.5">
                    <button
                      type="button"
                      onClick={() => onView(enquiry)}
                      className="group min-w-0 text-left"
                    >
                      <p className="truncate font-semibold text-navy group-hover:text-[#0b4f8a] dark:text-slate-100">
                        {enquiry.fullName}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {enquiry.email}
                      </p>
                    </button>
                  </td>
                  <td className="px-3 py-3.5 whitespace-nowrap text-slate-600 dark:text-slate-300">
                    {enquiry.phone}
                  </td>
                  <td className="px-3 py-3.5">
                    <span className="inline-flex rounded-full bg-sky-50 px-2 py-0.5 text-[0.68rem] font-medium text-sky-800 ring-1 ring-sky-100 dark:bg-sky-950/40 dark:text-sky-200 dark:ring-sky-900">
                      {enquiryTypeLabel(enquiry.inquiryType)}
                    </span>
                  </td>
                  <td className="max-w-[14rem] px-3 py-3.5">
                    <p className="truncate font-medium text-slate-700 dark:text-slate-200">
                      {enquiry.subject}
                    </p>
                    {enquiry.treatmentInterest ? (
                      <p className="mt-0.5 truncate text-[0.68rem] text-muted-foreground">
                        {enquiry.treatmentInterest}
                      </p>
                    ) : null}
                  </td>
                  <td className="px-3 py-3.5 text-xs text-muted-foreground">
                    {enquiry.sourceLabel}
                  </td>
                  <td className="px-3 py-3.5">
                    <EnquiryStatusBadge status={enquiry.status} />
                  </td>
                  <td className="px-3 py-3.5 whitespace-nowrap text-xs text-muted-foreground">
                    {formatEnquiryDate(enquiry.createdAt)}
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <EnquiryActionsMenu
                      enquiry={enquiry}
                      menuOpensUp={menuOpensUp}
                      onView={onView}
                      onReply={onReply}
                      onStatus={onStatus}
                      onDelete={onDelete}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
