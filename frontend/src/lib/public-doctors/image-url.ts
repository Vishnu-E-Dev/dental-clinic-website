import type { DoctorProfile } from "@/types/home";

const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim();

type DoctorImageFields = Pick<DoctorProfile, "imageSrc" | "imagePublicId">;

/** Card / directory portrait — face-centered 4:5 crop via Cloudinary when available. */
export function getDoctorCardImageUrl(
  doctor: DoctorImageFields,
  { width = 640, height = 800 }: { width?: number; height?: number } = {},
): string {
  const transform = `c_fill,g_face,h_${height},w_${width},q_auto,f_auto`;

  if (doctor.imagePublicId && cloudName) {
    return `https://res.cloudinary.com/${cloudName}/image/upload/${transform}/${doctor.imagePublicId}`;
  }

  const src = doctor.imageSrc?.trim() ?? "";
  if (src.includes("res.cloudinary.com") && src.includes("/upload/")) {
    return src.replace("/upload/", `/upload/${transform}/`);
  }

  return src;
}

/** Hero / detail — taller crop, still face-centered. */
export function getDoctorPortraitImageUrl(doctor: DoctorImageFields): string {
  return getDoctorCardImageUrl(doctor, { width: 900, height: 1125 });
}