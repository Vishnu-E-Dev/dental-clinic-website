import { cn } from "@/lib/utils";

type NavCaretProps = {
  open?: boolean;
  className?: string;
};

/** Solid filled triangle caret matching classic premium clinic navs. */
export function NavCaret({ open = false, className }: NavCaretProps) {
  return (
    <svg
      viewBox="0 0 10 6"
      aria-hidden
      className={cn(
        "ml-1 h-[5px] w-2 shrink-0 text-current transition-transform duration-300 ease-out",
        open && "rotate-180",
        className,
      )}
    >
      <path d="M0 0.4h10L5 5.6z" fill="currentColor" />
    </svg>
  );
}
