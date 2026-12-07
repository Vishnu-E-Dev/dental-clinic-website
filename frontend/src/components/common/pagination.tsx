import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  className?: string;
};

export function Pagination({
  page,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  const canPrev = page > 1;
  const canNext = page < totalPages;

  return (
    <nav
      aria-label="Pagination"
      className={cn("flex items-center justify-center gap-2", className)}
    >
      <Button
        type="button"
        variant="outline"
        size="icon-sm"
        aria-label="Previous page"
        disabled={!canPrev}
        onClick={() => onPageChange?.(page - 1)}
      >
        <ChevronLeft />
      </Button>
      <p className="text-small min-w-24 text-center text-muted-foreground">
        Page {page} of {totalPages}
      </p>
      <Button
        type="button"
        variant="outline"
        size="icon-sm"
        aria-label="Next page"
        disabled={!canNext}
        onClick={() => onPageChange?.(page + 1)}
      >
        <ChevronRight />
      </Button>
    </nav>
  );
}
