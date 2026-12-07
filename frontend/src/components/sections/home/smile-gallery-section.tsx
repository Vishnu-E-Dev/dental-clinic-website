"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { BeforeAfterSlider } from "@/components/common/before-after-slider";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Button } from "@/components/ui/button";
import { smileCases } from "@/data/smile-cases";
import { routes } from "@/config/routes";
import { cn } from "@/lib/utils";

const softTween = {
  type: "tween" as const,
  duration: 0.45,
  ease: [0.16, 1, 0.3, 1] as const,
};

export function SmileGallerySection() {
  const [activeId, setActiveId] = useState(smileCases[0]?.id ?? "");
  const reduceMotion = useReducedMotion();
  const featured =
    smileCases.find((item) => item.id === activeId) ?? smileCases[0];

  if (!featured) return null;

  return (
    <SectionWrapper
      tone="blue"
      className="relative overflow-x-clip"
      aria-labelledby="home-smile-heading"
    >
      <div
        className="pointer-events-none absolute -top-20 left-[-8%] size-[24rem] rounded-full bg-[radial-gradient(circle,rgb(14_165_233/0.14),transparent_68%)] blur-2xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[-10%] bottom-[-18%] size-[22rem] rounded-full bg-[radial-gradient(circle,rgb(11_79_138/0.12),transparent_70%)] blur-2xl"
        aria-hidden
      />

      <div className="relative grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 xl:gap-16">
        <ScrollReveal>
          <p className="text-[0.75rem] font-semibold tracking-[0.16em] text-primary/80 uppercase">
            Smile gallery
          </p>
          <h2
            id="home-smile-heading"
            className="font-heading mt-3 text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance text-navy"
          >
            Compare illustrative patient smiles before and after treatment.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
            Drag the slider to reveal the after-treatment smile. Demonstration
            imagery only — replace with consent-approved patient photographs
            before launch.
          </p>

          <div
            className="-mx-1 mt-7 flex gap-2.5 overflow-x-auto px-1 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label="Smile cases"
          >
            {smileCases.map((item) => {
              const isActive = item.id === featured.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "min-h-11 shrink-0 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-sky-200 bg-white/80 text-navy hover:border-primary/40 hover:text-primary",
                  )}
                >
                  {item.category}
                </button>
              );
            })}
          </div>

          <div className="mt-8">
            <Button
              className="rounded-full px-6"
              render={<Link href={routes.smileGallery} />}
            >
              View Smile Gallery
              <ArrowRight />
            </Button>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="relative">
            <div
              className="pointer-events-none absolute -inset-3 rounded-[1.75rem] border border-primary/10"
              aria-hidden
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={featured.id}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={softTween}
              >
                <BeforeAfterSlider
                  beforeSrc={featured.beforeSrc}
                  afterSrc={featured.afterSrc}
                  beforeAlt={`Demonstration before image for ${featured.title}`}
                  afterAlt={`Demonstration after image for ${featured.title}`}
                  title={featured.title}
                  description={featured.description}
                  category={featured.category}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}
