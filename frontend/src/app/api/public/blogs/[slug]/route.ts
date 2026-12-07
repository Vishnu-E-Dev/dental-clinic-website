import { NextResponse } from "next/server";
import { fetchPublishedBlogBySlug } from "@/lib/public-blogs/server";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { slug } = await context.params;
  try {
    const post = await fetchPublishedBlogBySlug(slug);
    if (!post) {
      return NextResponse.json(
        { success: false, message: "Blog not found" },
        { status: 404 },
      );
    }
    return NextResponse.json({ success: true, data: post });
  } catch (error) {
    console.error("[api/public/blogs/slug]", error);
    return NextResponse.json(
      { success: false, message: "Unable to load blog." },
      { status: 500 },
    );
  }
}
