import { brandConfig } from "@/config/brand";
import { routes } from "@/config/routes";
import { treatments } from "@/data/treatments";
import type {
  ClinicHighlight,
  HomeFaq,
  JourneyStep,
  TechnologyItem,
  TrustStat,
  WhyChooseItem,
} from "@/types/home";

/**
 * Home page content. Demonstration values are labeled for clinic review.
 * Replace with verified clinic copy before launch.
 */
export const homeHero = {
  eyebrow: "Modern Dentistry · Personalized Care",
  headline: "Exceptional Dental Care. Beautiful, Confident Smiles.",
  description:
    "Specialist-led dentistry with calm consultations, advanced planning tools and a comfort-first clinic experience.",
  primaryCta: {
    label: brandConfig.cta.primary,
    href: routes.bookAppointment,
  },
  secondaryCta: {
    label: "Explore Dental Treatments",
    href: routes.dentalServices,
  },
  image: {
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80",
    alt: "Demonstration photo of a modern dental treatment room",
  },
  secondaryImage: {
    src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80",
    alt: "Demonstration photo of a dental consultation moment",
  },
  highlights: [
    {
      id: "team",
      title: "Experienced Team",
      detail: "Specialist-led care pathways",
      icon: "users" as const,
    },
    {
      id: "tech",
      title: "Advanced Technology",
      detail: "Digital diagnostics & planning",
      icon: "scan" as const,
    },
    {
      id: "comfort",
      title: "Comfortable Care",
      detail: "Calm, patient-first visits",
      icon: "heart" as const,
    },
    {
      id: "hygiene",
      title: "Safe & Hygienic",
      detail: "Clinical sterilization focus",
      icon: "shield" as const,
    },
  ],
  floatingCards: [
    {
      id: "precision",
      title: "Precision",
      detail: "Digital smile planning",
      tone: "light" as const,
    },
    {
      id: "comfort",
      title: "Comfort",
      detail: "Gentle care from first contact",
      tone: "dark" as const,
    },
  ],
  bannerStats: [
    {
      id: "experience",
      value: 15,
      suffix: "+",
      label: "Years of care",
    },
    {
      id: "doctors",
      value: 8,
      suffix: "+",
      label: "Dental specialists",
    },
    {
      id: "patients",
      value: 12,
      suffix: "k+",
      label: "Patients guided",
    },
    {
      id: "satisfaction",
      value: 98,
      suffix: "%",
      label: "Visit satisfaction",
    },
  ],
} as const;

/** Demonstration metrics only — not verified clinic statistics. */
export const homeTrustStats: TrustStat[] = [
  {
    id: "experience",
    label: "Years of care focus",
    value: 15,
    suffix: "+",
    note: "Demonstration value",
  },
  {
    id: "specialists",
    label: "Dental specialists",
    value: 8,
    suffix: "+",
    note: "Demonstration value",
  },
  {
    id: "patients",
    label: "Patients guided",
    value: 12000,
    suffix: "+",
    note: "Demonstration value",
  },
  {
    id: "satisfaction",
    label: "Visit satisfaction",
    value: 98,
    suffix: "%",
    note: "Demonstration value",
  },
];

export const homeAbout = {
  eyebrow: "About our clinic",
  title: "Where calm expertise meets confident, lasting smiles.",
  introduction: brandConfig.introduction,
  body: "From the first consultation through follow-up care, we emphasize transparent plans, gentle chairside communication and carefully prepared treatment rooms.",
  image: {
    src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1400&q=80",
    alt: "Demonstration photo of a dental consultation",
  },
  secondaryImages: [
    {
      src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
      alt: "Demonstration photo of a modern dental treatment room",
    },
    {
      src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80",
      alt: "Demonstration photo of dental care instruments",
    },
  ],
  trustIndicators: [
    { id: "years", value: 15, suffix: "+", label: "Years of care focus" },
    { id: "specialists", value: 8, suffix: "+", label: "Dental specialists" },
    { id: "satisfaction", value: 98, suffix: "%", label: "Visit satisfaction" },
  ],
  cta: { label: "Discover Our Clinic", href: routes.aboutUs },
} as const;

export const homeClinicHighlights: ClinicHighlight[] = [
  {
    id: "consult",
    title: "Unhurried consultations",
    description: "Time to ask questions and understand every recommended step.",
  },
  {
    id: "planning",
    title: "Clear treatment planning",
    description: "Options explained with timing, sequencing and aftercare in mind.",
  },
  {
    id: "comfort",
    title: "Comfort-led care",
    description: "A quieter clinical environment designed to reduce visit anxiety.",
  },
];

/** Featured subset for the home treatments section. */
export const homeFeaturedTreatments = treatments.filter((treatment) =>
  [
    "general-dentistry",
    "cosmetic-dentistry",
    "dental-implants",
    "orthodontics-clear-aligners",
    "teeth-whitening",
    "preventive-dentistry",
  ].includes(treatment.slug),
);

export const homeWhyChoose: WhyChooseItem[] = [
  {
    id: "team",
    title: "Experienced dental professionals",
    description:
      "A multidisciplinary team approach with specialty pathways for complex needs.",
    icon: "users",
  },
  {
    id: "tech",
    title: "Modern diagnostic tools",
    description:
      "Digital imaging and scanning support more precise planning conversations.",
    icon: "scan",
  },
  {
    id: "plan",
    title: "Personalized treatment planning",
    description:
      "Recommendations tailored to oral health goals, lifestyle and timing.",
    icon: "clipboard",
  },
  {
    id: "comfort",
    title: "Patient comfort first",
    description:
      "Soft lighting, clear chairside updates and paced appointments.",
    icon: "heart",
  },
  {
    id: "hygiene",
    title: "Hygiene and sterilization",
    description:
      "Instrument protocols designed around clinic infection-control standards.",
    icon: "shield",
  },
  {
    id: "preventive",
    title: "Preventive dental care",
    description:
      "Education and maintenance visits that protect long-term oral health.",
    icon: "leaf",
  },
];

/** Provisional demonstration technology list pending clinic confirmation. */
export const homeTechnology: TechnologyItem[] = [
  {
    id: "imaging",
    title: "Digital dental imaging",
    description:
      "High-resolution imaging to support diagnosis and patient education.",
  },
  {
    id: "scan",
    title: "Intraoral scanning",
    description:
      "Comfortable digital impressions for restorative and aligner workflows.",
  },
  {
    id: "planning",
    title: "Digital treatment planning",
    description:
      "Visual planning tools that help patients understand proposed care.",
  },
  {
    id: "sterile",
    title: "Modern sterilization facilities",
    description:
      "Dedicated reprocessing areas supporting instrument readiness.",
  },
];

export const homeTechnologyImage = {
  src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1400&q=80",
  alt: "Demonstration photo of dental instruments in a clinical setting",
} as const;

export const homeJourney: JourneyStep[] = [
  {
    id: "book",
    step: 1,
    title: "Book an Appointment",
    description: "Request a visit online and our team will confirm timing.",
    icon: "calendar",
    imageSrc: "/images/journey/book-v2.jpg",
    imageAlt: "Illustrative booking desk scene for requesting a dental appointment",
  },
  {
    id: "visit",
    step: 2,
    title: "Visit the Clinic",
    description: "Arrive for a calm check-in and welcome briefing.",
    icon: "map",
    imageSrc: "/images/journey/visit-v2.jpg",
    imageAlt: "Illustrative clinic reception welcome scene",
  },
  {
    id: "assess",
    step: 3,
    title: "Consultation and Assessment",
    description: "A thorough review of your oral health and goals.",
    icon: "stethoscope",
    imageSrc: "/images/journey/assess-v2.jpg",
    imageAlt: "Illustrative dental consultation and assessment scene",
  },
  {
    id: "plan",
    step: 4,
    title: "Personalized Treatment Plan",
    description: "Clear options with sequencing and expected visit flow.",
    icon: "file",
    imageSrc: "/images/journey/plan-v2.jpg",
    imageAlt: "Illustrative treatment planning discussion scene",
  },
  {
    id: "care",
    step: 5,
    title: "Treatment and Follow-up",
    description: "Care delivered with aftercare guidance and review visits.",
    icon: "sparkles",
    imageSrc: "/images/journey/care-v2.jpg",
    imageAlt: "Illustrative dental treatment and follow-up care scene",
  },
];

export const homeFaqs: HomeFaq[] = [
  {
    id: "booking",
    question: "How do I book an appointment?",
    answer:
      "Use the Book Appointment page to submit a request. Clinic staff will confirm availability. Online booking confirmation workflows are pending integration.",
  },
  {
    id: "first-visit",
    question: "What happens on a first dental visit?",
    answer:
      "Expect a consultation, clinical assessment and a discussion of recommended next steps. Bring prior records if available.",
  },
  {
    id: "checkups",
    question: "How often should I schedule dental checkups?",
    answer:
      "Many patients benefit from routine reviews every six months, but your dentist will advise based on your oral health needs.",
  },
  {
    id: "consultations",
    question: "Are treatment consultations explained clearly?",
    answer:
      "Yes. We focus on transparent options, sequencing and aftercare so you can make an informed decision.",
  },
  {
    id: "payment",
    question: "Do you accept insurance or payment plans?",
    answer:
      "Payment and insurance details will be published after clinic confirmation. Contact the clinic for the latest guidance.",
  },
  {
    id: "hours",
    question: "What are the clinic timings?",
    answer: `${brandConfig.hours.display}. ${brandConfig.hours.note}`,
  },
  {
    id: "emergency",
    question: "How do I reach the clinic for urgent concerns?",
    answer:
      "Use the published phone number during clinic hours. Emergency availability policies will be confirmed by the clinic before launch.",
  },
];

export const homeAppointmentBanner = {
  title: "Ready for a calmer dental visit?",
  description:
    "Request an appointment and our team will help you plan the right next step.",
  primary: {
    label: brandConfig.cta.primary,
    href: routes.bookAppointment,
  },
  secondary: {
    label: "Contact Clinic",
    href: routes.contactUs,
  },
} as const;
