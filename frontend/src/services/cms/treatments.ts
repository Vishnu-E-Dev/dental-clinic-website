import { unstable_noStore as noStore } from "next/cache";
import { routes } from "@/config/routes";
import { treatments as staticTreatments } from "@/data/treatments";
import { fetchBackendJson } from "@/lib/backend-api";

type TreatmentSummary = {
  slug: string;
  name: string;
  shortDescription: string;
  href: string;
};

type BackendTreatment = {
  slug?: string;
  name?: string;
  shortDescription?: string;
  href?: string;
};

function normalizeTreatments(data: unknown): TreatmentSummary[] | null {
  const list = Array.isArray(data)
    ? data
    : data &&
        typeof data === "object" &&
        Array.isArray((data as { treatments?: unknown }).treatments)
      ? ((data as { treatments: BackendTreatment[] }).treatments)
      : data &&
          typeof data === "object" &&
          Array.isArray((data as { data?: unknown }).data)
        ? ((data as { data: BackendTreatment[] }).data)
        : null;

  if (!list || list.length === 0) return null;

  return list
    .filter((doc): doc is BackendTreatment => Boolean(doc?.slug && doc?.name))
    .map((doc) => {
      const fallback = staticTreatments.find((t) => t.slug === doc.slug);
      return {
        slug: doc.slug!,
        name: doc.name!,
        shortDescription:
          doc.shortDescription || fallback?.shortDescription || "",
        href: doc.href || routes.treatmentDetail(doc.slug!),
      };
    });
}

export async function getPublishedTreatments() {
  noStore();
  const remote = await fetchBackendJson<unknown>("/treatments");
  return normalizeTreatments(remote) ?? [...staticTreatments];
}
