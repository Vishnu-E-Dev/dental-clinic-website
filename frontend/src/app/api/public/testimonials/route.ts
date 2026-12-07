import { NextResponse } from "next/server";
import { fetchPublishedTestimonials } from "@/lib/public-testimonials/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const homepage = searchParams.get("homepage") === "true";
  const featured = searchParams.get("featured") === "true";
  const limit = Number(searchParams.get("limit") ?? "0") || undefined;

  try {
    const items = await fetchPublishedTestimonials({
      homepage,
      featured: featured || undefined,
      limit: limit ?? (homepage ? 8 : 12),
    });
    return NextResponse.json({ success: true, data: items });
  } catch (error) {
    console.error("[api/public/testimonials]", error);
    return NextResponse.json(
      { success: false, message: "Unable to load testimonials." },
      { status: 500 },
    );
  }
}
