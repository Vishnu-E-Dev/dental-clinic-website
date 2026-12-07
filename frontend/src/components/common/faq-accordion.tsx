import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

type FaqAccordionProps = {
  items: FaqItem[];
  className?: string;
  defaultValue?: string[];
  variant?: "default" | "premium";
};

export function FaqAccordion({
  items,
  className,
  defaultValue,
  variant = "default",
}: FaqAccordionProps) {
  const isPremium = variant === "premium";

  return (
    <Accordion
      className={cn(
        isPremium
          ? "overflow-hidden rounded-[1.35rem] border border-sky-200/80 bg-[linear-gradient(165deg,#ffffff_0%,#f7fbff_55%,#ffffff_100%)] px-2 py-1 shadow-[0_18px_48px_rgb(15_39_66/0.08)] ring-1 ring-white/80 sm:px-3 sm:py-2"
          : "rounded-lg border border-border bg-card px-4",
        className,
      )}
      defaultValue={defaultValue}
    >
      {items.map((item, index) => (
        <AccordionItem
          key={item.id}
          value={item.id}
          className={cn(
            isPremium &&
              "not-last:border-sky-100/90 data-open:rounded-xl data-open:bg-white/90 data-open:shadow-[0_10px_28px_rgb(11_79_138/0.08)] data-open:ring-1 data-open:ring-sky-100/90",
          )}
        >
          <AccordionTrigger
            className={cn(
              isPremium &&
                "gap-3 rounded-xl px-3 py-4 text-[0.98rem] font-semibold tracking-tight text-navy no-underline hover:no-underline focus-visible:ring-primary/30 sm:px-4 sm:py-[1.15rem] sm:text-[1.02rem] **:data-[slot=accordion-trigger-icon]:size-[1.15rem] **:data-[slot=accordion-trigger-icon]:rounded-full **:data-[slot=accordion-trigger-icon]:bg-sky-50 **:data-[slot=accordion-trigger-icon]:p-1 **:data-[slot=accordion-trigger-icon]:text-primary",
            )}
          >
            {isPremium ? (
              <span className="flex min-w-0 items-start gap-3.5 pr-3">
                <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-navy font-heading text-[0.68rem] font-bold tracking-tight text-white shadow-[0_6px_14px_rgb(15_39_66/0.18)] sm:size-8 sm:text-[0.72rem]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 leading-snug">{item.question}</span>
              </span>
            ) : (
              item.question
            )}
          </AccordionTrigger>
          <AccordionContent
            className={cn(
              isPremium &&
                "px-3 pb-4 text-[0.95rem] leading-relaxed text-slate-600 sm:px-4 sm:pb-5 sm:pl-[3.65rem]",
            )}
          >
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
