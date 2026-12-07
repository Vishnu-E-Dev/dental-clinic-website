"use client";

import { useMemo } from "react";
import { Expand } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { BeforeAfterSlider } from "@/components/common/before-after-slider";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import {
  smileGalleryCases,
  smileGalleryCategories,
  type SmileGalleryCategory,
} from "@/data/smile-gallery";
import { cn } from "@/lib/utils";

type SmileGalleryCollectionProps = {
  category: SmileGalleryCategory;
  onCategoryChange: (category: SmileGalleryCategory) => void;
  onOpenPreview: (caseId: string) => void;
};

const softTween = {
  type: "tween" as const,
  duration: 0.32,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function SmileGalleryCollection({
  category,
  onCategoryChange,
  onOpenPreview,
}: SmileGalleryCollectionProps) {
  const reduceMotion = useReducedMotion();

  const filtered = useMemo(() => {
    if (category === "All") return smileGalleryCases;
    return smileGalleryCases.filter((item) => item.category === category);
  }, [category]);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    map.set("All", smileGalleryCases.length);
    for (const item of smileGalleryCases) {
      map.set(item.category, (map.get(item.category) ?? 0) + 1);
    }
    return map;
  }, []);

  return (
    <section
      id="smile-transformations"
      className="section-y relative isolate overflow-hidden scroll-mt-28 bg-white"
      aria-labelledby="smile-transformations-heading"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[22rem] bg-[linear-gradient(180deg,#eef6fb_0%,rgba(255,255,255,0)_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-24 right-[8%] hidden h-40 w-px bg-gradient-to-b from-sky-200/0 via-sky-200 to-sky-200/0 lg:block"
        aria-hidden
      />

      <Container className="relative z-10">
        <ScrollReveal>
          <div className="grid gap-8 border-b border-sky-100 pb-8 lg:grid-cols-[7.5rem_1fr] lg:gap-10 lg:pb-10">
            <div className="hidden lg:block">
              <p className="font-heading text-[3.4rem] leading-none font-bold tracking-[-0.06em] text-sky-100">
                {String(counts.get("All") ?? 0).padStart(2, "0")}
              </p>
              <p className="mt-3 text-[0.68rem] font-semibold tracking-[0.16em] text-primary uppercase">
                Cases
              </p>
            </div>

            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
                  Transformation gallery
                </p>
                <span
                  className="hidden h-px w-10 bg-sky-200 sm:block"
                  aria-hidden
                />
                <p className="text-sm text-slate-500">
                  Showing{" "}
                  <span className="font-semibold text-navy">
                    {filtered.length}
                  </span>{" "}
                  of {counts.get("All") ?? 0}
                </p>
              </div>
              <h2
                id="smile-transformations-heading"
                className="font-heading mt-4 text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.05] font-bold tracking-[-0.04em] text-balance text-navy"
              >
                Compare every demonstration smile side by side.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
                Filter by treatment theme, drag the slider to reveal the after
                frame, or open a larger preview. All photographs are
                illustrative.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.06} className="mt-6 md:mt-8">
          <div
            className="-mx-1 overflow-x-auto px-1 pb-1"
            role="tablist"
            aria-label="Filter smile transformations by category"
          >
            <div className="flex min-w-max items-end gap-1 border-b border-sky-100 sm:min-w-0 sm:flex-wrap">
              {smileGalleryCategories.map((item) => {
                const isActive = item === category;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onCategoryChange(item)}
                    className={cn(
                      "relative px-3.5 py-3 text-sm font-medium transition-colors duration-300 sm:px-4",
                      isActive
                        ? "text-navy"
                        : "text-slate-500 hover:text-primary",
                    )}
                  >
                    <span className="inline-flex items-center gap-2">
                      {item}
                      <span
                        className={cn(
                          "font-heading text-[0.78rem] font-bold tracking-tight",
                          isActive ? "text-primary" : "text-sky-300",
                        )}
                      >
                        {String(counts.get(item) ?? 0).padStart(2, "0")}
                      </span>
                    </span>
                    {isActive ? (
                      <motion.span
                        layoutId={
                          reduceMotion
                            ? undefined
                            : "smile-gallery-filter-underline"
                        }
                        className="absolute inset-x-2 -bottom-px h-[2.5px] rounded-full bg-navy"
                        transition={softTween}
                        aria-hidden
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <div className="relative mt-10 space-y-10 md:mt-12 md:space-y-14">
        <AnimatePresence mode="popLayout">
          {filtered.map((item, index) => {
            const reverse = index % 2 === 1;
            return (
              <motion.article
                key={item.id}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: 12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "grid items-center gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10",
                  reverse && "lg:grid-cols-[1.1fr_0.9fr]",
                )}
              >
                <div className={cn(reverse && "lg:order-2")}>
                  <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-primary uppercase">
                    {item.patientLabel}
                  </p>
                  <h3 className="font-heading mt-3 text-[clamp(1.35rem,2.2vw,1.85rem)] font-bold tracking-tight text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold tracking-[0.08em] text-slate-500 uppercase">
                    {item.category}
                  </p>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-500">
                    {item.treatmentFocus}
                  </p>
                  <Button
                    variant="outline"
                    className="mt-6 rounded-full border-sky-200 bg-white px-5 text-navy hover:border-primary/35 hover:bg-sky-50 hover:text-primary"
                    onClick={() => onOpenPreview(item.id)}
                  >
                    <Expand className="size-4" aria-hidden />
                    Preview comparison
                  </Button>
                </div>

                <div className={cn(reverse && "lg:order-1")}>
                  <BeforeAfterSlider
                    beforeSrc={item.beforeSrc}
                    afterSrc={item.afterSrc}
                    beforeAlt={`Illustrative before image for ${item.title}`}
                    afterAlt={`Illustrative after image for ${item.title}`}
                    title={item.title}
                    description={item.description}
                    category={item.category}
                    showCaption={false}
                    faceFramed
                    enableHoverZoom
                    iconHandle
                    demonstrationLabel="Illustrative"
                    aspectClassName="aspect-[5/4] sm:aspect-[4/3]"
                    className="border-sky-200/70 shadow-[0_22px_48px_rgb(15_39_66/0.12)] transition-shadow duration-500 hover:shadow-[0_28px_56px_rgb(11_79_138/0.16)]"
                    priority={index < 2}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>

        {filtered.length === 0 ? (
          <p className="rounded-[1.5rem] border border-dashed border-sky-200 bg-surface-blue/60 px-6 py-12 text-center text-slate-600">
            No demonstration cases match this filter yet.
          </p>
        ) : null}
        </div>
      </Container>
    </section>
  );
}
