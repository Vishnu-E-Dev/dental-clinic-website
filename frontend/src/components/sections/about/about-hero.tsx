"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { aboutHero } from "@/data/about";

const easeLuxury = [0.16, 1, 0.3, 1] as const;

const textContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

const textItemVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: easeLuxury },
  },
};

export function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const primaryY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const detailY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const floatY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden"
      aria-labelledby="about-hero-heading"
    >
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#f7fbfe_0%,#eaf4fb_38%,#f3f8fc_72%,#ffffff_100%)]" />
      <motion.div
        className="pointer-events-none absolute -top-24 left-[-12%] size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(14_165_233/0.2),transparent_68%)] blur-3xl will-change-transform"
        style={{ y: reduceMotion ? 0 : bgY }}
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute top-[18%] right-[-8%] size-[28rem] rounded-full bg-[radial-gradient(circle,rgb(11_79_138/0.14),transparent_70%)] blur-3xl will-change-transform"
        style={{ y: reduceMotion ? 0 : floatY }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgb(11_79_138/0.08) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden
      />

      <Container className="relative z-10 pt-14 pb-16 md:pt-20 md:pb-20 lg:pt-24 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10 xl:gap-14">
          <motion.div
            className="relative z-20 max-w-xl lg:pt-6 xl:pt-10"
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={reduceMotion ? undefined : textContainerVariants}
          >
            <motion.div
              className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/55 px-3.5 py-1.5 shadow-[0_10px_30px_rgb(15_39_66/0.06)] backdrop-blur-md"
              variants={textItemVariants}
            >
              <span className="inline-flex size-5 items-center justify-center rounded-full bg-sky-100 text-primary">
                <Sparkles className="size-3" aria-hidden />
              </span>
              <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-primary uppercase">
                {aboutHero.eyebrow}
              </p>
            </motion.div>

            <motion.p
              className="font-heading mt-6 text-[clamp(3rem,8vw,5.4rem)] leading-[0.88] font-bold tracking-[-0.05em] text-navy"
              variants={textItemVariants}
            >
              {aboutHero.title}
            </motion.p>

            <motion.h1
              id="about-hero-heading"
              className="font-heading mt-5 max-w-[16ch] text-[clamp(1.45rem,2.6vw,2.05rem)] leading-[1.15] font-semibold tracking-[-0.03em] text-slate-700"
              variants={textItemVariants}
            >
              {aboutHero.headline}
            </motion.h1>

            <motion.p
              className="mt-5 max-w-md text-base leading-relaxed text-slate-600 md:text-lg"
              variants={textItemVariants}
            >
              {aboutHero.description}
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              variants={textItemVariants}
            >
              <Button
                size="lg"
                className="rounded-full px-6 shadow-[0_16px_34px_rgb(11_79_138/0.24)]"
                render={<Link href={aboutHero.primaryCta.href} />}
              >
                {aboutHero.primaryCta.label}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-sky-200/90 bg-white/70 px-6 text-navy backdrop-blur-sm hover:border-primary/35 hover:bg-sky-50 hover:text-primary"
                render={<Link href={aboutHero.secondaryCta.href} />}
              >
                {aboutHero.secondaryCta.label}
                <ArrowRight />
              </Button>
            </motion.div>

            <motion.ul
              className="mt-10 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3"
              variants={textItemVariants}
            >
              {aboutHero.highlights.map((item) => (
                <li
                  key={item.label}
                  className="rounded-2xl border border-white/80 bg-white/55 px-3.5 py-3 shadow-[0_12px_28px_rgb(15_39_66/0.05)] backdrop-blur-md"
                >
                  <p className="font-heading text-sm font-bold tracking-tight text-navy">
                    {item.label}
                  </p>
                  <p className="mt-1 text-[0.78rem] leading-snug text-slate-500">
                    {item.note}
                  </p>
                </li>
              ))}
            </motion.ul>
          </motion.div>

          <div className="relative mx-auto w-full max-w-[34rem] pb-8 sm:pb-10 lg:mx-0 lg:max-w-none lg:justify-self-end lg:pb-12">
            <div
              className="pointer-events-none absolute -top-8 right-6 hidden size-40 rounded-full border border-primary/15 md:block lg:size-48"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute top-24 -right-2 hidden h-40 w-40 rounded-[2rem] border border-sky-300/30 md:block"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute bottom-24 left-4 hidden size-24 rounded-full bg-[radial-gradient(circle,rgb(14_165_233/0.22),transparent_70%)] blur-xl md:block"
              aria-hidden
            />

            <motion.div
              className="relative ml-auto w-[86%] sm:w-[82%] lg:w-[88%]"
              initial={reduceMotion ? false : { opacity: 0, y: 48, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: easeLuxury, delay: 0.12 }}
              style={{ y: reduceMotion ? 0 : primaryY }}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem_2rem_2.75rem_1.35rem] shadow-[0_32px_70px_rgb(15_39_66/0.2)] ring-1 ring-white/60">
                <Image
                  src={aboutHero.image.src}
                  alt={aboutHero.image.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 85vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(165deg,rgb(255_255_255/0.12)_0%,transparent_34%,rgb(15_39_66/0.28)_100%)]" />
              </div>
            </motion.div>

            <motion.div
              className="absolute bottom-2 left-0 z-[1] w-[58%] sm:bottom-3 sm:w-[52%] lg:bottom-4 lg:left-[-4%] lg:w-[48%]"
              initial={reduceMotion ? false : { opacity: 0, x: -28, y: 28 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, ease: easeLuxury, delay: 0.28 }}
              style={{ y: reduceMotion ? 0 : secondaryY }}
            >
              <div className="relative aspect-[5/4] overflow-hidden rounded-[1.35rem_1.8rem_1.2rem_1.8rem] border-[3px] border-white shadow-[0_22px_48px_rgb(15_39_66/0.22)]">
                <Image
                  src={aboutHero.supportingImage.src}
                  alt={aboutHero.supportingImage.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 24vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(15_39_66/0.3)_100%)]" />
              </div>
            </motion.div>

            <motion.div
              className="absolute top-[8%] -left-1 w-[34%] sm:top-[10%] sm:left-[-2%] sm:w-[30%] lg:left-[-6%]"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.9, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, ease: easeLuxury, delay: 0.4 }}
              style={{ y: reduceMotion ? 0 : detailY }}
            >
              <div className="relative aspect-square overflow-hidden rounded-[1.4rem] border border-white/80 shadow-[0_18px_40px_rgb(15_39_66/0.18)] ring-1 ring-sky-100/80">
                <Image
                  src={aboutHero.detailImage.src}
                  alt={aboutHero.detailImage.alt}
                  fill
                  sizes="(max-width: 1024px) 28vw, 14vw"
                  className="object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              className="absolute top-[42%] right-0 z-10 hidden max-w-[11.5rem] sm:block lg:right-[-2%]"
              style={{ y: reduceMotion ? 0 : floatY }}
            >
              <motion.div
                className="rounded-2xl border border-white/70 bg-white/60 px-3.5 py-3 shadow-[0_16px_36px_rgb(15_39_66/0.12)] backdrop-blur-md"
                initial={reduceMotion ? false : { opacity: 0, x: 20 }}
                animate={
                  reduceMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 1, x: 0, y: [0, -7, 0] }
                }
                transition={
                  reduceMotion
                    ? { duration: 0.5, delay: 0.5 }
                    : {
                        opacity: {
                          duration: 0.7,
                          delay: 0.5,
                          ease: easeLuxury,
                        },
                        x: { duration: 0.7, delay: 0.5, ease: easeLuxury },
                        y: {
                          duration: 5.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 1.1,
                        },
                      }
                }
              >
                <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-primary uppercase">
                  Patient-first
                </p>
                <p className="font-heading mt-1 text-sm leading-snug font-bold text-navy">
                  Advanced planning with calm chairside care
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
