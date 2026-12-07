"use client";

import Image from "next/image";
import { Armchair, Sparkles, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ImageReveal } from "@/components/animations/image-reveal";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { Container } from "@/components/layout/container";
import { aboutFacilities } from "@/data/about";

const softTween = {
  type: "tween" as const,
  duration: 0.5,
  ease: [0.22, 1, 0.36, 1] as const,
};

const hoverSpring = {
  type: "spring" as const,
  stiffness: 260,
  damping: 22,
  mass: 0.7,
};

const featureIcons = {
  consult: Sparkles,
  operatory: Armchair,
  sterile: ShieldCheck,
} as const;

export function AboutFacilities() {
  const [featured, ...rest] = aboutFacilities.features;
  const reduceMotion = useReducedMotion();
  const hoverState = reduceMotion ? undefined : "hover";
  const FeaturedIcon =
    featureIcons[featured?.id as keyof typeof featureIcons] ?? Sparkles;

  return (
    <section
      className="section-y relative isolate overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f5f9fd_48%,#eef6fb_100%)]"
      aria-labelledby="about-facilities-heading"
    >
      <div
        className="pointer-events-none absolute top-[-10%] right-[-6%] size-[24rem] rounded-full bg-[radial-gradient(circle,rgb(14_165_233/0.14),transparent_70%)] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-[-12%] left-[-8%] size-[22rem] rounded-full bg-[radial-gradient(circle,rgb(11_79_138/0.1),transparent_70%)] blur-3xl"
        aria-hidden
      />

      <Container className="relative z-10">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white/80 px-3.5 py-1.5 shadow-[0_10px_28px_rgb(15_39_66/0.05)] backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden />
            <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-primary uppercase">
              {aboutFacilities.eyebrow}
            </p>
          </div>
          <h2
            id="about-facilities-heading"
            className="font-heading mt-5 text-[clamp(1.9rem,3.4vw,2.85rem)] leading-[1.08] font-bold tracking-[-0.035em] text-balance text-navy"
          >
            {aboutFacilities.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
            {aboutFacilities.description}
          </p>
        </ScrollReveal>

        {featured ? (
          <ScrollReveal className="mt-12 md:mt-14">
            <motion.article
              className="group relative overflow-hidden rounded-[1.85rem] border border-sky-100/70 bg-white shadow-[0_28px_70px_rgb(15_39_66/0.12)]"
              initial="rest"
              animate="rest"
              whileHover={hoverState}
              variants={{
                rest: { y: 0, transition: softTween },
                hover: { y: -6, transition: hoverSpring },
              }}
            >
              <ImageReveal className="relative aspect-[16/11] sm:aspect-[16/9] lg:aspect-[2.15/1]">
                <motion.div
                  className="absolute inset-0"
                  variants={{
                    rest: { scale: 1, transition: softTween },
                    hover: { scale: 1.035, transition: softTween },
                  }}
                >
                  <Image
                    src={featured.image.src}
                    alt={featured.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 1120px"
                    className="object-cover object-[center_42%]"
                    priority={false}
                  />
                </motion.div>

                <div
                  className="absolute inset-0 bg-[linear-gradient(180deg,transparent_28%,rgb(15_39_66/0.18)_58%,rgb(15_39_66/0.72)_100%)]"
                  aria-hidden
                />
                <div
                  className="absolute inset-y-0 left-0 w-[52%] max-w-xl bg-[linear-gradient(90deg,rgb(15_39_66/0.55)_0%,rgb(15_39_66/0.22)_62%,transparent_100%)]"
                  aria-hidden
                />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 md:p-8">
                  <div className="max-w-lg">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex size-10 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-sky-100 backdrop-blur-md">
                        <FeaturedIcon className="size-[1.1rem]" aria-hidden />
                      </span>
                      <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-sky-100 uppercase">
                        {featured.label}
                      </p>
                    </div>
                    <h3 className="font-heading mt-3 text-[clamp(1.45rem,2.6vw,2.15rem)] font-bold tracking-tight text-white drop-shadow-[0_8px_24px_rgb(15_39_66/0.35)]">
                      {featured.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-white/85 md:text-base">
                      {featured.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {featured.highlights.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-white/25 bg-white/12 px-3 py-1 text-[0.7rem] font-medium tracking-wide text-sky-50 backdrop-blur-sm"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ImageReveal>
            </motion.article>
          </ScrollReveal>
        ) : null}

        <StaggerContainer className="mt-7 grid gap-5 md:mt-8 md:grid-cols-2 md:gap-6">
          {rest.map((feature, index) => {
            const Icon =
              featureIcons[feature.id as keyof typeof featureIcons] ??
              ShieldCheck;

            return (
              <StaggerItem key={feature.id} className="h-full">
                <motion.article
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.65rem] border border-sky-100/90 bg-white/90 shadow-[0_18px_48px_rgb(15_39_66/0.08)] backdrop-blur-sm"
                  initial="rest"
                  animate="rest"
                  whileHover={hoverState}
                  variants={{
                    rest: { y: 0, transition: softTween },
                    hover: { y: -10, transition: hoverSpring },
                  }}
                >
                  <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[5/4]">
                    <motion.div
                      className="absolute inset-0"
                      variants={{
                        rest: { scale: 1, transition: softTween },
                        hover: { scale: 1.05, transition: softTween },
                      }}
                    >
                      <Image
                        src={feature.image.src}
                        alt={feature.image.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-[center_40%]"
                      />
                    </motion.div>
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[rgb(15_39_66/0.55)] via-[rgb(15_39_66/0.12)] to-transparent"
                      aria-hidden
                    />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="inline-flex size-10 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-white backdrop-blur-md">
                        <Icon className="size-[1.05rem]" aria-hidden />
                      </span>
                      <span className="rounded-full border border-white/25 bg-white/15 px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-md">
                        {feature.label}
                      </span>
                    </div>
                    <p className="font-heading absolute right-4 bottom-4 text-[1.7rem] leading-none font-bold tracking-[-0.04em] text-white/35">
                      {String(index + 2).padStart(2, "0")}
                    </p>
                  </div>

                  <div className="relative flex flex-1 flex-col p-5 md:p-6">
                    <motion.div
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_0%,rgb(14_165_233/0.1),transparent_55%)]"
                      variants={{
                        rest: { opacity: 0, transition: softTween },
                        hover: { opacity: 1, transition: softTween },
                      }}
                      aria-hidden
                    />
                    <h3 className="font-heading relative text-xl font-bold tracking-tight text-navy md:text-[1.35rem]">
                      {feature.title}
                    </h3>
                    <p className="relative mt-2 flex-1 text-sm leading-relaxed text-slate-600 md:text-[0.95rem]">
                      {feature.description}
                    </p>
                    <ul className="relative mt-4 flex flex-wrap gap-2">
                      {feature.highlights.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-sky-100 bg-sky-50/80 px-2.5 py-1 text-[0.68rem] font-medium text-primary"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                    <motion.div
                      className="relative mt-5 h-[2px] origin-left rounded-full bg-gradient-to-r from-primary to-sky-400"
                      variants={{
                        rest: {
                          scaleX: 0.35,
                          opacity: 0.55,
                          transition: softTween,
                        },
                        hover: {
                          scaleX: 1,
                          opacity: 1,
                          transition: softTween,
                        },
                      }}
                      aria-hidden
                    />
                  </div>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
