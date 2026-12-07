import {
  getContactInquiryById,
  listContactInquiries,
  type StoredContactInquiry,
} from "@/lib/contact/store";

export type ContactInquirySummary = StoredContactInquiry;

export async function getContactInquiries(): Promise<ContactInquirySummary[]> {
  return listContactInquiries();
}

export async function getContactInquiry(
  id: string,
): Promise<ContactInquirySummary | undefined> {
  return getContactInquiryById(id);
}

export async function getContactInquiryCount(): Promise<number> {
  const inquiries = await listContactInquiries();
  return inquiries.length;
}
