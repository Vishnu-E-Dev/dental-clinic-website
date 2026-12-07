import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RatingDisplay } from "@/components/common/rating-display";
import { cn } from "@/lib/utils";

type TestimonialCardProps = {
  quote: string;
  attribution: string;
  context: string;
  rating?: number;
  className?: string;
};

export function TestimonialCard({
  quote,
  attribution,
  context,
  rating = 5,
  className,
}: TestimonialCardProps) {
  return (
    <Card className={cn("h-full", className)}>
      <CardHeader className="flex-row items-center justify-between gap-3">
        <RatingDisplay value={rating} />
        <Badge variant="outline">Demonstration</Badge>
      </CardHeader>
      <CardContent>
        <blockquote className="text-body-lg text-foreground">
          “{quote}”
        </blockquote>
      </CardContent>
      <CardFooter className="flex-col items-start gap-1">
        <p className="text-small font-medium">{attribution}</p>
        <p className="text-caption text-muted-foreground">{context}</p>
      </CardFooter>
    </Card>
  );
}
