"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { blogHref } from "@/data/blogs";
import { routes } from "@/config/routes";
import type { BlogPreview } from "@/types/home";

const softTween = {
  type: "tween" as const,
  duration: 0.55,
  ease: [0.16, 1, 0.3, 1] as const,
};

const leaveTween = {
  type: "tween" as const,
  duration: 0.4,
  ease: [0.33, 1, 0.68, 1] as const,
};

const hoverSpring = {
  type: "spring" as const,
  stiffness: 200,
  damping: 26,
  mass: 0.8,
};

type BlogSectionProps = {
  posts?: BlogPreview[];
};

export function BlogSection({ posts = [] }: BlogSectionProps) {
  if (!posts.length) return null;

  return (
    <SectionWrapper
      className="relative overflow-x-clip"
      aria-labelledby="home-blog-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgb(14_165_233/0.07),transparent_45%),radial-gradient(ellipse_at_bottom_left,rgb(11_79_138/0.05),transparent_50%)]"
        aria-hidden
      />

      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <ScrollReveal className="max-w-2xl">
          <p className="text-[0.75rem] font-semibold tracking-[0.16em] text-primary/80 uppercase">
            Dental health insights
          </p>
          <h2
            id="home-blog-heading"
            className="font-heading mt-3 text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance text-navy"
          >
            Practical guidance for healthier everyday smiles.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
            Clinical team articles for clearer everyday oral-health decisions.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <Button
            variant="outline"
            className="min-h-11 w-full rounded-full border-primary/20 bg-white px-5 sm:w-auto"
            render={<Link href={routes.blog} />}
          >
            View All Articles
            <ArrowRight />
          </Button>
        </ScrollReveal>
      </div>

      <StaggerContainer className="relative mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {posts.map((post) => (
          <StaggerItem key={post.slug}>
            <BlogArticleCard post={post} />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  );
}

function BlogArticleCard({
  post,
}: {
  post: BlogPreview;
}) {
  const reduceMotion = useReducedMotion();
  const hoverState = reduceMotion ? undefined : "hover";

  return (
    <motion.article
      className="group relative flex h-full flex-col overflow-hidden rounded-[0.85rem] border border-sky-200/80 bg-white shadow-[0_12px_32px_rgb(15_39_66/0.06)]"
      initial="rest"
      animate="rest"
      whileHover={hoverState}
      variants={{
        rest: { y: 0, transition: leaveTween },
        hover: { y: -6, transition: hoverSpring },
      }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 z-20 rounded-[0.85rem]"
        variants={{
          rest: {
            boxShadow: "0 12px 32px rgba(15,39,66,0.06)",
            transition: leaveTween,
          },
          hover: {
            boxShadow: "0 24px 48px rgba(14,165,233,0.16)",
            transition: softTween,
          },
        }}
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute inset-0 z-20 rounded-[0.85rem] ring-1 ring-sky-300/45"
        variants={{
          rest: { opacity: 0, transition: leaveTween },
          hover: { opacity: 1, transition: softTween },
        }}
        aria-hidden
      />

      <Link
        href={blogHref(post.slug)}
        className="relative block aspect-[16/10] overflow-hidden bg-slate-100"
      >
        <motion.div
          className="absolute inset-0"
          variants={{
            rest: { scale: 1, transition: leaveTween },
            hover: { scale: 1.06, transition: softTween },
          }}
        >
          <Image
            src={post.imageSrc}
            alt={post.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(15_39_66/0.05)_0%,transparent_40%,rgb(15_39_66/0.35)_100%)]" />
        <motion.div
          className="absolute inset-0 bg-[linear-gradient(135deg,rgb(11_79_138/0.28),transparent_55%)]"
          variants={{
            rest: { opacity: 0, transition: leaveTween },
            hover: { opacity: 1, transition: softTween },
          }}
          aria-hidden
        />
        <div className="absolute top-3 left-3 z-10 flex flex-wrap items-center gap-2">
          <Badge className="rounded-md border border-white/40 bg-white/90 text-[0.62rem] text-primary backdrop-blur-sm">
            {post.category}
          </Badge>
          <span className="rounded-md border border-white/25 bg-navy/55 px-2 py-0.5 text-[0.6rem] font-medium tracking-wide text-white backdrop-blur-md">
            {post.dateLabel}
          </span>
        </div>
      </Link>

      <div className="relative z-10 flex flex-1 flex-col border-t border-sky-100/90 bg-[linear-gradient(180deg,#ffffff_0%,#f5faff_100%)] px-5 pt-5 pb-5">
        {post.isDemonstration ? (
          <div className="mb-2.5 flex items-center gap-2">
            <span className="h-px w-3.5 bg-primary/45" aria-hidden />
            <p className="text-[0.62rem] font-semibold tracking-[0.12em] text-primary/80 uppercase">
              Demonstration article
            </p>
          </div>
        ) : null}

        <h3 className="font-heading text-[1.15rem] leading-snug font-semibold tracking-[-0.02em] text-balance text-navy">
          <Link
            href={blogHref(post.slug)}
            className="transition-colors duration-300 hover:text-primary"
          >
            {post.title}
          </Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
          {post.excerpt}
        </p>

        <Link
          href={blogHref(post.slug)}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-navy"
        >
          Read more
          <motion.span
            variants={{
              rest: { x: 0, transition: leaveTween },
              hover: { x: 4, transition: softTween },
            }}
            className="inline-flex"
          >
            <ArrowRight className="size-4" />
          </motion.span>
        </Link>
      </div>
    </motion.article>
  );
}
