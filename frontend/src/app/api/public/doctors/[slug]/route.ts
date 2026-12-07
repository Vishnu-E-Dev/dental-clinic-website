import { NextResponse } from "next/server";
import { fetchPublishedDoctorBySlug } from "@/lib/public-doctors/server";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { slug } = await context.params;
  try {
    const doctor = await fetchPublishedDoctorBySlug(slug);
    if (!doctor) {
      return NextResponse.json(
        { success: false, message: "Doctor not found." },
        { status: 404 },
      );
    }
    return NextResponse.json({ success: true, data: doctor });
  } catch (error) {
    console.error("[api/public/doctors/slug]", error);
    return NextResponse.json(
      { success: false, message: "Unable to load doctor." },
      { status: 500 },
    );
  }
}