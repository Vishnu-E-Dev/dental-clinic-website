import { Globe2, Share2, Video } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { cn } from "@/lib/utils";

const socialItems = [
  {
    key: "instagram" as const,
    label: "Instagram",
    icon: Share2,
  },
  {
    key: "facebook" as const,
    label: "Facebook",
    icon: Globe2,
  },
  {
    key: "youtube" as const,
    label: "YouTube",
    icon: Video,
  },
];

type SocialLinksProps = {
  className?: string;
  iconClassName?: string;
};

export function SocialLinks({ className, iconClassName }: SocialLinksProps) {
  const available = socialItems.filter((item) => brandConfig.social[item.key]);

  if (available.length === 0) {
    return (
      <p className={cn("text-small text-muted-foreground", className)}>
        Social profiles pending clinic confirmation.
      </p>
    );
  }

  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {available.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.key}>
            <a
              href={brandConfig.social[item.key]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className={cn(
                "inline-flex size-10 items-center justify-center rounded-md border border-border text-primary transition-colors hover:bg-surface-blue",
                iconClassName,
              )}
            >
              <Icon className="size-4" aria-hidden />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
