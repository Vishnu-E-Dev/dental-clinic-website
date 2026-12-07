import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { ContactInquiryInput } from "@/lib/contact/schema";

export type StoredContactInquiry = {
  id: string;
  createdAt: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  inquiryType: ContactInquiryInput["inquiryType"];
  message: string;
  ip: string;
  userAgent: string;
  emailNotified: boolean;
};

const DATA_DIR = path.join(process.cwd(), ".data");
const STORE_PATH = path.join(DATA_DIR, "contact-inquiries.json");

async function ensureStore(): Promise<StoredContactInquiry[]> {
  await mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as StoredContactInquiry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    await writeFile(STORE_PATH, "[]", "utf8");
    return [];
  }
}

export async function saveContactInquiry(input: {
  data: ContactInquiryInput;
  ip: string;
  userAgent: string;
  emailNotified: boolean;
}): Promise<StoredContactInquiry> {
  const inquiries = await ensureStore();

  const record: StoredContactInquiry = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    fullName: input.data.fullName,
    email: input.data.email,
    phone: input.data.phone,
    subject: input.data.subject,
    inquiryType: input.data.inquiryType,
    message: input.data.message,
    ip: input.ip,
    userAgent: input.userAgent.slice(0, 300),
    emailNotified: input.emailNotified,
  };

  inquiries.unshift(record);
  // Keep a bounded local history for development / small clinics
  const trimmed = inquiries.slice(0, 500);
  await writeFile(STORE_PATH, JSON.stringify(trimmed, null, 2), "utf8");
  return record;
}

export async function listContactInquiries(): Promise<StoredContactInquiry[]> {
  const inquiries = await ensureStore();
  return inquiries;
}

export async function getContactInquiryById(
  id: string,
): Promise<StoredContactInquiry | undefined> {
  const inquiries = await ensureStore();
  return inquiries.find((inquiry) => inquiry.id === id);
}
