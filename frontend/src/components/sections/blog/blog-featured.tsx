"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { blogHref } from "@/data/blogs";
import type { BlogArticle } from "@/types/blog";

type BlogFeaturedProps = {
  post: BlogArticle | null;
};

export function BlogFeatured({ post }: BlogFeaturedProps) {
  const reduceMotion = useReducedMotion();
  if (!post) return null;

  return (
    <SectionWrapper
      className="relative overflow-x-clip"
      aria-labelledby="blog-featured-heading"
    >
      <ScrollReveal className="max-w-2xl">
        <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
          Featured article
        </p>
        <h2
          id="blog-featured-heading"
          className="font-heading mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.03em] text-navy"
        >
          Start with our editor’s pick.
        </h2>
      </ScrollReveal>

      <ScrollReveal delay={0.08} className="mt-10">
        <article className="grid overflow-hidden rounded-[1.35rem] border border-sky-200/80 bg-white shadow-[0_22px_50px_rgb(15_39_66/0.09)] lg:grid-cols-[1.15fr_0.85fr]">
          <Link
            href={blogHref(post.slug)}
            className="relative min-h-[18rem] overflow-hidden sm:min-h-[22rem] lg:min-h-[28rem]"
          >
            <motion.div
              className="absolute inset-0"
              initial={reduceMotion ? false : { scale: 1.05 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={post.heroImageSrc ?? post.imageSrc}
                alt={post.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </motion.div>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(15_39_66/0.45)_100%)]" />
          </Link>

          <div className="flex flex-col justify-center bg-[linear-gradient(165deg,#ffffff_0%,#f5faff_55%,#eef6ff_100%)] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="rounded-md border border-sky-200 bg-white text-primary">
                {post.category}
              </Badge>
              {post.isDemonstration ? (
                <Badge
                  variant="secondary"
                  className="rounded-md border border-sky-200/80"
                >
                  Demonstration
                </Badge>
              ) : null}
            </div>
            <h3 className="font-heading mt-4 text-[clamp(1.45rem,2.4vw,2rem)] font-bold tracking-[-0.03em] text-navy">
              {post.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {post.excerpt}
            </p>

            <div className="mt-6 flex items-center gap-3">
              {post.author.imageSrc ? (
                <div className="relative size-11 overflow-hidden rounded-full ring-2 ring-sky-100">
                  <Image
                    src={post.author.imageSrc}
                    alt=""
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="flex size-11 items-center justify-center rounded-full bg-sky-100 text-sm font-semibold text-primary ring-2 ring-sky-100">
                  {post.author.name
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join("")
                    .toUpperCase()}
                </div>
              )}
              <div>
                <p className="text-sm font-semibold text-navy">
                  {post.author.name}
                </p>
                <p className="text-xs text-slate-500">
                  {formatDate(post.publishedAt)} · {post.readingTimeMinutes} min
                  read
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Button
                className="rounded-full px-5 shadow-[0_12px_28px_rgb(11_79_138/0.2)]"
                render={<Link href={blogHref(post.slug)} />}
              >
                Read Full Article
                <ArrowRight />
              </Button>
            </div>

            <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-slate-500">
              <Clock3 className="size-3.5" aria-hidden />
              Estimated reading time {post.readingTimeMinutes} minutes
            </p>
          </div>
        </article>
      </ScrollReveal>
    </SectionWrapper>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}
