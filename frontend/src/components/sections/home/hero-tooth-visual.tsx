"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

/** Stationary elliptical guides + traveling cyan-white energy beams */
function EnergyLightTrails({
  idPrefix,
  animate,
}: {
  idPrefix: string;
  animate: boolean;
}) {
  const glow = `${idPrefix}-glow`;
  const beam = `${idPrefix}-beam`;
  const trail = `${idPrefix}-trail`;

  return (
    <svg
      viewBox="0 0 200 200"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      aria-hidden
    >
      <defs>
        <linearGradient id={beam} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgb(14 165 233)" stopOpacity="0" />
          <stop offset="55%" stopColor="rgb(125 211 252)" stopOpacity="0.55" />
          <stop offset="78%" stopColor="rgb(186 230 253)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="rgb(255 255 255)" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={trail} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgb(56 189 248)" stopOpacity="0" />
          <stop offset="70%" stopColor="rgb(125 211 252)" stopOpacity="0.25" />
          <stop offset="100%" stopColor="rgb(186 230 253)" stopOpacity="0.45" />
        </linearGradient>
        <filter id={glow} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g transform="translate(100 102) rotate(-12) translate(-100 -100)">
        <ellipse
          className={animate ? "animate-dc-energy-trail" : undefined}
          cx="100"
          cy="100"
          rx="72"
          ry="26"
          fill="none"
          stroke={`url(#${trail})`}
          strokeWidth="1.15"
          strokeLinecap="round"
          filter={`url(#${glow})`}
          pathLength={100}
          strokeDasharray="22 78"
          opacity="0.7"
        />
        <ellipse
          className={animate ? "animate-dc-energy-beam" : undefined}
          cx="100"
          cy="100"
          rx="72"
          ry="26"
          fill="none"
          stroke={`url(#${beam})`}
          strokeWidth="2.1"
          strokeLinecap="round"
          filter={`url(#${glow})`}
          pathLength={100}
          strokeDasharray="8 92"
          opacity="0.95"
        />
      </g>

      <g transform="translate(100 100) rotate(16) translate(-100 -100)">
        <ellipse
          className={animate ? "animate-dc-energy-trail-alt" : undefined}
          cx="100"
          cy="100"
          rx="58"
          ry="20"
          fill="none"
          stroke={`url(#${trail})`}
          strokeWidth="1"
          strokeLinecap="round"
          filter={`url(#${glow})`}
          pathLength={100}
          strokeDasharray="18 82"
          opacity="0.55"
        />
        <ellipse
          className={animate ? "animate-dc-energy-beam-alt" : undefined}
          cx="100"
          cy="100"
          rx="58"
          ry="20"
          fill="none"
          stroke={`url(#${beam})`}
          strokeWidth="1.7"
          strokeLinecap="round"
          filter={`url(#${glow})`}
          pathLength={100}
          strokeDasharray="6 94"
          opacity="0.85"
        />
      </g>
    </svg>
  );
}

const toothMaskStyle: CSSProperties = {
  WebkitMaskImage: "url(/images/hero-tooth-mask.png)",
  maskImage: "url(/images/hero-tooth-mask.png)",
  WebkitMaskSize: "cover",
  maskSize: "cover",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskPosition: "center",
};

/**
 * Tooth stays still — only shadow + enamel reflections animate.
 * Rings / energy trails / dotted circle unchanged.
 */
export function HeroToothVisual() {
  const reduceMotion = useReducedMotion();
  const energy = !reduceMotion;

  return (
    <motion.div
      className="relative mx-auto aspect-square w-full max-w-[17.5rem] overflow-hidden rounded-full bg-[radial-gradient(circle_at_center,rgb(186_230_253)_0%,rgb(224_242_254)_55%,rgb(232_241_250)_100%)] sm:max-w-[22rem] md:max-w-[540px] lg:max-w-[600px]"
      initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
    >
      <Image
        src="/images/hero-tooth-base-no-dots.png?v=9"
        alt="Premium realistic 3D molar with orbital rings"
        fill
        priority
        sizes="(max-width: 640px) 280px, (max-width: 1024px) 420px, 600px"
        className="object-cover object-center"
        unoptimized
      />

      {/* Soft blue-cyan shadow around tooth — above base so it reads clearly */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 z-[1] h-[58%] w-[46%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgb(14_165_233/0.45)_0%,rgb(56_189_248/0.22)_40%,transparent_72%)] blur-2xl motion-reduce:animate-none"
        style={{
          animation: reduceMotion
            ? undefined
            : "dc-tooth-shadow-drift 7s ease-in-out infinite",
          transform: "translate(-50%, -48%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-[63%] left-1/2 z-[1] h-[22%] w-[36%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgb(2_132_199/0.32)_0%,transparent_70%)] blur-xl motion-reduce:animate-none"
        style={{
          animation: reduceMotion
            ? undefined
            : "dc-tooth-shadow-floor 7s ease-in-out infinite",
          transform: "translateX(-50%)",
        }}
        aria-hidden
      />

      {/* Energy trails — back half */}
      <div
        className="pointer-events-none absolute inset-0 z-[2] mix-blend-screen"
        style={{ clipPath: "inset(0 0 49% 0)" }}
        aria-hidden
      >
        <EnergyLightTrails idPrefix="dc-energy-back" animate={energy} />
      </div>

      {/* Energy trails — front half */}
      <div
        className="pointer-events-none absolute inset-0 z-[3] mix-blend-screen"
        style={{ clipPath: "inset(49% 0 0 0)" }}
        aria-hidden
      >
        <EnergyLightTrails idPrefix="dc-energy-front" animate={energy} />
      </div>

      {/* Glossy enamel reflections — masked to full tooth, no mix-blend so it shows */}
      <div
        className="pointer-events-none absolute inset-0 z-[4] overflow-hidden"
        style={toothMaskStyle}
        aria-hidden
      >
        <div
          className="absolute inset-0"
          style={{
            background: [
              "radial-gradient(ellipse 58% 40% at 34% 26%, rgb(255 255 255 / 0.55) 0%, transparent 58%)",
              "radial-gradient(ellipse 48% 44% at 60% 48%, rgb(186 230 253 / 0.28) 0%, transparent 62%)",
              "radial-gradient(ellipse 44% 38% at 42% 72%, rgb(125 211 252 / 0.22) 0%, transparent 64%)",
            ].join(", "),
            animation: reduceMotion
              ? undefined
              : "dc-tooth-specular 6.5s ease-in-out infinite",
          }}
        />
        <div
          className="absolute top-0 bottom-0 left-0 w-[46%]"
          style={{
            background:
              "linear-gradient(110deg, transparent 0%, rgb(255 255 255 / 0.12) 22%, rgb(255 255 255 / 0.7) 42%, rgb(224 242 254 / 0.45) 50%, rgb(125 211 252 / 0.2) 60%, transparent 78%)",
            animation: reduceMotion
              ? undefined
              : "dc-tooth-reflect 6.5s ease-in-out infinite",
          }}
        />
      </div>

      {/* Existing dotted circle spin */}
      <div
        className={
          reduceMotion
            ? "pointer-events-none absolute inset-0 z-[5]"
            : "animate-dc-spin-slow pointer-events-none absolute inset-0 z-[5]"
        }
        aria-hidden
      >
        <Image
          src="/images/hero-tooth-dotted-ring.png?v=8"
          alt=""
          fill
          sizes="(max-width: 640px) 280px, (max-width: 1024px) 420px, 600px"
          className="object-cover object-center"
          unoptimized
        />
      </div>
    </motion.div>
  );
}
