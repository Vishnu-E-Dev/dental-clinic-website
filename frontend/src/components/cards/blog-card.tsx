import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type BlogCardProps = {
  title: string;
  excerpt: string;
  href: string;
  category: string;
  dateLabel: string;
  className?: string;
};

export function BlogCard({
  title,
  excerpt,
  href,
  category,
  dateLabel,
  className,
}: BlogCardProps) {
  return (
    <Card className={cn("h-full", className)}>
      <CardHeader className="gap-3">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">{category}</Badge>
          <span className="text-caption text-muted-foreground">{dateLabel}</span>
        </div>
        <CardTitle className="text-h5">{title}</CardTitle>
        <CardDescription>{excerpt}</CardDescription>
      </CardHeader>
      <CardContent className="text-small text-muted-foreground">
        Educational placeholder content — not clinical advice.
      </CardContent>
      <CardFooter>
        <Button variant="link" render={<Link href={href} />}>
          Read more
        </Button>
      </CardFooter>
    </Card>
  );
}
