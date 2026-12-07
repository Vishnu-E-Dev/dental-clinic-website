import { inquiryTypeLabels, type InquiryType } from "@/lib/contact/schema";
import {
  ENQUIRY_SOURCE_LABELS,
  type EnquirySource,
} from "@/types/console-enquiry";

export { ENQUIRY_SOURCE_LABELS };

export function enquiryTypeLabel(type: InquiryType): string {
  return inquiryTypeLabels[type];
}

export function enquirySourceLabel(source: EnquirySource): string {
  return ENQUIRY_SOURCE_LABELS[source];
}

export function formatEnquiryDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 16);
  }
}
