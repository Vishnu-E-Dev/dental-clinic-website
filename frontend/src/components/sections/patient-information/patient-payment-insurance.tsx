"use client";

import { BadgeInfo, Shield, WalletCards } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { Container } from "@/components/layout/container";
import {
  patientInfoSectionIds,
  patientPaymentInsurance,
} from "@/data/patient-information";

export function PatientPaymentInsurance() {
  return (
    <section
      id={patientInfoSectionIds.paymentOptions}
      className="section-y relative isolate scroll-mt-[7.5rem] overflow-hidden bg-white lg:scroll-mt-[9.5rem]"
      aria-labelledby="payment-options-heading"
    >
      <Container className="relative z-10">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
            {patientPaymentInsurance.eyebrow}
          </p>
          <h2
            id="payment-options-heading"
            className="font-heading mt-4 text-[clamp(1.85rem,3.2vw,2.65rem)] leading-[1.08] font-bold tracking-[-0.035em] text-balance text-navy"
          >
            {patientPaymentInsurance.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600">
            {patientPaymentInsurance.description}
          </p>
        </ScrollReveal>

        <ScrollReveal className="mx-auto mt-8 max-w-3xl">
          <div className="flex items-start gap-3 rounded-[1.25rem] border border-amber-200/80 bg-[linear-gradient(145deg,#fffbeb_0%,#ffffff_70%)] p-4 sm:p-5">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-navy text-white">
              <BadgeInfo className="size-5" aria-hidden />
            </span>
            <p className="text-sm leading-relaxed text-slate-600">
              {patientPaymentInsurance.statusNote}
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-5">
          <ScrollReveal>
            <article className="h-full rounded-[1.45rem] border border-sky-100/90 bg-white p-5 shadow-[0_14px_36px_rgb(15_39_66/0.05)] md:p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-sky-50 text-primary ring-1 ring-sky-100">
                  <WalletCards className="size-5" aria-hidden />
                </span>
                <h3 className="font-heading text-lg font-bold text-navy">
                  {patientPaymentInsurance.estimation.title}
                </h3>
              </div>
              <ol className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {patientPaymentInsurance.estimation.steps.map((step, index) => (
                  <li
                    key={step}
                    className="rounded-xl border border-sky-100 bg-sky-50/50 px-3.5 py-3"
                  >
                    <span className="text-[0.65rem] font-semibold tracking-[0.12em] text-primary uppercase">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="font-heading mt-1 text-sm font-semibold text-navy">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </article>
          </ScrollReveal>

          <ScrollReveal delay={0.06}>
            <article
              id={patientInfoSectionIds.insuranceInformation}
              className="h-full scroll-mt-[7.5rem] rounded-[1.45rem] bg-navy p-5 text-white shadow-[0_18px_44px_rgb(15_39_66/0.18)] md:p-6 lg:scroll-mt-[9.5rem]"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
                  <Shield className="size-5" aria-hidden />
                </span>
                <h3 className="font-heading text-lg font-bold">
                  {patientPaymentInsurance.insurance.title}
                </h3>
              </div>
              <ul className="mt-5 space-y-3">
                {patientPaymentInsurance.insurance.points.map((point) => (
                  <li
                    key={point}
                    className="relative pl-3.5 text-sm leading-relaxed text-white/80 before:absolute before:top-2 before:left-0 before:size-1.5 before:rounded-full before:bg-sky-300"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
