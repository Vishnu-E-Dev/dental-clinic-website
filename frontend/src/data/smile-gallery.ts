import { routes } from "@/config/routes";
import { brandConfig } from "@/config/brand";
import type { SmileCasePreview } from "@/types/home";

/**
 * Smile Gallery page content — illustrative demonstration assets only.
 * Replace with consent-approved patient photographs before production launch.
 */

export type SmileGalleryCase = SmileCasePreview & {
  patientLabel: string;
  treatmentFocus: string;
  featured?: boolean;
};

export const smileGalleryHero = {
  eyebrow: "Smile gallery",
  brand: brandConfig.shortName,
  title: "Real smiles, carefully revealed.",
  description:
    "Explore illustrative before-and-after comparisons across whitening, aligners and restorative pathways. Every image pair is demonstration content pending verified patient consent.",
  primaryCta: {
    label: "Book a consultation",
    href: routes.bookAppointment,
  },
  secondaryCta: {
    label: "Browse transformations",
    href: "#smile-transformations",
  },
  image: {
    src: "/images/smile-gallery/whitening-after-v9.jpg",
    alt: "Illustrative portrait of a patient with a bright, natural smile after demonstration whitening",
  },
  supportingImage: {
    src: "/images/smile-gallery/aligners-after-v3.jpg",
    alt: "Illustrative portrait highlighting aligned teeth after a demonstration aligner pathway",
  },
  note: "Demonstration imagery · Replace with consent-approved photographs before launch",
} as const;

export const smileGalleryCases: SmileGalleryCase[] = [
  {
    id: "gallery-aligners",
    title: "Crowding to calm alignment",
    category: "Clear Aligners",
    patientLabel: "Case study A · Demonstration",
    treatmentFocus: "Crowded lower arch refined into a balanced smile line",
    description:
      "Illustrative comparison: crowded, misaligned teeth before treatment and a cleaner, more even alignment afterward. Not a verified clinical outcome.",
    beforeSrc: "/images/smile-gallery/aligners-before-v3.jpg",
    afterSrc: "/images/smile-gallery/aligners-after-v3.jpg",
    isDemonstration: true,
    featured: true,
  },
  {
    id: "gallery-whitening",
    title: "Natural shade to brighter enamel",
    category: "Teeth Whitening",
    patientLabel: "Case study B · Demonstration",
    treatmentFocus: "Ivory discoloration lifted to a fresher, luminous white",
    description:
      "Illustrative whitening study showing natural tooth discoloration before treatment and brighter enamel afterward while preserving facial angle and lighting.",
    beforeSrc: "/images/smile-gallery/whitening-before-v9.jpg",
    afterSrc: "/images/smile-gallery/whitening-after-v9.jpg",
    isDemonstration: true,
  },
  {
    id: "gallery-restorative",
    title: "Restorative smile continuity",
    category: "Restorative Care",
    patientLabel: "Case study C · Demonstration",
    treatmentFocus: "Harmonised shade and contour for a steadier smile presence",
    description:
      "Illustrative restorative pathway preview. Demonstration photography only — replace with consent-approved clinical images before launch.",
    beforeSrc: "/images/smile-gallery/restorative-before-v11.jpg",
    afterSrc: "/images/smile-gallery/restorative-after-v11.jpg",
    isDemonstration: true,
  },
  {
    id: "gallery-cosmetic",
    title: "Cosmetic smile refinement",
    category: "Cosmetic Dentistry",
    patientLabel: "Case study D · Demonstration",
    treatmentFocus: "Balanced brightness and soft contour for a confident finish",
    description:
      "Illustrative cosmetic refinement comparison with matched facial framing. Not a documented patient result.",
    beforeSrc: "/images/smile-gallery/cosmetic-before-v11.jpg",
    afterSrc: "/images/smile-gallery/cosmetic-after-v11.jpg",
    isDemonstration: true,
  },
];

export const smileGalleryCategories = [
  "All",
  ...Array.from(new Set(smileGalleryCases.map((item) => item.category))),
] as const;

export type SmileGalleryCategory = (typeof smileGalleryCategories)[number];

export const smileGalleryFeatured =
  smileGalleryCases.find((item) => item.featured) ?? smileGalleryCases[0];

export const smileGalleryStories = [
  {
    id: "story-aligners",
    quote:
      "Seeing the crowded smile soften into a calmer line made the whole pathway feel tangible — even as a demonstration preview.",
    name: "Priya M.",
    detail: "Clear Aligners · Demonstration story",
    imageSrc: "/images/smile-gallery/aligners-after-v3.jpg",
    imageAlt: "Illustrative patient portrait linked to an aligner demonstration story",
  },
  {
    id: "story-whitening",
    quote:
      "The side-by-side whitening comparison helped me understand shade change without guessing what brighter could look like.",
    name: "Arjun K.",
    detail: "Teeth Whitening · Demonstration story",
    imageSrc: "/images/smile-gallery/whitening-after-v9.jpg",
    imageAlt: "Illustrative patient portrait linked to a whitening demonstration story",
  },
  {
    id: "story-cosmetic",
    quote:
      "I liked how the clinic framed cosmetic options around comfort and clarity first — the gallery made expectations feel grounded.",
    name: "Neha S.",
    detail: "Cosmetic Dentistry · Demonstration story",
    imageSrc: "/images/smile-gallery/cosmetic-after-v11.jpg",
    imageAlt: "Illustrative patient portrait linked to a cosmetic demonstration story",
  },
] as const;

export const smileGalleryCta = {
  eyebrow: "Start your smile plan",
  title: "Ready to explore your own transformation pathway?",
  description:
    "Book a calm consultation and we’ll help you understand which treatment direction fits your goals, timeline and comfort preferences.",
  primary: {
    label: brandConfig.cta.primary,
    href: routes.bookAppointment,
  },
  secondary: {
    label: "Talk with the clinic",
    href: routes.contactUs,
  },
  backgroundImage: {
    src: "/images/smile-gallery/cta-parallax-smile.webp",
    alt: "Close-up of a bright natural smile with soft cinematic lighting",
  },
} as const;
