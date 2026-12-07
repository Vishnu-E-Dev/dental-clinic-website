import type { SmileCasePreview } from "@/types/home";

/**
 * Illustrative before/after smile assets only.
 * Replace with consent-approved patient photographs before launch.
 */
export const smileCases: SmileCasePreview[] = [
  {
    id: "demo-whitening",
    title: "Whitening refinement study",
    category: "Teeth Whitening",
    description:
      "Illustrative smile brightening comparison. Demonstration imagery only — not a verified patient result.",
    beforeSrc: "/images/smile-gallery/whitening-before-v9.jpg",
    afterSrc: "/images/smile-gallery/whitening-after-v9.jpg",
    isDemonstration: true,
  },
  {
    id: "demo-aligners",
    title: "Alignment pathway preview",
    category: "Clear Aligners",
    description:
      "Illustrative smile refinement for aligner-style comparison. Not a clinical outcome.",
    beforeSrc: "/images/smile-gallery/aligners-before-v3.jpg",
    afterSrc: "/images/smile-gallery/aligners-after-v3.jpg",
    isDemonstration: true,
  },
];

export const smileCaseCategories = [
  "All",
  ...Array.from(new Set(smileCases.map((item) => item.category))),
] as const;
