import { NextResponse } from "next/server";
import { fetchPublishedBlogArticles } from "@/lib/public-blogs/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const homepage = searchParams.get("homepage") === "true";
  const limit = Number(searchParams.get("limit") ?? "0") || undefined;
  const search = searchParams.get("search") || undefined;
  const category = searchParams.get("category") || undefined;

  try {
    const posts = await fetchPublishedBlogArticles({
      search,
      category,
      limit: homepage ? limit ?? 3 : limit ?? 50,
    });
    return NextResponse.json({ success: true, data: posts });
  } catch (error) {
    console.error("[api/public/blogs]", error);
    return NextResponse.json(
      { success: false, message: "Unable to load blogs." },
      { status: 500 },
    );
  }
}
