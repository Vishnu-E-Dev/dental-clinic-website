"use client";

import Link from "next/link";
import {
  CalendarDays,
  Mail,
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
import { contactQuickConnect } from "@/data/contact";

const iconMap: Record<(typeof contactQuickConnect)[number]["icon"], LucideIcon> =
  {
    phone: Phone,
    whatsapp: MessageCircle,
    email: Mail,
    calendar: CalendarDays,
  };

export function ContactQuickConnect() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionWrapper
      tone="muted"
      className="scroll-mt-28"
      aria-labelledby="quick-connect-heading"
    >
      <ScrollReveal>
        <SectionHeading
          eyebrow="Quick connect"
          title="Choose the conversation channel that feels easiest."
          titleId="quick-connect-heading"
          description="Every option below uses the clinic contact details configured for this website."
          align="center"
          className="max-w-2xl"
        />
      </ScrollReveal>

      <StaggerContainer className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {contactQuickConnect.map((item, index) => {
          const Icon = iconMap[item.icon];
          const isInternal = item.href.startsWith("/");
          const sharedClassName =
            "group relative flex h-full flex-col overflow-hidden rounded-[1.45rem] border border-sky-200/80 bg-white/95 p-6 shadow-[0_14px_36px_rgb(15_39_66/0.06)] transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_24px_50px_rgb(11_79_138/0.14)] focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:outline-none";

          const content = (
            <>
              <span
                className="pointer-events-none absolute -right-6 -bottom-8 size-28 rounded-full bg-sky-100/70 transition-transform duration-500 group-hover:scale-125"
                aria-hidden
              />
              <motion.span
                className="relative inline-flex size-12 items-center justify-center rounded-2xl bg-[linear-gradient(145deg,#0f2742_0%,#0b4f8a_100%)] text-white shadow-[0_12px_24px_rgb(15_39_66/0.22)]"
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, index % 2 === 0 ? -4 : 4, 0] }
                }
                transition={{
                  duration: 4 + index * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Icon className="size-5" aria-hidden />
              </motion.span>
              <span className="font-heading relative mt-5 text-xl font-bold tracking-tight text-navy">
                {item.title}
              </span>
              <span className="relative mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {item.description}
              </span>
              <span className="relative mt-5 text-sm font-semibold text-primary transition-colors group-hover:text-navy">
                {item.label}
              </span>
            </>
          );

          return (
            <StaggerItem key={item.id}>
              {isInternal ? (
                <Link href={item.href} className={sharedClassName}>
                  {content}
                </Link>
              ) : (
                <a
                  href={item.href}
                  className={sharedClassName}
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {content}
                </a>
              )}
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </SectionWrapper>
  );
}
