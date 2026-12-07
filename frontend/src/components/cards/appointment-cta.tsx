import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { appointmentCta } from "@/config/navigation";
import { cn } from "@/lib/utils";

type AppointmentCtaProps = {
  className?: string;
  size?: "default" | "sm" | "lg";
  fullWidth?: boolean;
};

export function AppointmentCta({
  className,
  size = "default",
  fullWidth = false,
}: AppointmentCtaProps) {
  return (
    <Button
      size={size}
      className={cn(fullWidth && "w-full", className)}
      render={<Link href={appointmentCta.href} />}
    >
      <CalendarDays />
      {appointmentCta.label}
    </Button>
  );
}
