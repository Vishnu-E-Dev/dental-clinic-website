import { BeforeAfterSlider } from "@/components/common/before-after-slider";
import { cn } from "@/lib/utils";

type SmileGalleryCardProps = {
  title: string;
  category: string;
  description: string;
  beforeSrc: string;
  afterSrc: string;
  className?: string;
};

export function SmileGalleryCard({
  title,
  category,
  description,
  beforeSrc,
  afterSrc,
  className,
}: SmileGalleryCardProps) {
  return (
    <BeforeAfterSlider
      className={cn("h-full", className)}
      compact
      beforeSrc={beforeSrc}
      afterSrc={afterSrc}
      beforeAlt={`Demonstration before image for ${title}`}
      afterAlt={`Demonstration after image for ${title}`}
      title={title}
      description={description}
      category={category}
    />
  );
}
