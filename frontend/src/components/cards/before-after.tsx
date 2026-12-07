import { BeforeAfterSlider } from "@/components/common/before-after-slider";
import { cn } from "@/lib/utils";

type BeforeAfterProps = {
  title: string;
  category?: string;
  description?: string;
  beforeSrc: string;
  afterSrc: string;
  className?: string;
};

export function BeforeAfter({
  title,
  category = "Demonstration",
  description = "Demonstration layout only. Real outcomes require patient consent and clinic approval.",
  beforeSrc,
  afterSrc,
  className,
}: BeforeAfterProps) {
  return (
    <BeforeAfterSlider
      className={cn(className)}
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
