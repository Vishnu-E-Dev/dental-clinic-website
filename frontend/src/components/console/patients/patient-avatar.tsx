import { cn } from "@/lib/utils";
import { patientInitials } from "@/lib/console-patients";

type PatientAvatarProps = {
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
};

const sizeMap = {
  sm: "size-9 text-[0.65rem]",
  md: "size-11 text-xs",
  lg: "size-16 text-sm",
  xl: "size-[4.75rem] text-lg",
};

export function PatientAvatar({ name, size = "md", className }: PatientAvatarProps) {
  const initials = patientInitials(name);
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0b4f8a] to-[#176bce] font-semibold text-white shadow-sm ring-2 ring-white",
        sizeMap[size],
        className,
      )}
      aria-hidden
    >
      {initials}
    </div>
  );
}