import Link from "next/link";
import { ArrowRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SectionHeading } from "@/components/common/section-heading";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Button } from "@/components/ui/button";
import { brandConfig } from "@/config/brand";
import { routes } from "@/config/routes";

export function ContactSection() {
  const { contact, hours, contactVerified } = brandConfig;

  return (
    <SectionWrapper aria-labelledby="home-contact-heading">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Visit & contact"
            title="Find the clinic and plan your next appointment."
            description="Placeholder contact details for development. Confirm address, hours and map embed before launch."
          />

          <ul className="mt-8 space-y-5">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-5 text-primary" aria-hidden />
              <div>
                <p className="font-medium">{contact.addressLine1}</p>
                <p className="text-small text-muted-foreground">
                  {contact.addressLine2}
                </p>
              </div>
            </li>
            <li className="flex gap-3">
              <Clock3 className="mt-0.5 size-5 text-primary" aria-hidden />
              <div>
                <p className="font-medium">{hours.display}</p>
                <p className="text-caption text-muted-foreground">{hours.note}</p>
              </div>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-5 text-primary" aria-hidden />
              <a
                href={contact.phoneHref}
                className="font-medium transition-colors hover:text-primary"
              >
                {contact.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-5 text-primary" aria-hidden />
              <a
                href={contact.emailHref}
                className="font-medium transition-colors hover:text-primary"
              >
                {contact.emailDisplay}
              </a>
            </li>
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              className="rounded-lg"
              render={<Link href={routes.contactUs} />}
            >
              Contact Us
              <ArrowRight />
            </Button>
            <Button
              variant="outline"
              className="rounded-lg"
              disabled={!contactVerified || !contact.mapsHref}
              aria-disabled={!contactVerified || !contact.mapsHref}
            >
              {contact.mapsLabel}
            </Button>
          </div>
          {!contactVerified ? (
            <p className="text-caption mt-3 text-muted-foreground">
              WhatsApp and directions remain unavailable until contact details
              are verified.
            </p>
          ) : null}
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="flex aspect-[5/4] items-center justify-center rounded-2xl border border-dashed border-border bg-surface-muted p-8 text-center">
            <div className="max-w-xs">
              <MapPin className="mx-auto size-8 text-primary/40" aria-hidden />
              <p className="font-heading mt-4 text-lg font-semibold tracking-tight">
                Map placeholder
              </p>
              <p className="text-small mt-2 text-muted-foreground">
                Interactive map embed will be connected when the verified clinic
                location is available.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}
