"use client";

import Link from "next/link";
import { CalendarDays, MessageCircle, Phone } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { appointmentCta } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function QuickActionBar() {
  const verified = brandConfig.contactVerified;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 pb-[max(0.25rem,env(safe-area-inset-bottom))] shadow-md backdrop-blur md:hidden">
      <div className="grid grid-cols-3 gap-1 px-1.5 py-1.5 min-[400px]:px-2 min-[400px]:py-2">
        <ActionButton
          label={brandConfig.cta.tertiary}
          icon={Phone}
          disabled={!verified}
          href={verified ? brandConfig.contact.phoneHref : undefined}
        />
        <ActionButton
          label="WhatsApp"
          icon={MessageCircle}
          disabled={!verified}
          href={verified ? brandConfig.contact.whatsappHref : undefined}
          external
        />
        <ActionButton
          label={appointmentCta.label}
          icon={CalendarDays}
          href={appointmentCta.href}
          emphasize
        />
      </div>
    </div>
  );
}

type ActionButtonProps = {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  disabled?: boolean;
  emphasize?: boolean;
  external?: boolean;
};

function ActionButton({
  label,
  icon: Icon,
  href,
  disabled,
  emphasize,
  external,
}: ActionButtonProps) {
  const className = cn(
    "flex min-h-12 flex-col items-center justify-center gap-1 rounded-md px-2 text-[11px] font-medium transition-colors",
    emphasize
      ? "bg-primary text-primary-foreground"
      : "text-foreground hover:bg-surface-muted",
    disabled && "cursor-not-allowed opacity-50 hover:bg-transparent",
  );

  if (disabled || !href) {
    return (
      <button type="button" className={className} disabled aria-disabled>
        <Icon className="size-4" aria-hidden />
        <span>{label}</span>
      </button>
    );
  }

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        <Icon className="size-4" aria-hidden />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      <Icon className="size-4" aria-hidden />
      <span>{label}</span>
    </Link>
  );
}
