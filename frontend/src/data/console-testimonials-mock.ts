import type {
  ConsoleTestimonial,
  TestimonialStats,
} from "@/types/console-testimonial";

/** Mock seed removed — admin testimonials load from the API. */
export const consoleTestimonialsMock: ConsoleTestimonial[] = [];

export function computeTestimonialStats(
  items: ConsoleTestimonial[],
): TestimonialStats {
  return {
    total: items.length,
    published: items.filter((t) => t.status === "published").length,
    pending: items.filter((t) => t.status === "pending").length,
    hidden: items.filter((t) => t.status === "hidden").length,
  };
}
