"use client";

import Image from "next/image";
import {
  ClipboardList,
  HeartPulse,
  Leaf,
  ScanLine,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Container } from "@/components/layout/container";
import { homeWhyChoose } from "@/data/home";
import type { WhyChooseItem } from "@/types/home";
import { cn } from "@/lib/utils";

const accentImages = [
  {
    src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=500&q=80",
    className: "top-10 left-[3%] size-24 sm:size-28 lg:size-32",
    border: "border-sky-400 ring-primary/25",
  },
  {
    src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=500&q=80",
    className: "top-16 right-[4%] size-16 sm:size-20 lg:size-[5.5rem]",
    border: "border-white ring-sky-200/80",
  },
  {
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=500&q=80",
    className: "top-[38%] left-[1.5%] size-14 sm:size-16 lg:size-[4.5rem]",
    border: "border-sky-400 ring-primary/20",
  },
  {
    src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=500&q=80",
    className: "top-[42%] right-[2.5%] size-20 sm:size-24 lg:size-28",
    border: "border-white ring-sky-200/80",
  },
  {
    src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=500&q=80",
    className: "bottom-[14%] left-[6%] size-[4.5rem] sm:size-20 lg:size-24",
    border: "border-sky-400 ring-primary/25",
  },
  {
    src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=500&q=80",
    className: "right-[5%] bottom-[8%] size-14 sm:size-16 lg:size-20",
    border: "border-white ring-sky-200/80",
  },
] as const;

const icons: Record<WhyChooseItem["icon"], LucideIcon> = {
  users: Users,
  scan: ScanLine,
  clipboard: ClipboardList,
  heart: HeartPulse,
  shield: ShieldCheck,
  leaf: Leaf,
};

const cardThemes = [
  {
    panel: "bg-[#e8f3ff]",
    icon: "text-[#0b4f8a]",
    orb: "from-[#7dd3fc] via-[#0ea5e9] to-[#0284c7]",
    shadow: "shadow-[0_12px_28px_rgb(14_165_233/0.4)]",
  },
  {
    panel: "bg-[#eaf0ff]",
    icon: "text-[#176bce]",
    orb: "from-[#93c5fd] via-[#176bce] to-[#0b4f8a]",
    shadow: "shadow-[0_12px_28px_rgb(11_79_138/0.38)]",
  },
  {
    panel: "bg-[#e7f7fb]",
    icon: "text-[#0e7490]",
    orb: "from-[#a5f3fc] via-[#22d3ee] to-[#0369a1]",
    shadow: "shadow-[0_12px_28px_rgb(6_182_212/0.35)]",
  },
  {
    panel: "bg-[#edf6ff]",
    icon: "text-[#0b4f8a]",
    orb: "from-[#bae6fd] via-[#38bdf8] to-[#0b4f8a]",
    shadow: "shadow-[0_12px_28px_rgb(56_189_248/0.35)]",
  },
  {
    panel: "bg-[#e9eef6]",
    icon: "text-[#0f2742]",
    orb: "from-[#cbd5e1] via-[#334155] to-[#0b4f8a]",
    shadow: "shadow-[0_12px_28px_rgb(15_39_66/0.3)]",
  },
  {
    panel: "bg-[#eaf5ff]",
    icon: "text-[#176bce]",
    orb: "from-[#e0f2fe] via-[#38bdf8] to-[#0b4f8a]",
    shadow: "shadow-[0_12px_28px_rgb(14_165_233/0.32)]",
  },
] as const;

const networkOffsets = [
  "lg:translate-y-0",
  "lg:translate-y-12",
  "lg:translate-y-3",
  "lg:translate-y-8",
  "lg:translate-y-0",
  "lg:translate-y-10",
] as const;

const softTween = {
  type: "tween" as const,
  duration: 0.65,
  ease: [0.16, 1, 0.3, 1] as const,
};

const leaveTween = {
  type: "tween" as const,
  duration: 0.5,
  ease: [0.33, 1, 0.68, 1] as const,
};

const hoverSpring = {
  type: "spring" as const,
  stiffness: 180,
  damping: 28,
  mass: 0.85,
};

function NetworkPaths() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      viewBox="0 0 1100 760"
      fill="none"
      aria-hidden
      preserveAspectRatio="none"
    >
      <path
        d="M40 640 C190 520, 250 360, 380 320 C520 275, 560 430, 710 385 C860 340, 900 210, 1060 160"
        stroke="url(#whyNetRibbon)"
        strokeWidth="58"
        strokeLinecap="round"
        opacity="0.28"
      />
      <path
        d="M70 600 C220 490, 280 390, 400 350 C530 305, 580 410, 730 365 C870 325, 920 230, 1040 195"
        stroke="#0ea5e9"
        strokeWidth="2.4"
        strokeDasharray="9 11"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M170 150 C290 115, 360 175, 470 150"
        stroke="#94a3b8"
        strokeWidth="1.7"
        strokeDasharray="7 9"
        opacity="0.6"
      />
      <path
        d="M540 145 C660 115, 740 180, 860 150"
        stroke="#94a3b8"
        strokeWidth="1.7"
        strokeDasharray="7 9"
        opacity="0.55"
      />
      <path
        d="M200 300 C320 265, 420 330, 560 300"
        stroke="#64748b"
        strokeWidth="1.6"
        strokeDasharray="7 9"
        opacity="0.45"
      />
      <path
        d="M590 295 C720 255, 800 335, 930 295"
        stroke="#64748b"
        strokeWidth="1.6"
        strokeDasharray="7 9"
        opacity="0.45"
      />
      <path
        d="M210 480 C340 430, 470 520, 630 470"
        stroke="#94a3b8"
        strokeWidth="1.6"
        strokeDasharray="7 9"
        opacity="0.5"
      />
      <path
        d="M650 475 C770 430, 860 520, 980 470"
        stroke="#94a3b8"
        strokeWidth="1.6"
        strokeDasharray="7 9"
        opacity="0.5"
      />
      <path
        d="M470 180 C490 280, 485 380, 505 470"
        stroke="#cbd5e1"
        strokeWidth="1.5"
        strokeDasharray="6 10"
        opacity="0.7"
      />
      <defs>
        <linearGradient id="whyNetRibbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="50%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#0b4f8a" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function WhyChooseUsSection() {
  const reduceMotion = useReducedMotion();
  const hoverState = reduceMotion ? undefined : "hover";

  return (
    <SectionWrapper
      contained={false}
      className="relative overflow-hidden bg-[#f7f9fc]"
      aria-labelledby="home-why-heading"
    >
      {/* Soft lined surface — no photo background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgb(148 163 184 / 0.18) 1px, transparent 1px)",
          backgroundSize: "100% 28px",
        }}
        aria-hidden
      />

      {/* Small rounded clinic images — desktop/tablet accents only */}
      <div
        className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block"
        aria-hidden
      >
        {accentImages.map((image) => (
          <div
            key={image.src}
            className={cn(
              "absolute overflow-hidden rounded-full border-[3px] shadow-[0_10px_24px_rgb(11_79_138/0.14)] ring-2",
              image.border,
              image.className,
            )}
          >
            <div className="relative size-full">
              <Image
                src={image.src}
                alt=""
                fill
                sizes="128px"
                className="object-cover"
              />
            </div>
          </div>
        ))}
      </div>

      <Container className="relative z-10">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-[0.75rem] font-semibold tracking-[0.16em] text-primary/80 uppercase">
            Why choose us
          </p>
          <h2
            id="home-why-heading"
            className="font-heading mt-3 text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.12] font-bold tracking-[-0.035em] text-balance text-navy"
          >
            <span className="text-sky-500">Care</span> shaped around clarity,
            comfort and clinical discipline.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
            Our approach emphasizes thoughtful diagnostics, transparent planning
            and a quieter patient experience.
          </p>
        </ScrollReveal>

        <div className="relative mt-10 min-h-0 sm:mt-14 lg:mt-16 lg:min-h-[36rem]">
          <NetworkPaths />

          <StaggerContainer className="relative z-10 grid gap-7 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
            {homeWhyChoose.map((item, index) => {
              const Icon = icons[item.icon];
              const theme =
                cardThemes[index % cardThemes.length] ?? cardThemes[0];
              if (!theme) return null;

              return (
                <StaggerItem
                  key={item.id}
                  className={cn("flex justify-center", networkOffsets[index])}
                >
                  <motion.article
                    className="relative mx-auto w-full max-w-[20.5rem] pt-9"
                    initial="rest"
                    animate="rest"
                    whileHover={hoverState}
                    variants={{
                      rest: { y: 0, transition: leaveTween },
                      hover: { y: -8, transition: hoverSpring },
                    }}
                  >
                    <motion.div
                      className={cn(
                        "absolute top-0 left-1/2 z-20 size-[3.5rem] -translate-x-1/2 rounded-full bg-gradient-to-br",
                        theme.orb,
                        theme.shadow,
                      )}
                      variants={{
                        rest: { scale: 1, y: 0, transition: leaveTween },
                        hover: { scale: 1.08, y: -2, transition: softTween },
                      }}
                    >
                      <span className="absolute top-[17%] left-[20%] h-[30%] w-[40%] rounded-full bg-white/55 blur-[1px]" />
                      <span className="absolute right-[16%] bottom-[14%] h-[24%] w-[32%] rounded-full bg-black/15 blur-[2px]" />
                    </motion.div>

                    <motion.div
                      className="relative overflow-hidden rounded-[1.65rem] bg-white/95 p-2.5 shadow-[0_18px_42px_rgb(15_39_66/0.1)] ring-1 ring-white/90 backdrop-blur-sm"
                      variants={{
                        rest: {
                          boxShadow: "0 18px 42px rgba(15,39,66,0.1)",
                          transition: leaveTween,
                        },
                        hover: {
                          boxShadow: "0 28px 56px rgba(11,79,138,0.16)",
                          transition: softTween,
                        },
                      }}
                    >
                      <div
                        className={cn(
                          "relative rounded-[1.3rem] px-5 pt-10 pb-6",
                          theme.panel,
                        )}
                      >
                        <Icon
                          className={cn("mb-4 size-6", theme.icon)}
                          strokeWidth={1.75}
                          aria-hidden
                        />
                        <h3 className="font-heading text-[1.05rem] leading-snug font-bold tracking-tight text-navy">
                          {item.title}
                        </h3>
                        <p className="mt-2 pr-6 text-sm leading-relaxed text-slate-600">
                          {item.description}
                        </p>

                        <motion.span
                          className={cn(
                            "absolute right-0 bottom-0 flex size-12 items-end justify-end rounded-tl-[1.65rem] bg-white/95 pr-3.5 pb-3.5 shadow-[-4px_-4px_14px_rgb(15_39_66/0.05)]",
                            theme.icon,
                          )}
                          variants={{
                            rest: { scale: 1, transition: leaveTween },
                            hover: { scale: 1.05, transition: softTween },
                          }}
                        >
                          <Icon className="size-4" strokeWidth={2} aria-hidden />
                        </motion.span>
                      </div>
                    </motion.div>
                  </motion.article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        <p className="mt-12 text-center text-xs text-slate-500">
          Capability statements are provisional until confirmed by the clinic.
        </p>
      </Container>
    </SectionWrapper>
  );
}
