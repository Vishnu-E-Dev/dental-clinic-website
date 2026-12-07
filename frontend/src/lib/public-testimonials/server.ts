import "server-only";

import { getBackendBaseUrl } from "@/lib/auth/cookies";
import type { TestimonialProfile } from "@/types/home";

type PublicTestimonialDto = {
  id: string;
  quote: string;
  name: string;
  treatment: string;
  rating: number;
  imageSrc?: string;
  mediaType?: "image" | "video";
  videoUrl?: string;
  featured?: boolean;
};

type ApiSuccess<T> = { success: true; data: T };
type ApiFailure = { success: false; message?: string };

function mapPublicTestimonial(dto: PublicTestimonialDto): TestimonialProfile {
  return {
    id: dto.id,
    quote: dto.quote,
    name: dto.name,
    treatment: dto.treatment,
    rating: dto.rating,
    imageSrc: dto.imageSrc,
    mediaType: dto.mediaType,
    videoUrl: dto.videoUrl,
    featured: Boolean(dto.featured),
    isDemonstration: false,
  };
}

async function fetchPublicJson<T>(path: string): Promise<T | null> {
  const base = getBackendBaseUrl();
  try {
    const response = await fetch(`${base}${path}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 30 },
    });
    const body = (await response.json()) as ApiSuccess<T> | ApiFailure;
    if (!response.ok || !body.success || !("data" in body)) {
      console.error(
        "[public-testimonials]",
        !body.success ? body.message : response.status,
      );
      return null;
    }
    return body.data;
  } catch (error) {
    console.error("[public-testimonials]", error);
    return null;
  }
}

export async function fetchPublishedTestimonials(params?: {
  limit?: number;
  homepage?: boolean;
  featured?: boolean;
}): Promise<TestimonialProfile[]> {
  const search = new URLSearchParams();
  if (params?.limit) search.set("limit", String(params.limit));
  if (params?.homepage) search.set("homepage", "true");
  if (params?.featured) search.set("featured", "true");
  const qs = search.toString();
  const data = await fetchPublicJson<PublicTestimonialDto[]>(
    `/api/testimonials/public${qs ? `?${qs}` : ""}`,
  );
  return (data || []).map(mapPublicTestimonial);
}
