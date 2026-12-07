import { unstable_noStore as noStore } from "next/cache";
import {
  fetchHomepageDoctorProfiles,
  fetchPublishedDoctorBySlug,
  fetchPublishedDoctorProfiles,
} from "@/lib/public-doctors/server";
import type { DoctorProfile } from "@/types/home";

export async function getPublishedDoctors(): Promise<DoctorProfile[]> {
  noStore();
  return fetchPublishedDoctorProfiles();
}

export async function getPublishedDoctorBySlug(
  slug: string,
): Promise<DoctorProfile | null> {
  noStore();
  return fetchPublishedDoctorBySlug(slug);
}

export async function getHomepageDoctors(limit = 4): Promise<DoctorProfile[]> {
  noStore();
  return fetchHomepageDoctorProfiles(limit);
}