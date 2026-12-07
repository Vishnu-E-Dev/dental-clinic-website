"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/stagger-container";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { getRelatedTreatments } from "@/data/treatment-details";
import { routes } from "@/config/routes";

type TreatmentRelatedProps = {
  slug: string;
};

export function TreatmentRelated({ slug }: TreatmentRelatedProps) {
  const related = getRelatedTreatments(slug);
  if (related.length === 0) return null;

  return (
    <SectionWrapper
      tone="muted"
      className="relative overflow-x-clip"
      aria-labelledby="treatment-related-heading"
    >
      <ScrollReveal className="max-w-2xl">
        <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
          Related treatments
        </p>
        <h2
          id="treatment-related-heading"
          className="font-heading mt-4 text-[clamp(1.7rem,3vw,2.45rem)] leading-[1.12] font-bold tracking-[-0.035em] text-navy"
        >
          Pathways patients often explore next
        </h2>
      </ScrollReveal>

      <StaggerContainer className="mt-10 grid gap-5 md:grid-cols-3">
        {related.map((item) => (
          <StaggerItem key={item.slug}>
            <Link
              href={routes.treatmentDetail(item.slug)}
              className="group block overflow-hidden rounded-[1.35rem] border border-sky-200/80 bg-white shadow-[0_14px_34px_rgb(15_39_66/0.06)] transition-[transform,box-shadow] duration-400 hover:-translate-y-1 hover:shadow-[0_22px_44px_rgb(11_79_138/0.14)]"
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <Image
                  src={item.heroImage.src}
                  alt={item.heroImage.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 30vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(15_39_66/0.45)_100%)]" />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg font-bold text-navy">
                  {item.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                  {item.shortDescription}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  Learn more
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  );
}
