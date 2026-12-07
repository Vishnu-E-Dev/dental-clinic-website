"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ImageReveal } from "@/components/animations/image-reveal";
import { Container } from "@/components/layout/container";
import { Input } from "@/components/ui/input";
import { blogPageContent } from "@/data/blogs";
import { routes } from "@/config/routes";
import { fadeUpVariants } from "@/lib/motion";

type BlogHeroProps = {
  searchQuery: string;
  onSearchChange: (value: string) => void;
};

export function BlogHero({ searchQuery, onSearchChange }: BlogHeroProps) {
  const reduceMotion = useReducedMotion();
  const { hero } = blogPageContent;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-[linear-gradient(165deg,#f4f9fd_0%,#e8f3fb_42%,#f8fbfe_100%)]"
      aria-labelledby="blog-hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_18%,rgb(14_165_233/0.16),transparent_42%),radial-gradient(ellipse_at_88%_8%,rgb(11_79_138/0.12),transparent_40%)]"
        aria-hidden
      />

      <Container className="relative grid items-end gap-10 pt-14 pb-14 md:pt-16 md:pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pt-20 lg:pb-20">
        <motion.div
          className="relative z-10 max-w-xl"
          initial={reduceMotion || !mounted ? false : "hidden"}
          animate="visible"
          variants={fadeUpVariants}
        >
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href={routes.home} className="hover:text-primary">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="font-medium text-navy">Blog & Dental Health</li>
            </ol>
          </nav>

          <p className="mt-6 text-[0.72rem] font-semibold tracking-[0.18em] text-primary uppercase">
            {hero.eyebrow}
          </p>
          <h1
            id="blog-hero-heading"
            className="font-heading mt-4 text-[clamp(2.1rem,5vw,3.6rem)] leading-[1.02] font-bold tracking-[-0.04em] text-balance text-navy"
          >
            {hero.title}
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600 md:text-lg">
            {hero.description}
          </p>

          <label className="relative mt-8 block max-w-md">
            <span className="sr-only">Search blog articles</span>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400"
              aria-hidden
            />
            <Input
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search articles, topics or treatments"
              className="h-12 rounded-full border-sky-200/90 bg-white/90 pr-4 pl-10 shadow-[0_10px_24px_rgb(15_39_66/0.05)]"
            />
          </label>
        </motion.div>

        <div className="relative mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none">
          <div
            className="pointer-events-none absolute -top-5 -right-3 hidden h-[70%] w-[56%] rounded-[1.6rem] border border-primary/15 md:block"
            aria-hidden
          />
          <ImageReveal className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] shadow-[0_28px_60px_rgb(15_39_66/0.18)] sm:aspect-[5/6]">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(15_39_66/0.4)_100%)]" />
          </ImageReveal>
          <motion.div
            className="absolute -bottom-5 -left-2 w-[56%] overflow-hidden rounded-[1.15rem] border border-white/70 shadow-[0_18px_40px_rgb(15_39_66/0.2)] sm:-left-5"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative aspect-[5/4]">
              <Image
                src={hero.supportingImage.src}
                alt={hero.supportingImage.alt}
                fill
                sizes="(max-width: 1024px) 45vw, 22vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
