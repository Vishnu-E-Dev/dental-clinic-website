export type TreatmentHeroLayout =
  | "split-right"
  | "split-left"
  | "stacked-overlap"
  | "editorial";

export type TreatmentAccent = "sky" | "navy" | "ice" | "soft" | "clinical";

export type TreatmentProcedureLayout = "rail" | "cards" | "zigzag";

export type TreatmentBenefitsLayout = "grid" | "list-panel" | "chips";

export type TreatmentMedia = {
  src: string;
  alt: string;
};

export type TreatmentProcedureStep = {
  id: string;
  title: string;
  description: string;
  image: TreatmentMedia;
};

export type TreatmentFaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type TreatmentBeforeAfter = {
  title: string;
  description: string;
  beforeSrc: string;
  afterSrc: string;
};

export type TreatmentDetail = {
  slug: string;
  name: string;
  eyebrow: string;
  headline: string;
  shortDescription: string;
  overview: string;
  overviewPoints: string[];
  audienceTitle: string;
  audienceIntro: string;
  audience: string[];
  benefitsTitle: string;
  benefits: { title: string; description: string }[];
  procedureTitle: string;
  procedureIntro: string;
  procedureSteps: TreatmentProcedureStep[];
  duration: string;
  risks: string[];
  recovery: string[];
  aftercareTitle: string;
  aftercare: string[];
  faqs: TreatmentFaqItem[];
  relatedSlugs: string[];
  specialistSpecialties: string[];
  beforeAfter?: TreatmentBeforeAfter;
  heroImage: TreatmentMedia;
  supportingImage: TreatmentMedia;
  ctaTitle: string;
  ctaDescription: string;
  layout: {
    hero: TreatmentHeroLayout;
    accent: TreatmentAccent;
    procedure: TreatmentProcedureLayout;
    benefits: TreatmentBenefitsLayout;
  };
};
