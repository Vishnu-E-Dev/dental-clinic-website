"use client";

import type { DoctorProfile } from "@/types/home";
import { AboutAchievements } from "@/components/sections/about/about-achievements";
import { AboutCta } from "@/components/sections/about/about-cta";
import { AboutExperts } from "@/components/sections/about/about-experts";
import { AboutFacilities } from "@/components/sections/about/about-facilities";
import { AboutHero } from "@/components/sections/about/about-hero";
import { AboutMissionValues } from "@/components/sections/about/about-mission-values";
import { AboutParallaxBand } from "@/components/sections/about/about-parallax-band";
import { AboutStory } from "@/components/sections/about/about-story";
import { AboutTechnology } from "@/components/sections/about/about-technology";

type AboutPageProps = {
  doctors?: DoctorProfile[];
};

export function AboutPage({ doctors }: AboutPageProps) {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <AboutMissionValues />
      <AboutFacilities />
      <AboutParallaxBand />
      <AboutTechnology />
      <AboutExperts doctors={doctors ?? []} />
      <AboutAchievements />
      <AboutCta />
    </>
  );
}
