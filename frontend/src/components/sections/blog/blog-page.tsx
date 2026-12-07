"use client";

import { useState } from "react";
import { BlogCta } from "@/components/sections/blog/blog-cta";
import { BlogDirectory } from "@/components/sections/blog/blog-directory";
import { BlogFeatured } from "@/components/sections/blog/blog-featured";
import { BlogHero } from "@/components/sections/blog/blog-hero";
import { BlogTrending } from "@/components/sections/blog/blog-trending";
import type { BlogArticle } from "@/types/blog";

type BlogPageProps = {
  posts: BlogArticle[];
};

export function BlogPage({ posts }: BlogPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const featured = posts.find((post) => post.featured) ?? posts[0] ?? null;
  const trending = posts.filter((post) => post.trending).slice(0, 5);

  return (
    <>
      <BlogHero searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <BlogFeatured post={featured} />
      <BlogDirectory searchQuery={searchQuery} posts={posts} />
      <BlogTrending posts={trending} />
      <BlogCta />
    </>
  );
}
