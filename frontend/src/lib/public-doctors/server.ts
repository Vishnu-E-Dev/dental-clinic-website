import "server-only";

import { getBackendBaseUrl } from "@/lib/auth/cookies";
import type { ConsoleDoctor } from "@/types/console-doctor";
import {
  isPublicDoctor,
  mapConsoleDoctorToProfile,
  sortPublicDoctors,
} from "@/lib/public-doctors/map";
import type { DoctorProfile } from "@/types/home";

type ApiSuccess<T> = {
  success: true;
  data: T;
  meta?: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
};

type ApiFailure = {
  success: false;
  message?: string;
};

/**
 * Server-side read of published doctors via the existing admin Doctors API.
 * Until a dedicated `GET /public/doctors` exists on Express, use reader credentials.
 */
async function getWebsiteReaderToken(): Promise<string | null> {
  const base = getBackendBaseUrl();
  const email =
    process.env.WEBSITE_DOCTORS_READER_EMAIL?.trim() ||
    process.env.ADMIN_BOOTSTRAP_EMAIL?.trim();
  const password =
    process.env.WEBSITE_DOCTORS_READER_PASSWORD?.trim() ||
    process.env.ADMIN_BOOTSTRAP_PASSWORD?.trim();

  if (!email || !password) {
    console.error(
      "[public-doctors] Set WEBSITE_DOCTORS_READER_EMAIL/PASSWORD (or ADMIN_BOOTSTRAP_*) for website doctor sync.",
    );
    return null;
  }

  try {
    const response = await fetch(`${base}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email, password, rememberMe: true }),
      cache: "no-store",
    });
    const body = (await response.json()) as
      | ApiSuccess<{ accessToken: string }>
      | ApiFailure;
    if (!response.ok || !body.success || !("data" in body) || !body.data) {
      console.error(
        "[public-doctors] Reader login failed:",
        !body.success ? body.message : response.status,
      );
      return null;
    }
    return body.data.accessToken;
  } catch (error) {
    console.error("[public-doctors] Reader login error:", error);
    return null;
  }
}

async function fetchConsoleDoctorPages(
  token: string,
): Promise<ConsoleDoctor[]> {
  const base = getBackendBaseUrl();
  const pageSize = 100;
  let page = 1;
  let totalPages = 1;
  const items: ConsoleDoctor[] = [];

  while (page <= totalPages) {
    const query = new URLSearchParams({
      status: "active",
      publishStatus: "published",
      sort: "order-asc",
      page: String(page),
      pageSize: String(pageSize),
    });
    const response = await fetch(`${base}/api/doctors?${query}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      cache: "no-store",
    });
    const body = (await response.json()) as
      | ApiSuccess<ConsoleDoctor[]>
      | ApiFailure;
    if (!response.ok || !body.success || !Array.isArray(body.data)) {
      console.error(
        "[public-doctors] List fetch failed:",
        !body.success ? body.message : response.status,
      );
      break;
    }
    items.push(...body.data.filter(isPublicDoctor));
    totalPages = body.meta?.totalPages ?? 1;
    page += 1;
  }

  return items;
}

export async function fetchPublishedDoctorProfiles(): Promise<DoctorProfile[]> {
  const token = await getWebsiteReaderToken();
  if (!token) return [];

  const rows = await fetchConsoleDoctorPages(token);
  return rows.map(mapConsoleDoctorToProfile).sort(sortPublicDoctors);
}

export async function fetchHomepageDoctorProfiles(
  limit = 4,
): Promise<DoctorProfile[]> {
  const all = await fetchPublishedDoctorProfiles();
  const homepage = all.filter((doc) => doc.showOnHomepage);
  const source = homepage.length ? homepage : all.filter((doc) => doc.featured);
  const roster = source.length ? source : all;
  return roster.slice(0, limit);
}

export async function fetchPublishedDoctorBySlug(
  slug: string,
): Promise<DoctorProfile | null> {
  const normalized = slug.trim().toLowerCase();
  if (!normalized) return null;
  const all = await fetchPublishedDoctorProfiles();
  return all.find((doctor) => doctor.slug === normalized) ?? null;
}