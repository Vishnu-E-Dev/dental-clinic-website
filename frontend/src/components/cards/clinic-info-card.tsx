import { Clock3, MapPin, Phone } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { brandConfig } from "@/config/brand";
import { cn } from "@/lib/utils";

type ClinicInfoCardProps = {
  className?: string;
};

export function ClinicInfoCard({ className }: ClinicInfoCardProps) {
  return (
    <Card className={cn(className)}>
      <CardHeader>
        <CardTitle className="text-h5">{brandConfig.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-small text-muted-foreground">
        <div className="flex gap-3">
          <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          <div>
            <p>{brandConfig.contact.addressLine1}</p>
            <p>{brandConfig.contact.addressLine2}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          <p>{brandConfig.contact.phoneDisplay}</p>
        </div>
        <div className="flex gap-3">
          <Clock3 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          <p>{brandConfig.hours.display}</p>
        </div>
      </CardContent>
    </Card>
  );
}
