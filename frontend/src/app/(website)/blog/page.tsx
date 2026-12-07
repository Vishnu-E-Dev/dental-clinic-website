import type { Metadata } from "next";
import { BlogPage } from "@/components/sections/blog/blog-page";
import { fetchPublishedBlogArticles } from "@/lib/public-blogs/server";

export const metadata: Metadata = {
  title: "Blog & Dental Health",
  description:
    "Educational dental health articles from DentalCare Clinic — written for clearer, calmer care decisions.",
};

export const dynamic = "force-dynamic";

export default async function Page() {
  const posts = await fetchPublishedBlogArticles({ limit: 50 });
  return <BlogPage posts={posts} />;
}
