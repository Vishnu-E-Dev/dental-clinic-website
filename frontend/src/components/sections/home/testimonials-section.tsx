"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { Swiper as SwiperType } from "swiper";
import { A11y, Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { routes } from "@/config/routes";
import { useIsClient } from "@/hooks/use-is-client";
import type { TestimonialProfile } from "@/types/home";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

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

type TestimonialsSectionProps = {
  testimonials?: TestimonialProfile[];
};

export function TestimonialsSection({
  testimonials = [],
}: TestimonialsSectionProps) {
  const mounted = useIsClient();
  const reduceMotion = useReducedMotion();
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);
  const [navReady, setNavReady] = useState(false);

  useEffect(() => {
    setNavReady(true);
  }, []);

  useEffect(() => {
    if (!navReady || !swiperRef.current) return;
    const swiper = swiperRef.current;
    if (
      swiper.params.navigation &&
      typeof swiper.params.navigation !== "boolean"
    ) {
      swiper.params.navigation.prevEl = prevRef.current;
      swiper.params.navigation.nextEl = nextRef.current;
      swiper.navigation.destroy();
      swiper.navigation.init();
      swiper.navigation.update();
    }
  }, [navReady]);

  if (!testimonials.length) return null;

  return (
    <SectionWrapper
      className="relative overflow-x-clip"
      aria-labelledby="home-testimonials-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgb(14_165_233/0.08),transparent_45%),radial-gradient(ellipse_at_bottom_right,rgb(11_79_138/0.06),transparent_50%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-10 right-[-4%] size-[18rem] rounded-full bg-sky-200/30 blur-3xl"
        aria-hidden
      />

      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <ScrollReveal className="max-w-2xl">
          <p className="text-[0.75rem] font-semibold tracking-[0.16em] text-primary/80 uppercase">
            Patient Corner
          </p>
          <h2
            id="home-testimonials-heading"
            className="font-heading mt-3 text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance text-navy"
          >
            Thoughtful feedback from calm clinical visits.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
            Real patient stories shared with consent from calm clinical visits.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              ref={prevRef}
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full border border-sky-200/90 bg-white text-navy shadow-[0_8px_20px_rgb(15_39_66/0.06)] transition-[border-color,color,box-shadow,transform] hover:-translate-y-0.5 hover:border-primary hover:text-primary hover:shadow-[0_12px_28px_rgb(11_79_138/0.14)]"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              ref={nextRef}
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full border border-sky-200/90 bg-white text-navy shadow-[0_8px_20px_rgb(15_39_66/0.06)] transition-[border-color,color,box-shadow,transform] hover:-translate-y-0.5 hover:border-primary hover:text-primary hover:shadow-[0_12px_28px_rgb(11_79_138/0.14)]"
              aria-label="Next testimonial"
            >
              <ChevronRight className="size-5" />
            </button>
            <Button
              variant="outline"
              className="min-h-11 w-full rounded-full border-primary/20 bg-white px-5 min-[400px]:ml-1 min-[400px]:w-auto"
              render={<Link href={`${routes.patientCorner}#stories-feedback`} />}
            >
              View Patient Corner
              <ArrowRight />
            </Button>
          </div>
        </ScrollReveal>
      </div>

      <div className="testimonials-carousel relative mt-8 sm:mt-10">
        {mounted ? (
          <Swiper
            modules={[Navigation, Pagination, A11y, Autoplay]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            spaceBetween={14}
            slidesPerView={1.05}
            grabCursor
            loop
            watchOverflow
            speed={650}
            autoplay={
              reduceMotion
                ? false
                : {
                    delay: 4500,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
            }
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            pagination={{
              clickable: true,
              el: ".testimonials-pagination",
            }}
            breakpoints={{
              640: { slidesPerView: 1.35, spaceBetween: 18 },
              768: { slidesPerView: 2, spaceBetween: 20 },
              1280: { slidesPerView: 3, spaceBetween: 22 },
            }}
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.id} className="!h-auto">
                <TestimonialCard item={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {testimonials.slice(0, 3).map((item) => (
              <TestimonialCard key={item.id} item={item} />
            ))}
          </div>
        )}
        <div className="testimonials-pagination mt-9 flex justify-center gap-2" />
      </div>
    </SectionWrapper>
  );
}

function TestimonialCard({
  item,
}: {
  item: (typeof testimonials)[number];
}) {
  const reduceMotion = useReducedMotion();
  const hoverState = reduceMotion ? undefined : "hover";

  return (
    <motion.blockquote
      className="group relative flex h-full flex-col overflow-hidden rounded-[1rem] border border-sky-200/80 bg-[linear-gradient(165deg,#e8f4ff_0%,#f5faff_45%,#ffffff_100%)] p-6 shadow-[0_14px_36px_rgb(15_39_66/0.07)] md:p-7"
      initial="rest"
      animate="rest"
      whileHover={hoverState}
      variants={{
        rest: { y: 0, transition: leaveTween },
        hover: { y: -6, transition: hoverSpring },
      }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[1rem]"
        variants={{
          rest: {
            boxShadow: "0 14px 36px rgba(15,39,66,0.07)",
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
        className="pointer-events-none absolute inset-0 rounded-[1rem] ring-1 ring-sky-300/45"
        variants={{
          rest: { opacity: 0, transition: leaveTween },
          hover: { opacity: 1, transition: softTween },
        }}
        aria-hidden
      />

      <div className="relative z-10 flex items-start justify-between gap-3">
        <motion.span
          className="inline-flex text-sky-400/70"
          variants={{
            rest: { scale: 1, rotate: 0, transition: leaveTween },
            hover: { scale: 1.08, rotate: -4, transition: softTween },
          }}
        >
          <Quote className="size-9" aria-hidden />
        </motion.span>
        {item.isDemonstration ? (
          <Badge
            className="rounded-md border border-sky-200/80 bg-white/90 text-[0.62rem] text-primary backdrop-blur-sm"
            variant="secondary"
          >
            Demonstration
          </Badge>
        ) : null}
      </div>

      <p className="relative z-10 mt-5 flex-1 text-[1.02rem] leading-relaxed font-medium text-navy md:text-[1.06rem]">
        “{item.quote}”
      </p>

      <div className="relative z-10 mt-7 flex items-center gap-3.5 border-t border-sky-200/70 pt-5">
        {item.imageSrc ? (
          <div className="relative size-12 overflow-hidden rounded-full ring-2 ring-sky-200 ring-offset-2 ring-offset-transparent">
            <Image
              src={item.imageSrc}
              alt=""
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="flex size-12 items-center justify-center rounded-full bg-white font-heading text-sm font-semibold text-primary ring-2 ring-sky-200">
            {item.name.slice(0, 1)}
          </div>
        )}
        <div className="min-w-0">
          <cite className="font-heading block text-sm font-semibold not-italic tracking-tight text-navy">
            {item.name}
          </cite>
          <p className="mt-0.5 text-[0.72rem] text-slate-600">
            {item.treatment}
          </p>
          <div className="mt-1.5 inline-flex items-center gap-1.5">
            <div className="flex items-center gap-0.5" aria-hidden>
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className={
                    index < Math.round(item.rating)
                      ? "size-3.5 fill-amber-400 text-amber-400"
                      : "size-3.5 text-slate-300"
                  }
                />
              ))}
            </div>
            <span className="text-[0.7rem] text-slate-600">
              {item.rating.toFixed(1)} / 5
            </span>
          </div>
        </div>
      </div>
    </motion.blockquote>
  );
}
