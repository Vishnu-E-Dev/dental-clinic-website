import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type TreatmentCardProps = {
  name: string;
  description: string;
  href: string;
  className?: string;
};

export function TreatmentCard({
  name,
  description,
  href,
  className,
}: TreatmentCardProps) {
  return (
    <Card className={cn("h-full", className)}>
      <CardHeader>
        <CardTitle className="text-h5">{name}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="text-small text-muted-foreground">
        Clinical details will be published after clinic confirmation.
      </CardContent>
      <CardFooter>
        <Button
          variant="outline"
          className="w-full"
          render={<Link href={href} />}
        >
          View treatment
          <ArrowRight />
        </Button>
      </CardFooter>
    </Card>
  );
}
