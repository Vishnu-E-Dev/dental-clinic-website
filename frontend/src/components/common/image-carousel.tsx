"use client";

import { useId } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination as SwiperPagination, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { cn } from "@/lib/utils";

type CarouselSlide = {
  id: string;
  title: string;
  description?: string;
};

type ImageCarouselProps = {
  slides: CarouselSlide[];
  className?: string;
};

export function ImageCarousel({ slides, className }: ImageCarouselProps) {
  const id = useId();

  return (
    <div className={cn("rounded-lg border border-border bg-card p-4", className)}>
      <Swiper
        modules={[Navigation, SwiperPagination, A11y]}
        spaceBetween={16}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        a11y={{
          enabled: true,
          prevSlideMessage: "Previous slide",
          nextSlideMessage: "Next slide",
        }}
        className="pb-10"
      >
        {slides.map((slide) => (
          <SwiperSlide key={`${id}-${slide.id}`}>
            <div className="space-y-3">
              <div className="flex aspect-[16/9] items-center justify-center rounded-md bg-surface-muted">
                <p className="text-small text-muted-foreground">
                  Image placeholder
                </p>
              </div>
              <div>
                <p className="text-h6">{slide.title}</p>
                {slide.description ? (
                  <p className="text-small mt-1 text-muted-foreground">
                    {slide.description}
                  </p>
                ) : null}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
