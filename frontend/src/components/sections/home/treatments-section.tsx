"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Baby,
  Bone,
  Brush,
  Gem,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Button } from "@/components/ui/button";
import { homeFeaturedTreatments } from "@/data/home";
import { routes } from "@/config/routes";

const treatmentIcons: Record<string, LucideIcon> = {
  "general-dentistry": Stethoscope,
  "cosmetic-dentistry": Sparkles,
  "dental-implants": Bone,
  "orthodontics-clear-aligners": Smile,
  "root-canal-treatment": Syringe,
  "pediatric-dentistry": Baby,
  "teeth-whitening": Gem,
  "crowns-and-bridges": ShieldCheck,
  "oral-surgery": Brush,
  "preventive-dentistry": ShieldCheck,
};

const treatmentImages: Record<string, { src: string; alt: string }> = {
  "general-dentistry": {
    src: "/images/treatments/general-dentistry.webp",
    alt: "Dentist performing a routine dental check-up with a mirror and explorer on natural teeth",
  },
  "cosmetic-dentistry": {
    src: "/images/treatments/cosmetic-dentistry.webp",
    alt: "Cosmetic smile refinement with a shade guide held beside naturally harmonious front teeth",
  },
  "dental-implants": {
    src: "/images/treatments/dental-implants.webp",
    alt: "Cross-section view of a titanium dental implant with abutment and ceramic crown in the jaw",
  },
  "orthodontics-clear-aligners": {
    src: "/images/treatments/clear-aligners.webp",
    alt: "Clear aligner tray lifted slightly above the upper teeth so the transparent tray shape is visible",
  },
  "teeth-whitening": {
    src: "/images/treatments/teeth-whitening.webp",
    alt: "Dentist applying professional whitening gel to the front teeth during a clinical whitening visit",
  },
  "preventive-dentistry": {
    src: "/images/treatments/preventive-dentistry.webp",
    alt: "Dental hygienist performing a preventive cleaning with an ultrasonic scaler on natural teeth",
  },
};

const hoverSpring = {
  type: "spring" as const,
  stiffness: 170,
  damping: 28,
  mass: 0.85,
};

const softTween = {
  type: "tween" as const,
  duration: 0.7,
  ease: [0.16, 1, 0.3, 1] as const,
};

const leaveTween = {
  type: "tween" as const,
  duration: 0.55,
  ease: [0.33, 1, 0.68, 1] as const,
};

export function TreatmentsSection() {
  const reduceMotion = useReducedMotion();
  const hoverState = reduceMotion ? undefined : "hover";

  return (
    <SectionWrapper
      tone="muted"
      className="relative overflow-x-clip"
      aria-labelledby="home-treatments-heading"
    >
      <div
        className="pointer-events-none absolute -top-28 left-[-10%] size-[30rem] rounded-full bg-[radial-gradient(circle,rgb(14_165_233/0.14),transparent_68%)] blur-2xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[-12%] bottom-[-18%] size-[26rem] rounded-full bg-[radial-gradient(circle,rgb(11_79_138/0.1),transparent_70%)] blur-2xl"
        aria-hidden
      />

      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <ScrollReveal className="max-w-2xl">
          <p className="inline-flex items-center rounded-full border border-primary/15 bg-white/80 px-3.5 py-1 text-[0.7rem] font-semibold tracking-[0.16em] text-primary uppercase shadow-sm backdrop-blur-sm">
            Dental Treatment
          </p>
          <h2
            id="home-treatments-heading"
            className="font-heading mt-5 text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance text-navy"
          >
            Signature care pathways for every smile stage.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
            A curated selection from our full treatment catalogue. Clinical
            protocols will be confirmed with the clinic before launch.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="shrink-0">
          <Button
            size="lg"
            className="min-h-11 w-full rounded-full px-7 shadow-[0_12px_28px_rgb(11_79_138/0.22)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_18px_36px_rgb(11_79_138/0.28)] sm:w-auto"
            render={<Link href={routes.dentalServices} />}
          >
            View All Dental Treatments
            <ArrowRight />
          </Button>
        </ScrollReveal>
      </div>

      <StaggerContainer className="relative mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 xl:mt-16 xl:grid-cols-3 xl:gap-7">
        {homeFeaturedTreatments.map((treatment, index) => {
          const Icon = treatmentIcons[treatment.slug] ?? Stethoscope;
          const image = treatmentImages[treatment.slug] ?? {
            src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1400&q=85",
            alt: "Demonstration photo of a dental consultation",
          };

          return (
            <StaggerItem key={treatment.slug}>
              <motion.div
                className="relative h-full will-change-transform"
                initial="rest"
                animate="rest"
                whileHover={hoverState}
                variants={{
                  rest: { y: 0, transition: leaveTween },
                  hover: { y: -7, transition: hoverSpring },
                }}
              >
                <motion.div
                  className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-[radial-gradient(circle_at_50%_30%,rgb(14_165_233/0.22),transparent_70%)] blur-xl"
                  variants={{
                    rest: { opacity: 0, scale: 0.96, transition: leaveTween },
                    hover: { opacity: 1, scale: 1, transition: softTween },
                  }}
                  aria-hidden
                />

                <Link
                  href={treatment.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.35rem] bg-[#f4f8fc] outline-none ring-1 ring-primary/10 focus-visible:ring-2 focus-visible:ring-primary/40"
                >
                  <div
                    className="pointer-events-none absolute inset-0 rounded-[1.35rem] shadow-[0_18px_40px_rgb(15_39_66/0.08)]"
                    aria-hidden
                  />
                  <motion.div
                    className="pointer-events-none absolute inset-0 rounded-[1.35rem] shadow-[0_30px_60px_rgb(11_79_138/0.18)]"
                    variants={{
                      rest: { opacity: 0, transition: leaveTween },
                      hover: { opacity: 1, transition: softTween },
                    }}
                    aria-hidden
                  />

                  <div className="relative flex flex-1 flex-col">
                    <div className="relative aspect-[16/11] overflow-hidden sm:aspect-[16/10]">
                      <motion.div
                        className="absolute inset-0 will-change-transform"
                        variants={{
                          rest: { scale: 1, transition: leaveTween },
                          hover: { scale: 1.045, transition: softTween },
                        }}
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 580px"
                          className="object-cover object-center"
                        />
                      </motion.div>
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(15_39_66/0.08)_0%,rgb(15_39_66/0.2)_40%,rgb(15_39_66/0.55)_100%)]" />
                      <motion.div
                        className="absolute inset-0 bg-[linear-gradient(135deg,rgb(11_79_138/0.32),transparent_60%)]"
                        variants={{
                          rest: { opacity: 0, transition: leaveTween },
                          hover: { opacity: 1, transition: softTween },
                        }}
                        aria-hidden
                      />

                      <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-2">
                        <span className="rounded-full bg-white/18 px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-md ring-1 ring-white/30">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="rounded-full bg-navy/35 px-2.5 py-1 text-[0.65rem] font-medium tracking-wide text-white/90 backdrop-blur-md ring-1 ring-white/15">
                          Care pathway
                        </span>
                      </div>
                    </div>

                    <div className="relative z-10 -mt-10 mx-3 mb-3 flex flex-1 flex-col rounded-2xl border border-white/80 bg-white/95 p-4 shadow-[0_12px_32px_rgb(15_39_66/0.1)] backdrop-blur-md sm:-mt-12 sm:mx-4 sm:mb-4 sm:p-5">
                      <div className="flex items-start gap-3.5">
                        <motion.span
                          className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-surface-blue text-primary shadow-sm ring-1 ring-primary/10 will-change-transform"
                          variants={{
                            rest: {
                              backgroundColor: "#eff6ff",
                              color: "#0b4f8a",
                              scale: 1,
                              transition: leaveTween,
                            },
                            hover: {
                              backgroundColor: "#0b4f8a",
                              color: "#ffffff",
                              scale: 1.04,
                              transition: softTween,
                            },
                          }}
                        >
                          <Icon className="size-[1.15rem]" aria-hidden />
                        </motion.span>

                        <div className="min-w-0 flex-1">
                          <motion.div
                            className="mb-2 h-[2px] w-8 origin-left rounded-full bg-gradient-to-r from-primary to-sky-400"
                            variants={{
                              rest: { scaleX: 1, transition: leaveTween },
                              hover: { scaleX: 2.2, transition: softTween },
                            }}
                            aria-hidden
                          />
                          <h3 className="font-heading text-[1.05rem] leading-snug font-semibold tracking-tight text-navy sm:text-lg">
                            {treatment.name}
                          </h3>
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {treatment.shortDescription}
                      </p>

                      <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-surface-blue/70 px-3.5 py-2.5">
                        <motion.span
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary will-change-transform"
                          variants={{
                            rest: { x: 0, transition: leaveTween },
                            hover: { x: 4, transition: softTween },
                          }}
                        >
                          Learn more
                          <motion.span
                            variants={{
                              rest: { x: 0, transition: leaveTween },
                              hover: { x: 3, transition: softTween },
                            }}
                          >
                            <ArrowRight className="size-4" aria-hidden />
                          </motion.span>
                        </motion.span>

                        <motion.span
                          className="inline-flex size-8 items-center justify-center rounded-full bg-white text-primary shadow-sm will-change-transform"
                          variants={{
                            rest: {
                              scale: 1,
                              backgroundColor: "#ffffff",
                              color: "#0b4f8a",
                              transition: leaveTween,
                            },
                            hover: {
                              scale: 1.06,
                              backgroundColor: "#0b4f8a",
                              color: "#ffffff",
                              transition: softTween,
                            },
                          }}
                          aria-hidden
                        >
                          <ArrowRight className="size-3.5" />
                        </motion.span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </SectionWrapper>
  );
}
