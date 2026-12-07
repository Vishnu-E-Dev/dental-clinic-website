"use client";

import { Award, BadgeCheck, ShieldCheck, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AnimatedCounter } from "@/components/common/animated-counter";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { aboutAchievements } from "@/data/about";

const icons: LucideIcon[] = [Award, BadgeCheck, ShieldCheck, Sparkles];

function parseStat(value: string): { amount: number; suffix: string } {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return { amount: 0, suffix: value };
  return { amount: Number(match[1]), suffix: match[2] ?? "" };
}

export function AboutAchievements() {
  return (
    <SectionWrapper
      className="relative overflow-x-clip"
      aria-labelledby="about-achievements-heading"
    >
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-40 w-[70%] -translate-x-1/2 rounded-full bg-sky-100/60 blur-3xl"
        aria-hidden
      />

      <ScrollReveal className="relative mx-auto max-w-2xl text-center">
        <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
          {aboutAchievements.eyebrow}
        </p>
        <h2
          id="about-achievements-heading"
          className="font-heading mt-4 text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance text-navy"
        >
          {aboutAchievements.title}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
          {aboutAchievements.description}
        </p>
      </ScrollReveal>

      <StaggerContainer className="relative mt-12 grid grid-cols-2 gap-6 border-y border-sky-100 py-10 md:grid-cols-4 md:gap-8">
        {aboutAchievements.stats.map((stat) => {
          const { amount, suffix } = parseStat(stat.value);
          return (
            <StaggerItem key={stat.label} className="text-center">
              <p className="font-heading text-[clamp(2rem,4vw,2.75rem)] leading-none font-bold tracking-[-0.04em] text-navy">
                <AnimatedCounter value={amount} suffix={suffix} />
              </p>
              <p className="mt-3 text-sm font-medium text-slate-500">
                {stat.label}
              </p>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      <StaggerContainer className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {aboutAchievements.items.map((item, index) => {
          const Icon = icons[index % icons.length] ?? Award;
          return (
            <StaggerItem key={item.title}>
              <article className="group relative h-full pt-2">
                <div className="mb-5 inline-flex size-12 items-center justify-center rounded-2xl border border-sky-200/90 bg-[linear-gradient(145deg,#ffffff,#f0f8ff)] text-primary shadow-[0_10px_24px_rgb(11_79_138/0.08)] transition-transform duration-500 group-hover:-translate-y-1">
                  <Icon className="size-5" aria-hidden />
                </div>
                <h3 className="font-heading text-lg font-bold tracking-tight text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </article>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </SectionWrapper>
  );
}
