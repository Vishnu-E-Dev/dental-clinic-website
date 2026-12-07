"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  ShieldCheck,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Container } from "@/components/layout/container";
import { BlogArticleCard } from "@/components/sections/blog/blog-article-card";
import { BlogReadingProgress } from "@/components/sections/blog/blog-reading-progress";
import { BlogShare } from "@/components/sections/blog/blog-share";
import { BlogTableOfContents } from "@/components/sections/blog/blog-table-of-contents";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { blogHref } from "@/data/blogs";
import { treatments } from "@/data/treatments";
import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";
import type { BlogArticle } from "@/types/blog";
import { fadeUpVariants } from "@/lib/motion";

type BlogDetailPageProps = {
  post: BlogArticle;
  relatedPosts?: BlogArticle[];
  previous?: BlogArticle | null;
  next?: BlogArticle | null;
};

export function BlogDetailPageView({
  post,
  relatedPosts = [],
  previous = null,
  next = null,
}: BlogDetailPageProps) {
  const reduceMotion = useReducedMotion();
  const tocItems = post.content
    .filter(
      (block): block is Extract<BlogArticle["content"][number], { type: "heading" }> =>
        block.type === "heading",
    )
    .map((block) => ({ id: block.id, text: block.text }));

  const relatedTreatments = treatments.filter((treatment) =>
    post.relatedTreatmentSlugs.includes(treatment.slug),
  );

  const shareUrl = `${siteConfig.url}${blogHref(post.slug)}`;

  return (
    <>
      <BlogReadingProgress />

      <section
        className="relative overflow-hidden bg-[linear-gradient(165deg,#f4f9fd_0%,#e8f3fb_40%,#f8fbfe_100%)]"
        aria-labelledby="blog-detail-heading"
      >
        <Container className="relative pt-10 pb-12 md:pt-14 md:pb-16">
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={fadeUpVariants}
          >
            <Link
              href={routes.blog}
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-navy"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Back to Blog
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Badge className="rounded-md border border-sky-200 bg-white text-primary">
                {post.category}
              </Badge>
              {post.isDemonstration ? (
                <Badge
                  variant="secondary"
                  className="rounded-md border border-sky-200/80"
                >
                  Demonstration article
                </Badge>
              ) : null}
            </div>

            <h1
              id="blog-detail-heading"
              className="font-heading mt-4 max-w-4xl text-[clamp(2rem,4.2vw,3.3rem)] leading-[1.05] font-bold tracking-[-0.04em] text-navy"
            >
              {post.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 md:text-lg">
              {post.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-2.5">
                <div className="relative size-10 overflow-hidden rounded-full ring-2 ring-sky-100">
                  <Image
                    src={post.author.imageSrc}
                    alt=""
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-navy">{post.author.name}</p>
                  <p className="text-xs text-slate-500">{post.author.role}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="size-3.5" aria-hidden />
                Published {formatDate(post.publishedAt)}
              </span>
              <span>Updated {formatDate(post.updatedAt)}</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="size-3.5" aria-hidden />
                {post.readingTimeMinutes} min read
              </span>
            </div>
          </motion.div>

          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[1.35rem] border border-sky-200/70 shadow-[0_24px_50px_rgb(15_39_66/0.14)]">
            <Image
              src={post.heroImageSrc ?? post.imageSrc}
              alt={post.imageAlt}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1100px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgb(15_39_66/0.28)_100%)]" />
          </div>
        </Container>
      </section>

      <SectionWrapper className="relative overflow-x-clip">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-start xl:grid-cols-[minmax(0,1fr)_18rem]">
          <article
            id="blog-article-body"
            className="mx-auto w-full max-w-3xl"
          >
            {post.isDemonstration ? (
              <div className="mb-8 rounded-[1rem] border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-sm text-amber-950">
                Educational demonstration content only. Not clinical advice.
                Pending review by a qualified dental professional.
              </div>
            ) : null}

            <div className="space-y-6">
              {post.content.map((block, index) => {
                if (block.type === "paragraph") {
                  return (
                    <p
                      key={`p-${index}`}
                      className="text-[1.05rem] leading-relaxed text-slate-700"
                    >
                      {block.text}
                    </p>
                  );
                }

                if (block.type === "heading") {
                  return (
                    <h2
                      key={block.id}
                      id={block.id}
                      className="font-heading scroll-mt-28 pt-4 text-2xl font-bold tracking-tight text-navy"
                    >
                      {block.text}
                    </h2>
                  );
                }

                if (block.type === "list") {
                  return (
                    <ul
                      key={`list-${index}`}
                      className="list-disc space-y-2 pl-5 text-[1.05rem] leading-relaxed text-slate-700"
                    >
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                }

                if (block.type === "tip") {
                  return (
                    <aside
                      key={`tip-${index}`}
                      className="rounded-[1rem] border border-sky-200/80 bg-[linear-gradient(165deg,#e8f4ff_0%,#f5faff_55%,#ffffff_100%)] p-5"
                    >
                      <p className="text-[0.7rem] font-semibold tracking-[0.12em] text-primary uppercase">
                        {block.title}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700 md:text-base">
                        {block.text}
                      </p>
                    </aside>
                  );
                }

                return (
                  <figure
                    key={`img-${index}`}
                    className="overflow-hidden rounded-[1rem] border border-sky-200/70"
                  >
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={block.src}
                        alt={block.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 720px"
                        className="object-cover"
                      />
                    </div>
                    {block.caption ? (
                      <figcaption className="bg-sky-50/70 px-4 py-3 text-sm text-slate-600">
                        {block.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                );
              })}
            </div>

            <div className="mt-10 flex items-start gap-3 rounded-[1rem] border border-sky-200/80 bg-white p-5">
              <ShieldCheck className="mt-0.5 size-5 text-primary" aria-hidden />
              <div>
                <p className="font-heading text-sm font-semibold text-navy">
                  Clinical reviewer
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  {post.reviewer.name} · {post.reviewer.role}
                </p>
              </div>
            </div>
          </article>

          <aside className="space-y-5 lg:sticky lg:top-24">
            <BlogTableOfContents items={tocItems} />
            <BlogShare title={post.title} url={shareUrl} />

            {relatedTreatments.length > 0 ? (
              <div className="rounded-[1rem] border border-sky-200/80 bg-white p-5">
                <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-primary uppercase">
                  Related treatments
                </p>
                <ul className="mt-3 space-y-2">
                  {relatedTreatments.map((treatment) => (
                    <li key={treatment.slug}>
                      <Link
                        href={treatment.href}
                        className="text-sm font-medium text-navy transition-colors hover:text-primary"
                      >
                        {treatment.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <Button
              className="w-full rounded-full shadow-[0_12px_28px_rgb(11_79_138/0.2)]"
              render={<Link href={routes.bookAppointment} />}
            >
              Book Appointment
            </Button>
          </aside>
        </div>
      </SectionWrapper>

      <SectionWrapper tone="blue" aria-labelledby="blog-related-heading">
        <ScrollReveal className="max-w-2xl">
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
            Keep reading
          </p>
          <h2
            id="blog-related-heading"
            className="font-heading mt-3 text-[clamp(1.7rem,3vw,2.4rem)] font-bold tracking-tight text-navy"
          >
            Related articles
          </h2>
        </ScrollReveal>

        <StaggerContainer className="mt-10 grid gap-5 md:grid-cols-3">
          {relatedPosts.map((item) => (
            <StaggerItem key={item.slug}>
              <BlogArticleCard post={item} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-10 grid gap-3 md:grid-cols-2">
          {previous ? (
            <Link
              href={blogHref(previous.slug)}
              className="rounded-[1rem] border border-sky-200/80 bg-white p-5 transition-colors hover:border-primary/35"
            >
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-primary uppercase">
                <ArrowLeft className="size-3.5" />
                Previous
              </p>
              <p className="font-heading mt-2 text-lg font-semibold text-navy">
                {previous.title}
              </p>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              href={blogHref(next.slug)}
              className="rounded-[1rem] border border-sky-200/80 bg-white p-5 text-right transition-colors hover:border-primary/35"
            >
              <p className="inline-flex items-center justify-end gap-2 text-xs font-semibold tracking-[0.1em] text-primary uppercase">
                Next
                <ArrowRight className="size-3.5" />
              </p>
              <p className="font-heading mt-2 text-lg font-semibold text-navy">
                {next.title}
              </p>
            </Link>
          ) : null}
        </div>
      </SectionWrapper>

      <section className="relative overflow-hidden bg-navy py-16 text-white md:py-20">
        <Container className="relative text-center">
          <h2 className="font-heading text-[clamp(1.7rem,3vw,2.5rem)] font-bold tracking-tight text-balance">
            Ready to talk through your smile goals?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/75 md:text-lg">
            Turn what you have read into a calm consultation. Demonstration
            booking flow only.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              size="lg"
              className="rounded-full bg-white px-6 text-primary hover:bg-white/95"
              render={<Link href={routes.bookAppointment} />}
            >
              Book Appointment
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-white/35 bg-transparent px-6 text-white hover:border-white/60 hover:bg-white/10 hover:text-white"
              render={<Link href={routes.dentalServices} />}
            >
              Explore Treatments
              <ArrowRight />
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}
