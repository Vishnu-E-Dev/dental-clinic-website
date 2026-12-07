import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogDetailPageView } from "@/components/sections/blog/blog-detail-page";
import {
  fetchAdjacentBlogArticles,
  fetchPublishedBlogBySlug,
  fetchRelatedBlogArticles,
} from "@/lib/public-blogs/server";

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchPublishedBlogBySlug(slug);

  if (!post) {
    return { title: "Blog Article" };
  }

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = await fetchPublishedBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const [relatedPosts, adjacent] = await Promise.all([
    fetchRelatedBlogArticles(slug, 3),
    fetchAdjacentBlogArticles(slug),
  ]);

  return (
    <BlogDetailPageView
      post={post}
      relatedPosts={relatedPosts}
      previous={adjacent.previous}
      next={adjacent.next}
    />
  );
}
