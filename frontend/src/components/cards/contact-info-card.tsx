import { Mail, MessageCircle, Navigation, Phone } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { brandConfig } from "@/config/brand";
import { cn } from "@/lib/utils";

type ContactInfoCardProps = {
  className?: string;
};

export function ContactInfoCard({ className }: ContactInfoCardProps) {
  const verified = brandConfig.contactVerified;

  return (
    <Card className={cn(className)}>
      <CardHeader>
        <CardTitle className="text-h5">Contact information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3 text-small text-muted-foreground">
          <p className="flex items-center gap-2">
            <Phone className="size-4 text-primary" aria-hidden />
            {brandConfig.contact.phoneDisplay}
          </p>
          <p className="flex items-center gap-2">
            <MessageCircle className="size-4 text-primary" aria-hidden />
            {brandConfig.contact.whatsappDisplay}
          </p>
          <p className="flex items-center gap-2">
            <Mail className="size-4 text-primary" aria-hidden />
            {brandConfig.contact.emailDisplay}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" disabled={!verified} aria-disabled={!verified}>
            Call clinic
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={!verified}
            aria-disabled={!verified}
          >
            WhatsApp
          </Button>
          <Button
            type="button"
            variant="ghost"
            disabled={!verified || !brandConfig.contact.mapsHref}
            aria-disabled={!verified || !brandConfig.contact.mapsHref}
          >
            <Navigation />
            {brandConfig.contact.mapsLabel}
          </Button>
        </div>
        {!verified ? (
          <p className="text-caption text-muted-foreground">
            Contact actions stay disabled until verified clinic details are
            provided.
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
