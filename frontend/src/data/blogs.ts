import { routes } from "@/config/routes";
import { BLOG_CATEGORIES } from "@/types/console-blog";
import type { BlogCategory } from "@/types/blog";

/** Shared category filter chips for the public Blog directory. */
export const blogCategories = ["All Articles", ...BLOG_CATEGORIES] as const;
export type BlogCategoryFilter = (typeof blogCategories)[number];

export function blogHref(slug: string) {
  return routes.blogDetail(slug);
}

/** Static chrome copy for the Blog listing (hero + CTA). Article cards come from the API. */
export const blogPageContent = {
  hero: {
    eyebrow: "Blog & dental health",
    title: "Healthy Smiles Begin With Knowledge.",
    description:
      "Educational dental articles for calmer, clearer care decisions — written and reviewed by the DentalCare clinical team.",
    image: {
      src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=85",
      alt: "Modern dental clinic used for the blog hero",
    },
    supportingImage: {
      src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=85",
      alt: "Dental health consultation",
    },
  },
  cta: {
    eyebrow: "Book a visit",
    title: "Turn Dental Knowledge Into a Healthier Smile.",
    description:
      "Ready to apply what you have learned? Request a calm consultation with the DentalCare team.",
    primary: { label: "Book Appointment", href: routes.bookAppointment },
    secondary: {
      label: "Explore Dental Treatments",
      href: routes.dentalServices,
    },
    image: {
      src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1200&q=85",
      alt: "Smiling patient photograph for the blog closing CTA",
    },
  },
} as const;

export function isBlogCategory(value: string): value is BlogCategory {
  return (BLOG_CATEGORIES as readonly string[]).includes(value);
}
