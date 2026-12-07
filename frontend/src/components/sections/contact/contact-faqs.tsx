"use client";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { FaqAccordion } from "@/components/common/faq-accordion";
import { SectionHeading } from "@/components/common/section-heading";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { contactFaqs } from "@/data/contact";

export function ContactFaqs() {
  return (
    <SectionWrapper
      tone="default"
      className="scroll-mt-28"
      aria-labelledby="contact-faqs-heading"
    >
      <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <ScrollReveal className="lg:sticky lg:top-28">
          <SectionHeading
            eyebrow="Contact FAQs"
            title="Quick answers before you reach out."
            titleId="contact-faqs-heading"
            description="Reusable guidance for getting in touch, booking, hours and urgent concerns — aligned with clinic configuration."
          />
        </ScrollReveal>
        <ScrollReveal>
          <FaqAccordion
            variant="premium"
            items={contactFaqs}
            defaultValue={[contactFaqs[0]?.id ?? ""]}
          />
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}
