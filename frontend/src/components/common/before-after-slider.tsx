"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

type BeforeAfterSliderProps = {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  title: string;
  description: string;
  category: string;
  className?: string;
  compact?: boolean;
  /** Optional aspect override. Defaults preserve homepage behaviour. */
  aspectClassName?: string;
  showCaption?: boolean;
  priority?: boolean;
  sizes?: string;
  /** Optional demonstration chip inside the media frame. */
  demonstrationLabel?: string;
  /** Prefer face framing for portrait smile photography. */
  faceFramed?: boolean;
  /** Subtle hover zoom on the after image. */
  enableHoverZoom?: boolean;
  /** Use icon grip handle instead of the default Drag label. */
  iconHandle?: boolean;
};

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  title,
  description,
  category,
  className,
  compact = false,
  aspectClassName,
  showCaption = true,
  priority,
  sizes,
  demonstrationLabel,
  faceFramed = false,
  enableHoverZoom = false,
  iconHandle = false,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const trackRef = useRef<HTMLDivElement>(null);
  const labelId = useId();
  const resolvedPriority = priority ?? !compact;
  const resolvedSizes =
    sizes ?? "(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 60vw";
  const objectPosition = faceFramed ? "object-[center_20%]" : "object-center";

  const updateFromClientX = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, next)));
  };

  return (
    <figure
      className={cn(
        "overflow-hidden rounded-[1.35rem] border border-sky-100/80 bg-white shadow-[0_18px_48px_rgb(15_39_66/0.08)]",
        className,
      )}
    >
      <div
        ref={trackRef}
        className={cn(
          "relative touch-none select-none overflow-hidden bg-slate-100",
          aspectClassName ?? (compact ? "aspect-[5/4]" : "aspect-[16/10]"),
        )}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          updateFromClientX(event.clientX);
        }}
        onPointerMove={(event) => {
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
          updateFromClientX(event.clientX);
        }}
      >
        <Image
          src={afterSrc}
          alt={afterAlt}
          fill
          sizes={resolvedSizes}
          className={cn(
            "object-cover",
            objectPosition,
            enableHoverZoom &&
              "transition-transform duration-700 ease-out hover:scale-[1.02]",
          )}
          priority={resolvedPriority}
        />

        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeSrc}
            alt={beforeAlt}
            fill
            sizes={resolvedSizes}
            className={cn("object-cover", objectPosition)}
          />
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-white/95 shadow-[0_0_0_1px_rgb(255_255_255/0.35)]"
          style={{ left: `${position}%` }}
          aria-hidden
        >
          <div className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[var(--dc-secondary)] text-[0.625rem] font-bold tracking-[0.14em] text-white uppercase shadow-[0_10px_24px_rgb(11_79_138/0.35)]">
            {iconHandle ? (
              <>
                <GripVertical className="size-4" aria-hidden />
                <span className="sr-only">Drag</span>
              </>
            ) : (
              "Drag"
            )}
          </div>
        </div>

        <span className="absolute top-3 left-3 z-10 rounded-full border border-white/70 bg-white/90 px-3 py-1 text-[0.7rem] font-semibold tracking-wide text-slate-700 shadow-sm backdrop-blur-sm">
          Before
        </span>
        <span className="absolute top-3 right-3 z-10 rounded-full bg-navy px-3 py-1 text-[0.7rem] font-semibold tracking-wide text-white shadow-sm">
          After
        </span>
        {demonstrationLabel ? (
          <span className="absolute top-12 left-3 z-10 rounded-full border border-white/55 bg-navy/55 px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.08em] text-white uppercase backdrop-blur-md">
            {demonstrationLabel}
          </span>
        ) : null}

        <label className="sr-only" htmlFor={labelId}>
          Compare before and after images for {title}
        </label>
        <input
          id={labelId}
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="ba-range absolute inset-x-4 bottom-4 z-20"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
        />
      </div>

      {showCaption ? (
        <figcaption className={cn("space-y-2", compact ? "p-4" : "p-5 md:p-6")}>
          <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-secondary-foreground uppercase">
            {category}
          </p>
          <p className="font-heading text-lg font-bold tracking-tight text-navy md:text-xl">
            {title}
          </p>
          <p className="text-sm leading-relaxed text-slate-600">{description}</p>
        </figcaption>
      ) : null}
    </figure>
  );
}
