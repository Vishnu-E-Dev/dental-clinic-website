import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

type ResponsiveImageProps = Omit<ImageProps, "alt"> & {
  alt: string;
  frameClassName?: string;
};

export function ResponsiveImage({
  className,
  frameClassName,
  alt,
  ...props
}: ResponsiveImageProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg bg-surface-muted",
        frameClassName,
      )}
    >
      <Image
        alt={alt}
        className={cn("h-full w-full object-cover", className)}
        {...props}
      />
    </div>
  );
}
