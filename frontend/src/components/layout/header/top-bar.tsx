import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { SocialLinks } from "@/components/common/social-links";
import { Container } from "@/components/layout/container";
import { brandConfig } from "@/config/brand";

export function TopBar() {
  const { contact, hours } = brandConfig;

  return (
    <div className="hidden border-b border-white/10 bg-navy lg:block">
      <Container className="flex h-10 items-center justify-between gap-6">
        <div className="flex min-w-0 items-center gap-0 text-[0.8125rem] tracking-[0.01em] text-white/75">
          <a
            href={contact.phoneHref}
            className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-white"
          >
            <Phone className="size-3.5 opacity-80" aria-hidden />
            <span className="font-medium text-white/90">
              {contact.phoneDisplay}
            </span>
          </a>

          <span
            className="mx-4 hidden h-3 w-px bg-white/20 xl:block"
            aria-hidden
          />

          <a
            href={contact.emailHref}
            className="hidden items-center gap-2 transition-colors duration-200 hover:text-white xl:inline-flex"
          >
            <Mail className="size-3.5 opacity-80" aria-hidden />
            {contact.emailDisplay}
          </a>

          <span
            className="mx-4 hidden h-3 w-px bg-white/20 2xl:block"
            aria-hidden
          />

          <span className="hidden items-center gap-2 2xl:inline-flex">
            <Clock3 className="size-3.5 opacity-80" aria-hidden />
            {hours.display}
          </span>

          <span
            className="mx-4 hidden h-3 w-px bg-white/20 2xl:block"
            aria-hidden
          />

          <span className="hidden items-center gap-2 2xl:inline-flex">
            <MapPin className="size-3.5 opacity-80" aria-hidden />
            {contact.addressLine1}
          </span>
        </div>

        {(brandConfig.social.instagram ||
          brandConfig.social.facebook ||
          brandConfig.social.youtube) && (
          <SocialLinks
            className="shrink-0 text-white"
            iconClassName="size-8 border-white/15 text-white/80 hover:border-white/30 hover:bg-white/10 hover:text-white"
          />
        )}
      </Container>
    </div>
  );
}
