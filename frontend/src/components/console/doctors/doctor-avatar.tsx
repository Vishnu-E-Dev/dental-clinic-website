import Image from "next/image";
import { cn } from "@/lib/utils";

type DoctorAvatarProps = {
  name: string;
  initials: string;
  imageSrc?: string;
  imageAlt?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
};

const sizeMap = {
  sm: "size-9 text-[0.65rem]",
  md: "size-11 text-xs",
  lg: "size-16 text-sm",
  xl: "size-24 text-lg",
};

export function DoctorAvatar({
  name,
  initials,
  imageSrc,
  imageAlt,
  size = "md",
  className,
}: DoctorAvatarProps) {
  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-[#0b4f8a] to-[#176bce] font-semibold text-white shadow-sm ring-2 ring-white",
        sizeMap[size],
        className,
      )}
    >
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={imageAlt || name}
          fill
          className="object-cover"
          sizes="96px"
          unoptimized={imageSrc.startsWith("data:")}
        />
      ) : (
        <span className="flex h-full w-full items-center justify-center">
          {initials}
        </span>
      )}
    </div>
  );
}
