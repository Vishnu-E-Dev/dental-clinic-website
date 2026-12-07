"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Stethoscope } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ImageReveal } from "@/components/animations/image-reveal";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { doctorsPageContent } from "@/data/doctors";
import { fadeUpVariants } from "@/lib/motion";

export function DoctorsHero() {
  const reduceMotion = useReducedMotion();
  const { hero } = doctorsPageContent;

  return (
    <section
      className="relative overflow-hidden bg-[linear-gradient(165deg,#f4f9fd_0%,#e8f3fb_42%,#f8fbfe_100%)]"
      aria-labelledby="doctors-hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_18%,rgb(14_165_233/0.16),transparent_42%),radial-gradient(ellipse_at_88%_8%,rgb(11_79_138/0.12),transparent_40%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-[70%] -translate-x-1/2 rounded-full bg-sky-200/35 blur-3xl"
        aria-hidden
      />

      <Container className="relative grid items-center gap-8 pt-8 pb-10 md:gap-10 md:pt-10 md:pb-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pt-12 lg:pb-14">
        <motion.div
          className="relative z-10 flex max-w-xl flex-col justify-center"
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={fadeUpVariants}
        >
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/15 bg-white/85 px-3.5 py-1.5 text-[0.7rem] font-semibold tracking-[0.16em] text-primary uppercase shadow-sm backdrop-blur-sm">
            <Stethoscope className="size-3.5" aria-hidden />
            {hero.eyebrow}
          </p>
          <p className="font-heading mt-4 text-[clamp(2.35rem,6vw,4.1rem)] leading-[0.94] font-bold tracking-[-0.045em] text-navy">
            {hero.title}
          </p>
          <h1
            id="doctors-hero-heading"
            className="font-heading mt-3 max-w-[22ch] text-[clamp(1.2rem,2.2vw,1.7rem)] leading-snug font-semibold tracking-[-0.025em] text-slate-700"
          >
            {hero.headline}
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600 md:text-lg">
            {hero.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              size="lg"
              className="rounded-full px-6 shadow-[0_14px_30px_rgb(11_79_138/0.22)]"
              render={<a href={hero.primaryCta.href} />}
            >
              {hero.primaryCta.label}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-sky-200 bg-white/80 px-6 text-navy hover:border-primary/35 hover:bg-sky-50 hover:text-primary"
              render={<Link href={hero.secondaryCta.href} />}
            >
              {hero.secondaryCta.label}
              <ArrowRight />
            </Button>
          </div>

          <dl className="mt-7 grid max-w-md grid-cols-3 gap-2.5">
            {hero.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[0.9rem] border border-sky-200/80 bg-white/80 px-3 py-2.5 shadow-[0_10px_24px_rgb(15_39_66/0.05)] backdrop-blur-sm"
              >
                <dt className="text-[0.62rem] font-medium tracking-[0.08em] text-slate-500 uppercase">
                  {stat.label}
                </dt>
                <dd className="font-heading mt-1 text-base font-bold tracking-tight text-navy sm:text-lg">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <div className="relative mx-auto w-full max-w-lg pb-5 lg:mx-0 lg:max-w-none lg:pb-4">
          <div
            className="pointer-events-none absolute -top-4 -right-3 hidden h-[70%] w-[56%] rounded-[1.75rem] border border-primary/15 md:block"
            aria-hidden
          />
          <ImageReveal className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] shadow-[0_28px_60px_rgb(15_39_66/0.18)] sm:aspect-[5/6]">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 42vw"
              className="object-cover object-center transition-transform duration-[1.1s] ease-out hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(15_39_66/0.4)_100%)]" />
          </ImageReveal>

          <motion.div
            className="absolute -bottom-2 -left-2 w-[54%] overflow-hidden rounded-[1.15rem] border-4 border-white shadow-[0_18px_40px_rgb(15_39_66/0.2)] sm:-left-5 sm:w-[48%]"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.25,
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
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