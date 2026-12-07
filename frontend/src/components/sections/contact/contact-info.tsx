"use client";

import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionHeading } from "@/components/common/section-heading";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { contactInfoContent } from "@/data/contact";
import { cn } from "@/lib/utils";

const iconMap: Record<
  (typeof contactInfoContent.channels)[number]["icon"],
  LucideIcon
> = {
  phone: Phone,
  whatsapp: MessageCircle,
  email: Mail,
  clock: Clock3,
};

export function ContactInfo() {
  const reduceMotion = useReducedMotion();
  const { visit, channels } = contactInfoContent;

  return (
    <SectionWrapper
      tone="muted"
      className="relative scroll-mt-28 overflow-x-clip"
      aria-labelledby="contact-info-heading"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_20%_0%,rgb(14_165_233/0.12),transparent_55%),radial-gradient(ellipse_at_90%_10%,rgb(15_39_66/0.06),transparent_45%)]"
        aria-hidden
      />

      <div className="relative grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <ScrollReveal className="lg:sticky lg:top-28">
          <SectionHeading
            eyebrow={contactInfoContent.eyebrow}
            title={contactInfoContent.title}
            titleId="contact-info-heading"
            description={contactInfoContent.description}
          />

          <motion.a
            href={visit.directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative mt-8 block overflow-hidden rounded-[1.5rem] border border-sky-200/70 bg-[linear-gradient(155deg,#0f2742_0%,#163a5c_48%,#0b4f8a_100%)] p-7 text-white shadow-[0_24px_56px_rgb(15_39_66/0.28)] focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none sm:p-8"
            whileHover={reduceMotion ? undefined : { y: -4 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <span
              className="pointer-events-none absolute -top-16 -right-10 size-48 rounded-full bg-sky-400/20 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              aria-hidden
            />
            <span
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent_40%,rgb(255_255_255/0.08)_50%,transparent_60%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              aria-hidden
            />

            <span className="relative inline-flex size-12 items-center justify-center rounded-2xl bg-white/12 ring-1 ring-white/20 backdrop-blur-sm">
              <MapPin className="size-5" aria-hidden />
            </span>

            <p className="relative mt-6 text-[0.7rem] font-semibold tracking-[0.16em] text-sky-200 uppercase">
              {visit.label}
            </p>
            <p className="font-heading relative mt-3 text-[1.55rem] leading-snug font-bold tracking-[-0.02em] sm:text-[1.7rem]">
              {visit.addressLine1}
            </p>
            <p className="relative mt-1 text-base text-sky-100/90">
              {visit.addressLine2}
            </p>
            <p className="relative mt-4 max-w-sm text-sm leading-relaxed text-sky-100/75">
              {visit.note}
            </p>

            <span className="relative mt-7 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-navy transition-transform duration-300 group-hover:translate-x-0.5">
              {visit.directionsLabel}
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </motion.a>
        </ScrollReveal>

        <StaggerContainer className="relative grid gap-3">
          {channels.map((channel, index) => {
            const Icon = iconMap[channel.icon];

            return (
              <StaggerItem key={channel.id}>
                <a
                  href={channel.href}
                  {...(channel.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={cn(
                    "group relative flex items-start gap-4 overflow-hidden rounded-[1.25rem] border border-sky-200/80 bg-white/95 p-4 shadow-[0_12px_28px_rgb(15_39_66/0.05)] transition-[transform,box-shadow,border-color] duration-400 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-[0_20px_40px_rgb(11_79_138/0.12)] focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:outline-none sm:items-center sm:gap-5 sm:p-5",
                    index === 0 && "sm:pl-5",
                  )}
                >
                  <span
                    className="pointer-events-none absolute inset-y-0 left-0 w-1 origin-bottom scale-y-0 bg-primary transition-transform duration-400 group-hover:scale-y-100"
                    aria-hidden
                  />
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-navy text-white shadow-[0_10px_20px_rgb(15_39_66/0.18)] transition-transform duration-400 group-hover:scale-105 sm:size-12">
                    <Icon className="size-5" aria-hidden />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="text-[0.68rem] font-semibold tracking-[0.14em] text-primary uppercase">
                      {channel.label}
                    </span>
                    <span className="font-heading mt-1 block text-lg font-bold tracking-tight text-navy sm:text-[1.2rem]">
                      {channel.value}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate-600">
                      {channel.detail}
                    </span>
                  </span>

                  <span className="mt-1 hidden shrink-0 items-center gap-1 text-sm font-semibold text-primary transition-colors group-hover:text-navy sm:mt-0 sm:inline-flex">
                    {channel.action}
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </SectionWrapper>
  );
}
