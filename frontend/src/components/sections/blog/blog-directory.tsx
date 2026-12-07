"use client";

import { useMemo, useState } from "react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { BlogArticleCard } from "@/components/sections/blog/blog-article-card";
import { Button } from "@/components/ui/button";
import {
  blogCategories,
  type BlogCategoryFilter,
} from "@/data/blogs";
import type { BlogArticle } from "@/types/blog";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 6;

type BlogDirectoryProps = {
  searchQuery: string;
  posts: BlogArticle[];
};

export function BlogDirectory({
  searchQuery,
  posts,
}: BlogDirectoryProps) {
  const [category, setCategory] = useState<BlogCategoryFilter>("All Articles");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return posts.filter((post) => {
      const matchesCategory =
        category === "All Articles" || post.category === category;
      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        post.title,
        post.excerpt,
        post.category,
        post.author.name,
        ...post.tags,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [category, posts, searchQuery]);

  const visible = filtered.slice(0, visibleCount);
  const canLoadMore = visibleCount < filtered.length;

  return (
    <SectionWrapper
      id="blog-articles"
      tone="blue"
      className="relative overflow-x-clip scroll-mt-28"
      aria-labelledby="blog-directory-heading"
    >
      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <ScrollReveal className="max-w-2xl">
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
            Latest articles
          </p>
          <h2
            id="blog-directory-heading"
            className="font-heading mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.03em] text-navy"
          >
            Browse dental health stories by focus area.
          </h2>
          <p className="mt-3 text-base text-slate-600 md:text-lg">
            Filter articles by category or refine results with search across
            titles, topics, and authors.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-semibold text-navy">{visible.length}</span> of{" "}
            <span className="font-semibold text-navy">{filtered.length}</span>
          </p>
        </ScrollReveal>
      </div>

      <ScrollReveal delay={0.05} className="relative mt-8">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter blog articles by category"
        >
          {blogCategories.map((item) => {
            const isActive = item === category;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setCategory(item);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={cn(
                  "rounded-full border px-3.5 py-2 text-sm font-medium transition-[color,background-color,border-color,box-shadow] duration-300",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-[0_10px_22px_rgb(11_79_138/0.22)]"
                    : "border-sky-200/90 bg-white/85 text-navy hover:border-primary/40 hover:text-primary",
                )}
              >
                {item}
              </button>
            );
          })}
        </div>
      </ScrollReveal>

      {visible.length > 0 ? (
        <StaggerContainer className="relative mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((post) => (
            <StaggerItem key={post.slug}>
              <BlogArticleCard post={post} variant="standard" />
            </StaggerItem>
          ))}
        </StaggerContainer>
      ) : (
        <p className="mt-10 rounded-[1rem] border border-dashed border-sky-200 bg-white/70 px-6 py-10 text-center text-slate-600">
          No demonstration articles match this search or category yet.
        </p>
      )}

      {canLoadMore ? (
        <div className="mt-10 flex justify-center">
          <Button
            variant="outline"
            className="rounded-full border-sky-200 bg-white px-6"
            onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
          >
            Load more articles
          </Button>
        </div>
      ) : null}
    </SectionWrapper>
  );
}
