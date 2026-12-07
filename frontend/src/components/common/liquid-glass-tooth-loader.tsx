"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type LiquidGlassToothLoaderProps = {
  className?: string;
  label?: string;
};

/**
 * Current tooth artwork + fluid liquid-glass layers (rotating morph orbs).
 * Tooth silhouette is unchanged — only the surrounding glass effect is updated.
 */
export function LiquidGlassToothLoader({
  className,
  label = "Loading DentalCare Clinic",
}: LiquidGlassToothLoaderProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center",
        className,
      )}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="dc-fluid-glass relative grid size-[min(38vw,7.75rem)] place-items-center sm:size-[8.5rem]">
        <div
          className={cn(
            "dc-fluid-orb pointer-events-none absolute inset-0",
            reduceMotion && "dc-fluid-orb-static",
          )}
          aria-hidden
        />
        <div
          className={cn(
            "dc-fluid-orb dc-fluid-orb-second pointer-events-none absolute inset-[6px]",
            reduceMotion && "dc-fluid-orb-static",
          )}
          aria-hidden
        />

        <Image
          src="/images/tooth-loader-exact.png"
          alt=""
          width={128}
          height={160}
          priority
          unoptimized
          className="relative z-10 h-[82%] w-auto object-contain drop-shadow-[0_5px_8px_rgba(74,154,194,0.3)]"
          aria-hidden
        />
      </div>

      <p className="sr-only">{label}</p>
    </div>
  );
}
