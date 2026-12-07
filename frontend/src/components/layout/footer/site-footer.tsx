import Link from "next/link";
import { BrandLogo } from "@/components/common/brand-logo";
import { SocialLinks } from "@/components/common/social-links";
import { Container } from "@/components/layout/container";
import { CopyrightYear } from "@/components/layout/footer/copyright-year";
import { brandConfig } from "@/config/brand";
import {
  footerQuickLinks,
  footerTreatmentLinks,
  legalLinks,
} from "@/config/navigation";

export function SiteFooter() {
  return (
    <footer className="dc-site-footer relative isolate overflow-hidden border-t border-sky-200/70 bg-[linear-gradient(180deg,#dbebff_0%,#eef6ff_28%,#f8fbff_62%,#ffffff_100%)]">
      <div
        className="pointer-events-none absolute -top-24 left-[-8%] size-[22rem] rounded-full bg-sky-300/25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[-6%] bottom-0 size-[18rem] rounded-full bg-primary/[0.08] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/70 to-transparent"
        aria-hidden
      />

      <Container className="relative z-10 section-y">
        <div className="grid gap-9 sm:grid-cols-2 sm:gap-10 xl:grid-cols-4 xl:gap-12">
          <div className="space-y-5 sm:col-span-2 xl:col-span-1">
            <BrandLogo
              variant="lockup"
              className="gap-2.5 [&_img]:h-9 [&_img]:w-9 sm:gap-3 sm:[&_img]:h-10 sm:[&_img]:w-10"
            />
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              {brandConfig.introduction}
            </p>
            <div className="rounded-[0.85rem] border border-sky-200/80 bg-white/70 p-3.5 shadow-[0_10px_28px_rgb(15_39_66/0.04)] backdrop-blur-sm">
              <SocialLinks />
            </div>
          </div>

          <div>
            <h2 className="font-heading text-base font-semibold tracking-tight text-navy">
              Quick links
            </h2>
            <div className="mt-2 mb-4 h-px w-10 bg-gradient-to-r from-primary to-sky-300" />
            <ul className="space-y-3">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="footer-menu-link text-sm font-medium text-slate-700 transition-colors duration-300 hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-base font-semibold tracking-tight text-navy">
              Dental Treatment
            </h2>
            <div className="mt-2 mb-4 h-px w-10 bg-gradient-to-r from-primary to-sky-300" />
            <ul className="space-y-3">
              {footerTreatmentLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="footer-menu-link text-sm font-medium text-slate-700 transition-colors duration-300 hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-base font-semibold tracking-tight text-navy">
              Contact
            </h2>
            <div className="mt-2 mb-4 h-px w-10 bg-gradient-to-r from-primary to-sky-300" />
            <div className="space-y-3 rounded-[0.85rem] border border-sky-200/80 bg-white/65 p-4 text-sm leading-relaxed text-slate-600 shadow-[0_10px_28px_rgb(15_39_66/0.04)] backdrop-blur-sm">
              <p>
                {brandConfig.contact.addressLine1}
                <br />
                {brandConfig.contact.addressLine2}
              </p>
              <p className="font-medium text-navy">
                {brandConfig.contact.phoneDisplay}
              </p>
              <p>{brandConfig.contact.emailDisplay}</p>
              <p>{brandConfig.contact.whatsappDisplay}</p>
              <p>{brandConfig.hours.display}</p>
              <p className="text-[0.72rem] leading-relaxed text-slate-500">
                {brandConfig.hours.note}
              </p>
              <ButtonishDirections />
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-sky-200/70 pt-6">
          <div className="flex flex-col gap-3 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
            <p>
              © <CopyrightYear /> {brandConfig.name}. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-4">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="footer-menu-link font-medium transition-colors duration-300 hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function ButtonishDirections() {
  if (!brandConfig.contactVerified || !brandConfig.contact.mapsHref) {
    return (
      <span className="inline-flex text-slate-500">
        {brandConfig.contact.mapsLabel} unavailable
      </span>
    );
  }

  return (
    <a
      href={brandConfig.contact.mapsHref}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-primary transition-colors hover:text-navy"
    >
      {brandConfig.contact.mapsLabel}
    </a>
  );
}
