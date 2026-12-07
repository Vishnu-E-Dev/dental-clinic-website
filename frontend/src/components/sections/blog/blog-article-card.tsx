"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { blogHref } from "@/data/blogs";
import type { BlogArticle } from "@/types/blog";
import { cn } from "@/lib/utils";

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

type BlogArticleCardProps = {
  post: BlogArticle;
  variant?: "standard" | "horizontal" | "compact";
  className?: string;
};

export function BlogArticleCard({
  post,
  variant = "standard",
  className,
}: BlogArticleCardProps) {
  const reduceMotion = useReducedMotion();
  const hoverState = reduceMotion ? undefined : "hover";

  if (variant === "horizontal") {
    return (
      <motion.article
        className={cn(
          "group relative grid overflow-hidden rounded-[1rem] border border-sky-200/80 bg-white shadow-[0_14px_36px_rgb(15_39_66/0.06)] md:grid-cols-[0.9fr_1.1fr]",
          className,
        )}
        initial="rest"
        animate="rest"
        whileHover={hoverState}
        variants={{
          rest: { y: 0, transition: leaveTween },
          hover: { y: -4, transition: hoverSpring },
        }}
      >
        <CardChrome />
        <Link href={blogHref(post.slug)} className="relative min-h-[14rem] overflow-hidden md:min-h-full">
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
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgb(15_39_66/0.35)_100%)]" />
        </Link>
        <div className="relative z-10 flex flex-col bg-[linear-gradient(180deg,#ffffff_0%,#f5faff_100%)] p-5 sm:p-6">
          <MetaRow post={post} />
          <h3 className="font-heading mt-3 text-xl font-semibold tracking-tight text-navy">
            <Link href={blogHref(post.slug)} className="hover:text-primary">
              {post.title}
            </Link>
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
            {post.excerpt}
          </p>
          <AuthorRow post={post} />
          <ReadMoreLink slug={post.slug} />
        </div>
      </motion.article>
    );
  }

  if (variant === "compact") {
    return (
      <Link
        href={blogHref(post.slug)}
        className={cn(
          "group flex gap-3 rounded-[0.85rem] border border-sky-200/80 bg-white/90 p-2.5 shadow-[0_10px_24px_rgb(15_39_66/0.05)] transition-[transform,box-shadow] duration-400 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgb(11_79_138/0.12)]",
          className,
        )}
      >
        <div className="relative size-[4.5rem] shrink-0 overflow-hidden rounded-md">
          <Image
            src={post.imageSrc}
            alt=""
            fill
            sizes="72px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="min-w-0 py-0.5">
          <p className="text-[0.62rem] font-semibold tracking-[0.1em] text-primary uppercase">
            {post.category}
          </p>
          <h3 className="font-heading mt-1 line-clamp-2 text-sm font-semibold tracking-tight text-navy">
            {post.title}
          </h3>
          <p className="mt-1 inline-flex items-center gap-1 text-[0.7rem] text-slate-500">
            <Clock3 className="size-3" aria-hidden />
            {post.readingTimeMinutes} min read
          </p>
        </div>
      </Link>
    );
  }

  return (
    <motion.article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[0.9rem] border border-sky-200/80 bg-white shadow-[0_12px_32px_rgb(15_39_66/0.06)]",
        className,
      )}
      initial="rest"
      animate="rest"
      whileHover={hoverState}
      variants={{
        rest: { y: 0, transition: leaveTween },
        hover: { y: -6, transition: hoverSpring },
      }}
    >
      <CardChrome />
      <Link
        href={blogHref(post.slug)}
        className="relative aspect-[16/10] overflow-hidden bg-slate-100"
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
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(15_39_66/0.05)_0%,transparent_40%,rgb(15_39_66/0.35)_100%)]" />
        <Badge className="absolute top-3 left-3 z-10 rounded-md border border-white/40 bg-white/90 text-[0.62rem] text-primary backdrop-blur-sm">
          {post.category}
        </Badge>
      </Link>
      <div className="relative z-10 flex flex-1 flex-col border-t border-sky-100/90 bg-[linear-gradient(180deg,#ffffff_0%,#f5faff_100%)] px-5 pt-5 pb-5">
        <MetaRow post={post} showCategory={false} />
        <h3 className="font-heading mt-3 text-[1.12rem] leading-snug font-semibold tracking-[-0.02em] text-navy">
          <Link href={blogHref(post.slug)} className="hover:text-primary">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
          {post.excerpt}
        </p>
        <AuthorRow post={post} />
        <ReadMoreLink slug={post.slug} />
      </div>
    </motion.article>
  );
}

function CardChrome() {
  return (
    <>
      <motion.div
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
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
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] ring-1 ring-sky-300/45"
        variants={{
          rest: { opacity: 0, transition: leaveTween },
          hover: { opacity: 1, transition: softTween },
        }}
        aria-hidden
      />
    </>
  );
}

function MetaRow({
  post,
  showCategory = true,
}: {
  post: BlogArticle;
  showCategory?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-[0.7rem] text-slate-500">
      {showCategory ? (
        <span className="font-semibold tracking-[0.08em] text-primary uppercase">
          {post.category}
        </span>
      ) : null}
      {post.isDemonstration ? (
        <span className="rounded-md bg-sky-50 px-1.5 py-0.5 text-[0.62rem] text-primary">
          Demonstration
        </span>
      ) : null}
      <span>{formatDate(post.publishedAt)}</span>
      <span aria-hidden>·</span>
      <span className="inline-flex items-center gap-1">
        <Clock3 className="size-3" aria-hidden />
        {post.readingTimeMinutes} min
      </span>
    </div>
  );
}

function AuthorRow({ post }: { post: BlogArticle }) {
  return (
    <div className="mt-4 flex items-center gap-2.5">
      <div className="relative size-8 overflow-hidden rounded-full ring-2 ring-sky-100">
        <Image
          src={post.author.imageSrc}
          alt=""
          fill
          sizes="32px"
          className="object-cover"
        />
      </div>
      <div className="min-w-0">
        <p className="truncate text-xs font-semibold text-navy">
          {post.author.name}
        </p>
        <p className="truncate text-[0.65rem] text-slate-500">
          {post.author.role}
        </p>
      </div>
    </div>
  );
}

function ReadMoreLink({ slug }: { slug: string }) {
  return (
    <Link
      href={blogHref(slug)}
      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-navy"
    >
      Read more
      <motion.span
        className="inline-flex"
        variants={{
          rest: { x: 0, transition: leaveTween },
          hover: { x: 4, transition: softTween },
        }}
      >
        <ArrowRight className="size-4" />
      </motion.span>
    </Link>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}
