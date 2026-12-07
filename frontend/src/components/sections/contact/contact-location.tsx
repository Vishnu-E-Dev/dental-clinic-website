"use client";

import { useState } from "react";
import { ExternalLink, MapPin, ParkingSquare } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Button } from "@/components/ui/button";
import { contactLocationContent } from "@/data/contact";

export function ContactLocation() {
  const [mapReady, setMapReady] = useState(false);

  return (
    <SectionWrapper
      id="clinic-location"
      tone="default"
      className="scroll-mt-28"
      aria-labelledby="clinic-location-heading"
    >
      <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <ScrollReveal>
          <SectionHeading
            eyebrow={contactLocationContent.eyebrow}
            title={contactLocationContent.title}
            titleId="clinic-location-heading"
            description={contactLocationContent.description}
          />

          <div className="mt-8 space-y-5">
            <div className="rounded-[1.35rem] border border-sky-200/80 bg-[linear-gradient(165deg,#ffffff_0%,#f7fbff_100%)] p-5 shadow-[0_14px_36px_rgb(15_39_66/0.06)]">
              <div className="flex items-start gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-navy text-white">
                  <MapPin className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="font-heading text-lg font-bold text-navy">
                    {contactLocationContent.addressLine1}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    {contactLocationContent.addressLine2}
                  </p>
                </div>
              </div>
              <Button
                className="mt-5 rounded-full"
                render={
                  <a
                    href={contactLocationContent.directionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                {contactLocationContent.directionsLabel}
                <ExternalLink className="size-4" />
              </Button>
            </div>

            <div className="rounded-[1.35rem] border border-sky-200/80 bg-white/90 p-5">
              <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-primary uppercase">
                Nearby landmarks
              </p>
              <ul className="mt-3 space-y-2">
                {contactLocationContent.landmarks.map((landmark) => (
                  <li
                    key={landmark}
                    className="relative pl-4 text-sm text-slate-600 before:absolute before:top-2 before:left-0 before:size-1.5 before:rounded-full before:bg-primary"
                  >
                    {landmark}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-start gap-3 border-t border-sky-100 pt-4">
                <ParkingSquare className="mt-0.5 size-5 text-primary" aria-hidden />
                <p className="text-sm leading-relaxed text-slate-600">
                  {contactLocationContent.parking}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="overflow-hidden rounded-[1.7rem] border border-sky-200/80 bg-surface-muted shadow-[0_20px_48px_rgb(15_39_66/0.08)]">
            <div className="relative aspect-[5/4] w-full sm:aspect-[16/11]">
              {!mapReady ? (
                <button
                  type="button"
                  onClick={() => setMapReady(true)}
                  className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[linear-gradient(165deg,#eef6ff_0%,#f8fbff_100%)] px-6 text-center transition-colors hover:bg-sky-50"
                >
                  <MapPin className="size-8 text-primary/50" aria-hidden />
                  <span className="font-heading text-lg font-bold text-navy">
                    Load interactive map
                  </span>
                  <span className="max-w-sm text-sm text-slate-600">
                    The map embeds the clinic address configured for this website.
                    Tap to load Google Maps.
                  </span>
                </button>
              ) : null}
              {mapReady ? (
                <iframe
                  title="DentalCare Clinic location map"
                  src={contactLocationContent.embedSrc}
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : null}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}
