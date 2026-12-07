import Link from "next/link";
import { ArrowRight, MessageCircleQuestion, Phone } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { FaqAccordion } from "@/components/common/faq-accordion";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Button } from "@/components/ui/button";
import { homeFaqs } from "@/data/home";
import { brandConfig } from "@/config/brand";
import { routes } from "@/config/routes";

export function FaqSection() {
  return (
    <SectionWrapper
      tone="default"
      className="relative overflow-x-clip"
      aria-labelledby="home-faq-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgb(14_165_233/0.1),transparent_42%),radial-gradient(ellipse_at_bottom_right,rgb(11_79_138/0.07),transparent_52%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-8 left-[-6%] size-[18rem] rounded-full bg-sky-200/35 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[-5%] bottom-0 size-[20rem] rounded-full bg-primary/10 blur-3xl"
        aria-hidden
      />

      <div className="relative grid items-start gap-10 lg:grid-cols-[0.9fr_1.2fr] lg:gap-16">
        <ScrollReveal className="lg:sticky lg:top-28">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-3.5 py-1 text-[0.7rem] font-semibold tracking-[0.16em] text-primary uppercase shadow-sm backdrop-blur-sm">
            <MessageCircleQuestion className="size-3.5" aria-hidden />
            FAQs
          </p>
          <h2
            id="home-faq-heading"
            className="font-heading mt-4 text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance text-navy"
          >
            Answers to common questions before your visit.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600 md:text-lg">
            Policies and emergency guidance remain provisional until the clinic
            confirms final details.
          </p>

          <div className="mt-8 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap min-[400px]:items-center">
            <Button
              className="min-h-11 w-full rounded-full px-6 shadow-[0_12px_28px_rgb(11_79_138/0.22)] transition-[transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_rgb(11_79_138/0.28)] min-[400px]:w-auto"
              render={<Link href={`${routes.patientCorner}#faqs`} />}
            >
              View All FAQs
              <ArrowRight />
            </Button>
            <Button
              variant="outline"
              className="min-h-11 w-full rounded-full border-sky-200/90 bg-white/85 px-5 text-navy shadow-sm backdrop-blur-sm hover:border-primary/30 hover:bg-white hover:text-primary min-[400px]:w-auto"
              render={<Link href={routes.contactUs} />}
            >
              Ask the clinic
            </Button>
          </div>

          <div className="mt-8 overflow-hidden rounded-[1.25rem] border border-sky-200/80 bg-[linear-gradient(155deg,#e8f4ff_0%,#f7fbff_48%,#ffffff_100%)] p-5 shadow-[0_14px_36px_rgb(15_39_66/0.06)] sm:p-6">
            <div className="flex items-start gap-4">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-navy text-white shadow-[0_10px_22px_rgb(15_39_66/0.2)]">
                <Phone className="size-4" aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="font-heading text-sm font-bold tracking-tight text-navy">
                  Prefer to speak with the team?
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Call during clinic hours for booking help or urgent guidance.
                </p>
                <a
                  href={brandConfig.contact.phoneHref}
                  className="mt-3 inline-flex text-sm font-semibold text-primary transition-colors hover:text-navy"
                >
                  {brandConfig.contact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <FaqAccordion
            variant="premium"
            items={homeFaqs}
            defaultValue={[homeFaqs[0]?.id ?? ""]}
          />
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}
