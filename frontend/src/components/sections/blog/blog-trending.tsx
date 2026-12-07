"use client";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { BlogArticleCard } from "@/components/sections/blog/blog-article-card";
import type { BlogArticle } from "@/types/blog";

type BlogTrendingProps = {
  posts: BlogArticle[];
};

export function BlogTrending({ posts }: BlogTrendingProps) {
  if (posts.length === 0) return null;

  return (
    <SectionWrapper
      className="relative overflow-x-clip"
      aria-labelledby="blog-trending-heading"
    >
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <ScrollReveal className="max-w-md lg:sticky lg:top-28">
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
            Popular & trending
          </p>
          <h2
            id="blog-trending-heading"
            className="font-heading mt-3 text-[clamp(1.7rem,3vw,2.4rem)] font-bold tracking-[-0.03em] text-navy"
          >
            Articles readers explore most often.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            A compact strip of popular stories with quick reading times and
            clear category labels.
          </p>
        </ScrollReveal>

        <StaggerContainer className="grid gap-3 sm:grid-cols-2">
          {posts.map((post) => (
            <StaggerItem key={post.slug}>
              <BlogArticleCard post={post} variant="compact" />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SectionWrapper>
  );
}
