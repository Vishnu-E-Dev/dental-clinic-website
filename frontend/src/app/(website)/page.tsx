import { Suspense } from "react";
import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/home/about-section";
import { AppointmentSection } from "@/components/sections/home/appointment-section";
import { BlogSection } from "@/components/sections/home/blog-section";
import { DoctorsSection } from "@/components/sections/home/doctors-section";
import { FaqSection } from "@/components/sections/home/faq-section";
import { HeroSection } from "@/components/sections/home/hero-section";
import { PatientJourneySection } from "@/components/sections/home/patient-journey-section";
import { SmileGallerySection } from "@/components/sections/home/smile-gallery-section";
import { TechnologySection } from "@/components/sections/home/technology-section";
import { TestimonialsSection } from "@/components/sections/home/testimonials-section";
import { TreatmentsSection } from "@/components/sections/home/treatments-section";
import { WhyChooseUsSection } from "@/components/sections/home/why-choose-us-section";
import { brandConfig } from "@/config/brand";
import { siteConfig } from "@/config/site";
import { fetchHomeBlogPreviews } from "@/lib/public-blogs/server";
import { fetchPublishedTestimonials } from "@/lib/public-testimonials/server";
import { getHomepageDoctors } from "@/services/cms/doctors";

export const metadata: Metadata = {
  title: "Home",
  description: siteConfig.description,
  openGraph: {
    title: `${brandConfig.shortName} | Premium Dental Care`,
    description: siteConfig.description,
  },
};

function CarouselFallback({ label }: { label: string }) {
  return (
    <div
      className="section-y border-y border-border/60 bg-surface-muted/40"
      aria-hidden
    >
      <div className="container-page">
        <div className="h-10 w-48 rounded bg-border/60" />
        <div className="mt-4 h-6 w-80 max-w-full rounded bg-border/40" />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="aspect-[4/5] rounded-xl bg-border/30" />
          <div className="hidden aspect-[4/5] rounded-xl bg-border/30 md:block" />
          <div className="hidden aspect-[4/5] rounded-xl bg-border/30 md:block" />
        </div>
        <span className="sr-only">Loading {label}</span>
      </div>
    </div>
  );
}

export default async function HomePage() {
  const [homeDoctors, homeTestimonials, homeBlogs] = await Promise.all([
    getHomepageDoctors(4),
    fetchPublishedTestimonials({ homepage: true, limit: 8 }),
    fetchHomeBlogPreviews(3),
  ]);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <TreatmentsSection />
      <WhyChooseUsSection />
      <TechnologySection />
      <DoctorsSection doctors={homeDoctors} />
      <SmileGallerySection />
      <Suspense fallback={<CarouselFallback label="testimonials" />}>
        <TestimonialsSection testimonials={homeTestimonials} />
      </Suspense>
      <PatientJourneySection />
      <BlogSection posts={homeBlogs} />
      <FaqSection />
      <AppointmentSection />
    </>
  );
}
