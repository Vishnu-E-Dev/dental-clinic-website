import { routes } from "@/config/routes";
import { brandConfig } from "@/config/brand";

/**
 * About Us page content — demonstration placeholders pending clinic confirmation.
 */
export const aboutHero = {
  eyebrow: "About our clinic",
  title: brandConfig.shortName,
  headline: "A calmer standard of specialist dental care.",
  description:
    "Demonstration overview of our clinic story, clinical philosophy and patient experience. Replace with verified clinic narratives before launch.",
  primaryCta: {
    label: brandConfig.cta.primary,
    href: routes.bookAppointment,
  },
  secondaryCta: {
    label: "Meet our doctors",
    href: routes.doctors,
  },
  image: {
    src: "/images/about/hero-primary.webp",
    alt: "Premium modern dental clinic operatory with soft bluish clinical lighting",
  },
  supportingImage: {
    src: "/images/about/hero-secondary.webp",
    alt: "Dentist reviewing a digital dental scan with a patient during consultation",
  },
  detailImage: {
    src: "/images/about/hero-tech.webp",
    alt: "Close-up of advanced dental technology instruments on a soft blue clinical surface",
  },
  highlights: [
    {
      label: "Specialist-led care",
      note: "Multidisciplinary pathways",
    },
    {
      label: "Digital diagnostics",
      note: "Clearer treatment planning",
    },
    {
      label: "Comfort-first visits",
      note: "Unhurried consultations",
    },
  ],
} as const;

export const aboutStory = {
  eyebrow: "Our story",
  title: "Built around unhurried consultations and clear clinical planning.",
  lead: "DentalCare Clinic began as a demonstration narrative for a specialist-led practice focused on calm chairside communication and transparent treatment pathways.",
  body: "From the first visit through follow-up care, our provisional story emphasizes careful diagnostics, gentle pacing and a quieter clinical environment. Final founding details, milestones and verified histories will replace this content after clinic review.",
  milestones: [
    {
      year: "01",
      title: "Clinic foundation",
      description:
        "Placeholder founding chapter describing the clinic’s early focus on comfort-led dentistry.",
    },
    {
      year: "02",
      title: "Specialist pathways",
      description:
        "Demonstration expansion into cosmetic, implant and orthodontic care pathways.",
    },
    {
      year: "03",
      title: "Digital diagnostics",
      description:
        "Provisional introduction of imaging and scanning tools for clearer patient conversations.",
    },
    {
      year: "04",
      title: "Patient-first experience",
      description:
        "Ongoing refinement of visit flow, aftercare guidance and calm clinical spaces.",
    },
  ],
  image: {
    src: "/images/about/story-primary.webp",
    alt: "Premium dental clinic consultation suite with soft bluish daylight and calm seating",
  },
  secondaryImage: {
    src: "/images/about/story-secondary.webp",
    alt: "Dental clinicians reviewing digital dental imaging together in a modern clinic",
  },
} as const;

export const aboutParallaxBand = {
  title: "A calmer way to care for your smile",
  description:
    "Thoughtful consultations, clear treatment plans and modern clinical tools — so every visit feels steady, personal and easy to understand.",
  image: {
    src: "/images/about/parallax-clinic.webp",
    alt: "Modern dental clinic treatment room with soft clinical lighting and an empty dental chair",
  },
} as const;

export const aboutMissionVision = {
  mission: {
    title: "Mission",
    description:
      "Deliver specialist dental care with clarity, comfort and clinical discipline — so every patient understands the plan before treatment begins.",
  },
  vision: {
    title: "Vision",
    description:
      "Become a trusted demonstration of calm, modern dentistry where advanced planning tools support more confident patient decisions.",
  },
  values: [
    {
      id: "clarity",
      title: "Clinical clarity",
      description:
        "Options explained with timing, sequencing and expected visit flow.",
    },
    {
      id: "comfort",
      title: "Comfort first",
      description:
        "Softer lighting, paced appointments and gentle chairside updates.",
    },
    {
      id: "precision",
      title: "Precise planning",
      description:
        "Diagnostics and digital tools that support careful treatment design.",
    },
    {
      id: "integrity",
      title: "Transparent guidance",
      description:
        "Honest conversations about outcomes, aftercare and realistic expectations.",
    },
  ],
} as const;

export const aboutFacilities = {
  eyebrow: "Clinic facilities",
  title: "Spaces designed for quieter visits and clearer conversations.",
  description:
    "Calm consultation rooms, prepared treatment chairsides and dedicated hygiene zones — shaped for clearer planning and steadier visits.",
  features: [
    {
      id: "consult",
      title: "Consultation suites",
      label: "Signature space",
      description:
        "Private discussion rooms for unhurried treatment planning conversations.",
      highlights: ["Private seating", "Soft daylight", "Plan review"],
      image: {
        src: "/images/about/facility-consult.webp",
        alt: "Premium dental clinic consultation suite with soft bluish daylight and calm seating",
      },
    },
    {
      id: "operatory",
      title: "Treatment operatories",
      label: "Clinical care",
      description:
        "Prepared chairsides with soft lighting and organized instrument flow.",
      highlights: ["Soft lighting", "Digital chairside", "Quiet flow"],
      image: {
        src: "/images/about/facility-operatory.webp",
        alt: "Premium modern dental operatory with soft clinical lighting and a prepared treatment chair",
      },
    },
    {
      id: "sterile",
      title: "Sterilization zone",
      label: "Hygiene focus",
      description:
        "Dedicated reprocessing areas supporting instrument readiness protocols.",
      highlights: ["Sterile trays", "Organized storage", "Clear protocols"],
      image: {
        src: "/images/about/facility-sterile-v3.webp",
        alt: "Premium dental hygiene preparation area with organized sterile instrument trays and glass storage cabinets",
      },
    },
  ],
} as const;

export const aboutTechnology = {
  eyebrow: "Advanced technology",
  title: "Tools that make treatment plans easier to understand.",
  description:
    "Digital imaging, scanning and planning tools that help patients see the path clearly — before treatment begins.",
  items: [
    {
      id: "imaging",
      title: "Digital dental imaging",
      description:
        "High-resolution imaging to support diagnosis and patient education.",
      note: "01 · Imaging",
    },
    {
      id: "scanning",
      title: "Intraoral scanning",
      description:
        "Comfortable digital impressions for restorative and aligner workflows.",
      note: "02 · Scanning",
    },
    {
      id: "planning",
      title: "Digital treatment planning",
      description:
        "Visual planning tools that help patients understand proposed care.",
      note: "03 · Planning",
    },
    {
      id: "sterilization",
      title: "Modern sterilization systems",
      description:
        "Structured reprocessing support for instrument readiness and safety.",
      note: "04 · Safety",
    },
  ],
  image: {
    src: "/images/about/tech-primary.webp",
    alt: "Premium intraoral scanner and digital 3D tooth scan display on a clinical workstation",
  },
  secondaryImage: {
    src: "/images/about/tech-secondary.webp",
    alt: "Digital dental imaging monitor showing panoramic X-ray and treatment planning software",
  },
} as const;

export const aboutExperts = {
  eyebrow: "Dental experts",
  title: "A multidisciplinary team with calm clinical manner.",
  description:
    "Placeholder profiles for interface development. Replace with verified biographies and photographs.",
  cta: {
    label: "View all doctors",
    href: routes.doctors,
  },
} as const;

export const aboutAchievements = {
  eyebrow: "Certifications & achievements",
  title: "Recognition placeholders pending clinic verification.",
  description:
    "Do not publish awards, board certifications or membership claims until documentation is confirmed.",
  stats: [
    { value: "15+", label: "Years of care focus" },
    { value: "8+", label: "Dental specialists" },
    { value: "12k+", label: "Patients guided" },
    { value: "98%", label: "Visit satisfaction" },
  ],
  items: [
    {
      title: "Clinical excellence pathway",
      description:
        "Demonstration badge representing continuous professional development commitments.",
    },
    {
      title: "Patient experience focus",
      description:
        "Placeholder recognition for calm visit design and transparent communication.",
    },
    {
      title: "Infection-control standards",
      description:
        "Provisional note on sterilization discipline pending protocol confirmation.",
    },
    {
      title: "Digital dentistry readiness",
      description:
        "Illustrative acknowledgement of imaging and scanning workflow maturity.",
    },
  ],
} as const;

export const aboutCta = {
  eyebrow: "Book a visit",
  title: "Ready to experience a calmer dental consultation?",
  description:
    "Request an appointment and our team will help you plan the right next step for your smile goals.",
  primary: {
    label: brandConfig.cta.primary,
    href: routes.bookAppointment,
  },
  secondary: {
    label: "Contact the clinic",
    href: routes.contactUs,
  },
  backgroundImage: {
    src: "/images/about/parallax-cta.webp",
    alt: "Dentist reviewing digital dental imaging with a patient in a modern clinic treatment room",
  },
} as const;
