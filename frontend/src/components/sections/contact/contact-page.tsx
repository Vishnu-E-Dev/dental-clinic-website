"use client";

import { ContactCta } from "@/components/sections/contact/contact-cta";
import { ContactFaqs } from "@/components/sections/contact/contact-faqs";
import { ContactForm } from "@/components/sections/contact/contact-form";
import { ContactHero } from "@/components/sections/contact/contact-hero";
import { ContactHours } from "@/components/sections/contact/contact-hours";
import { ContactInfo } from "@/components/sections/contact/contact-info";
import { ContactLocation } from "@/components/sections/contact/contact-location";
import { ContactQuickConnect } from "@/components/sections/contact/contact-quick-connect";

export function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactInfo />
      <ContactForm />
      <ContactHours />
      <ContactLocation />
      <ContactQuickConnect />
      <ContactFaqs />
      <ContactCta />
    </>
  );
}
