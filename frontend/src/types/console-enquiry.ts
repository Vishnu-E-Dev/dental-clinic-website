import type { InquiryType } from "@/lib/contact/schema";

/** Admin workflow statuses for website enquiries. */
export const ENQUIRY_STATUSES = [
  "new",
  "pending",
  "contacted",
  "resolved",
  "closed",
] as const;

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export const ENQUIRY_STATUS_LABELS: Record<EnquiryStatus, string> = {
  new: "New",
  pending: "Pending",
  contacted: "Contacted",
  resolved: "Resolved",
  closed: "Closed",
};

export type EnquirySource = "contact_page" | "home_cta" | "treatment_page";

export type EnquiryReply = {
  id: string;
  body: string;
  createdAt: string;
  authorName: string;
  emailSent?: boolean;
  emailError?: string;
};

export type ConsoleEnquiry = {
  id: string;
  referenceId: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  inquiryType: InquiryType;
  message: string;
  privacyConsent: boolean;
  status: EnquiryStatus;
  source: EnquirySource;
  sourceLabel: string;
  treatmentInterest?: string;
  internalNotes?: string;
  createdAt: string;
  updatedAt: string;
  replies: EnquiryReply[];
};

export const ENQUIRY_SOURCE_LABELS: Record<EnquirySource, string> = {
  contact_page: "Contact form",
  home_cta: "Homepage CTA",
  treatment_page: "Treatment page",
};

export type EnquirySortKey =
  | "newest"
  | "oldest"
  | "name-asc"
  | "status-asc"
  | "type-asc";

export type EnquiryListFilters = {
  search: string;
  status: EnquiryStatus | "all";
  inquiryType: InquiryType | "all";
  source: EnquirySource | "all";
  sort: EnquirySortKey;
};

export type EnquiryStats = {
  total: number;
  newCount: number;
  pending: number;
  contacted: number;
  resolved: number;
  closed: number;
};
