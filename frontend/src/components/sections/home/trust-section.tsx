import { AnimatedCounter } from "@/components/common/animated-counter";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { homeTrustStats } from "@/data/home";

export function TrustSection() {
  return (
    <SectionWrapper tone="muted" className="!py-10 md:!py-12" aria-label="Clinic trust indicators">
      <ScrollReveal>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {homeTrustStats.map((stat, index) => (
            <li
              key={stat.id}
              className="relative flex flex-col gap-1 lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              {index > 0 ? (
                <span
                  className="absolute top-2 bottom-2 left-0 hidden w-px bg-border lg:block"
                  aria-hidden
                />
              ) : null}
              <p className="font-heading text-3xl font-bold tracking-tight text-primary md:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-small font-medium text-foreground">
                {stat.label}
              </p>
              <p className="text-caption text-muted-foreground">{stat.note}</p>
            </li>
          ))}
        </ul>
        <p className="text-caption mt-6 text-muted-foreground">
          Demonstration metrics for layout development. Replace with verified
          clinic figures before launch.
        </p>
      </ScrollReveal>
    </SectionWrapper>
  );
}
