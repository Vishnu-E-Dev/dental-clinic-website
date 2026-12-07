import { brandConfig } from "@/config/brand";
import { routes } from "@/config/routes";
import type { FaqItem } from "@/components/common/faq-accordion";

/**
 * Patient Information & FAQs — demonstration placeholders.
 * Clinical guidance must be reviewed by a qualified dental professional before launch.
 * Payment / insurance policies remain provisional until clinic confirmation.
 */

export const patientInfoSectionIds = {
  storiesFeedback: "stories-feedback",
  resources: "patient-resources",
  firstVisit: "first-visit",
  appointmentGuidelines: "appointment-guidelines",
  paymentOptions: "payment-options",
  insuranceInformation: "insurance-information",
  careGuide: "care-guide",
  preTreatment: "pre-treatment",
  postTreatment: "post-treatment",
  faqs: "faqs",
  downloads: "patient-downloads",
} as const;

export type PatientInfoSectionId =
  (typeof patientInfoSectionIds)[keyof typeof patientInfoSectionIds];

export const patientInfoHero = {
  eyebrow: "Patient Corner",
  title: "Patient Corner",
  headline: "Clear guidance for calmer dental visits.",
  description:
    "Visit steps, appointment tips, payment notes, care guidance and FAQs — kept short and easy to scan.",
  primaryCta: {
    label: brandConfig.cta.primary,
    href: routes.bookAppointment,
  },
  secondaryCta: {
    label: "Contact Clinic",
    href: routes.contactUs,
  },
  image: {
    src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1800&q=85",
    alt: "Demonstration photograph of a calm dental consultation visit",
  },
  supportingImage: {
    src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1000&q=85",
    alt: "Demonstration photograph of a welcoming dental clinic environment",
  },
  note: "Demonstration guidance · Confirm details with the clinic before your visit",
  breadcrumbs: [
    { label: "Home", href: routes.home },
    { label: "Patient Corner" },
  ],
} as const;

/** Sticky in-page navigation for the consolidated Patient Corner page */
export const patientCornerNavItems = [
  {
    id: "first-visit",
    label: "First Visit",
    href: `#${patientInfoSectionIds.firstVisit}`,
  },
  {
    id: "appointment-guidelines",
    label: "Appointments",
    href: `#${patientInfoSectionIds.appointmentGuidelines}`,
  },
  {
    id: "payment-options",
    label: "Payment",
    href: `#${patientInfoSectionIds.paymentOptions}`,
  },
  {
    id: "care-guide",
    label: "Care Guide",
    href: `#${patientInfoSectionIds.careGuide}`,
  },
  {
    id: "faqs",
    label: "FAQs",
    href: `#${patientInfoSectionIds.faqs}`,
  },
] as const;

export const patientResources = [
  {
    id: "stories-feedback",
    label: "Stories & Feedback",
    description: "Approved patient feedback for design review",
    href: `#${patientInfoSectionIds.storiesFeedback}`,
    icon: "quote" as const,
  },
  {
    id: "first-visit",
    label: "Your First Visit",
    description: "Step-by-step journey from booking to follow-up",
    href: `#${patientInfoSectionIds.firstVisit}`,
    icon: "sparkles" as const,
  },
  {
    id: "appointment-guidelines",
    label: "Appointment Guidelines",
    description: "Arrival, documents, cancellations and timing",
    href: `#${patientInfoSectionIds.appointmentGuidelines}`,
    icon: "calendar" as const,
  },
  {
    id: "payment-options",
    label: "Payment Options",
    description: "How fees and estimates are discussed",
    href: `#${patientInfoSectionIds.paymentOptions}`,
    icon: "wallet" as const,
  },
  {
    id: "insurance-information",
    label: "Insurance Information",
    description: "Coverage questions pending clinic confirmation",
    href: `#${patientInfoSectionIds.insuranceInformation}`,
    icon: "shield" as const,
  },
  {
    id: "pre-treatment",
    label: "Pre-Treatment Instructions",
    description: "Preparation notes by treatment pathway",
    href: `#${patientInfoSectionIds.preTreatment}`,
    icon: "clipboard" as const,
  },
  {
    id: "post-treatment",
    label: "Post-Treatment Care",
    description: "Aftercare guidance and follow-up timing",
    href: `#${patientInfoSectionIds.postTreatment}`,
    icon: "heart" as const,
  },
  {
    id: "faqs",
    label: "Frequently Asked Questions",
    description: "Searchable answers across visit topics",
    href: `#${patientInfoSectionIds.faqs}`,
    icon: "help" as const,
  },
] as const;

export const patientFirstVisit = {
  eyebrow: "Your first visit",
  title: "Four calm steps from booking to follow-up.",
  description:
    "A short demonstration pathway for what a first visit may look like.",
  disclaimer:
    "Illustrative journey only — confirm workflows with the clinic.",
  steps: [
    {
      id: "book",
      step: 1,
      title: "Book a visit",
      description:
        "Request a consultation online or by phone. The team confirms a suitable slot.",
      imageSrc: "/images/journey/book-v2.jpg",
      imageAlt: "Illustrative booking scene for requesting a dental appointment",
    },
    {
      id: "arrive",
      step: 2,
      title: "Arrive prepared",
      description:
        "Bring ID, medication notes and prior records so registration stays quick and clear.",
      imageSrc: "/images/journey/visit-v2.jpg",
      imageAlt: "Illustrative clinic reception and registration scene",
    },
    {
      id: "consult",
      step: 3,
      title: "Consult & plan",
      description:
        "Discuss concerns, complete assessment and review options before elective care begins.",
      imageSrc: "/images/journey/plan-v2.jpg",
      imageAlt: "Illustrative treatment planning discussion",
    },
    {
      id: "follow-up",
      step: 4,
      title: "Follow-up care",
      description:
        "Leave with aftercare guidance and the right review timing for your pathway.",
      imageSrc: "/images/journey/care-v2.jpg",
      imageAlt: "Illustrative dental follow-up care scene",
    },
  ],
} as const;

export const patientAppointmentGuidelines = {
  eyebrow: "Appointment guidelines",
  title: "Simple details that keep every visit smooth.",
  description:
    "Booking, documents and timing notes — provisional until clinic policies are confirmed.",
  cards: [
    {
      id: "booking",
      title: "Booking & arrival",
      icon: "calendar" as const,
      points: [
        "Request a visit online or by phone, then arrive 10–15 minutes early.",
        "Share preferred dates, concerns and updated contact details.",
      ],
    },
    {
      id: "documents",
      title: "What to bring",
      icon: "file" as const,
      points: [
        "ID, medication list and prior dental records if available.",
        "Referral notes or radiographs that support your consultation.",
      ],
    },
    {
      id: "cancellation",
      title: "Cancel or reschedule",
      icon: "refresh" as const,
      points: [
        "Tell the clinic as early as possible if plans change.",
        "Share alternate dates so the team can rebook efficiently.",
      ],
    },
  ],
} as const;

export const patientPaymentInsurance = {
  eyebrow: "Payment & insurance",
  title: "Transparent conversations about fees, once options are confirmed.",
  description:
    "Only clinic-confirmed payment and insurance options will be listed here. No methods are published as accepted until verification is complete.",
  statusNote:
    "Payment methods, insurance partners, EMI and installment plans are pending clinic confirmation and are not displayed as available options.",
  estimation: {
    title: "Treatment cost estimation",
    description:
      "After clinical assessment, the team discusses recommended pathways, sequencing and provisional fee ranges. Written estimates and confirmation workflows will replace this placeholder process.",
    steps: [
      "Consultation and diagnosis",
      "Discussed treatment options",
      "Provisional estimate shared",
      "Plan confirmed before elective care",
    ],
  },
  insurance: {
    title: "Dental insurance information",
    description:
      "Insurance acceptance, claim support and documentation requirements will be published only after the clinic confirms participating providers and processes.",
    points: [
      "Bring your insurance card or policy details if you already have coverage.",
      "Ask the front desk which documents are required for claim assistance.",
      "Coverage decisions remain with the insurer — the clinic can help clarify procedure codes once confirmed.",
    ],
  },
  paymentFaqs: [
    {
      id: "pay-methods",
      question: "Which payment methods does the clinic accept?",
      answer:
        "Accepted methods will appear on this page only after clinic confirmation. Please contact the clinic for the latest guidance.",
    },
    {
      id: "pay-emi",
      question: "Are EMI or installment plans available?",
      answer:
        "EMI and installment availability is not confirmed. Do not assume financing options until the clinic publishes verified details.",
    },
    {
      id: "pay-estimate",
      question: "When will I receive a cost estimate?",
      answer:
        "Estimates are typically discussed after examination and treatment planning. Final estimate workflows remain provisional until clinic confirmation.",
    },
    {
      id: "pay-insurance",
      question: "Can I use dental insurance?",
      answer:
        "Insurance participation is pending confirmation. Contact the clinic with your policy details for current advice.",
    },
  ] satisfies FaqItem[],
} as const;

export const patientPreTreatment = {
  eyebrow: "Pre-treatment instructions",
  title: "Prepare thoughtfully for the treatment ahead.",
  description:
    "Treatment-specific preparation notes for demonstration only. A qualified dental professional must review every instruction before production launch.",
  clinicalReviewNote:
    "Clinically reviewed instructions required before launch. Current copy is illustrative placeholder content.",
  treatments: [
    {
      id: "general-dentistry",
      label: "General Dentistry",
      summary: "Routine examinations, cleaning visits and restorative care preparation.",
      imageSrc:
        "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Demonstration dental treatment room for general dentistry",
      instructions: [
        "Brush and floss before your appointment unless advised otherwise.",
        "Share recent symptoms, sensitivities or bite changes at check-in.",
        "Bring a list of medications and any prior radiographs if available.",
        "Eat normally unless your clinician provides fasting guidance for a specific procedure.",
      ],
    },
    {
      id: "dental-implants",
      label: "Dental Implants",
      summary: "Planning visits and surgical preparation for implant pathways.",
      imageSrc:
        "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Demonstration photograph related to implant dentistry planning",
      instructions: [
        "Complete requested medical history and imaging appointments beforehand.",
        "Follow any medication, fasting or escort instructions provided for surgical visits.",
        "Arrange transport if sedation or surgical protocols are planned.",
        "Disclose blood-thinning medicines and systemic conditions in advance.",
      ],
    },
    {
      id: "root-canal",
      label: "Root Canal Treatment",
      summary: "Preparation for endodontic assessment and treatment visits.",
      imageSrc:
        "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Demonstration clinical setting for root canal treatment discussion",
      instructions: [
        "Take prescribed medications exactly as directed before the visit.",
        "Note pain patterns, swelling or temperature sensitivity for the consultation.",
        "Avoid delaying urgent symptoms — contact the clinic if discomfort escalates.",
        "Plan a softer meal schedule after longer treatment appointments when advised.",
      ],
    },
    {
      id: "clear-aligners",
      label: "Clear Aligners",
      summary: "Records, scanning and aligner start-visit preparation.",
      imageSrc:
        "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Demonstration patient smile relevant to clear aligner care",
      instructions: [
        "Arrive with clean teeth for scanning and photographic records.",
        "Discuss orthodontic goals, retention expectations and wear-time commitment.",
        "Share prior orthodontic history or existing retainers with the clinician.",
        "Clarify attachment, IPR or refinement visit expectations during planning.",
      ],
    },
    {
      id: "teeth-whitening",
      label: "Teeth Whitening",
      summary: "Shade goals and comfort guidance before whitening visits.",
      imageSrc:
        "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Demonstration photograph suggesting cosmetic whitening consultation",
      instructions: [
        "Complete a dental exam so cavities or gum concerns are addressed first.",
        "Avoid strongly pigmented foods immediately before professional whitening if advised.",
        "Mention existing sensitivity so the team can plan comfort measures.",
        "Clarify take-home versus in-clinic protocols during consultation.",
      ],
    },
    {
      id: "oral-surgery",
      label: "Oral Surgery",
      summary: "Surgical visit preparation and recovery planning notes.",
      imageSrc:
        "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Demonstration modern dental clinic environment for oral surgery visits",
      instructions: [
        "Follow fasting, medication and escort instructions specific to your procedure.",
        "Wear comfortable clothing and avoid contact lenses if sedation is planned.",
        "Arrange post-visit rest time and soft-food options in advance.",
        "Confirm emergency contact details and after-hours guidance with the clinic.",
      ],
    },
  ],
} as const;

export const patientPostTreatment = {
  eyebrow: "Post-treatment care",
  title: "Aftercare that protects comfort and healing.",
  description:
    "Interactive aftercare topics for demonstration. Downloadable guides are provisional and require clinical review before launch.",
  clinicalReviewNote:
    "All aftercare instructions must be clinically reviewed before production use.",
  topics: [
    {
      id: "oral-hygiene",
      label: "General oral hygiene",
      summary: "Daily habits that support healing and long-term oral health.",
      imageSrc: "/images/journey/care-v2.jpg",
      imageAlt: "Illustrative scene supporting oral hygiene and follow-up care",
      instructions: [
        "Brush gently twice daily with a soft toothbrush unless advised otherwise.",
        "Clean between teeth daily with floss or interdental aids as recommended.",
        "Limit frequent sugary snacks and acidic drinks during recovery windows.",
        "Attend scheduled hygiene and review visits to monitor progress.",
      ],
      guideHref: "/downloads/dental-hygiene-guide.html",
    },
    {
      id: "implant-aftercare",
      label: "Dental implant aftercare",
      summary: "Comfort, cleaning and review timing after implant procedures.",
      imageSrc: "/images/journey/plan-v2.jpg",
      imageAlt: "Illustrative planning and aftercare discussion scene",
      instructions: [
        "Follow prescribed medicines and cold-compress guidance if provided.",
        "Maintain gentle cleaning around surgical sites as demonstrated.",
        "Avoid smoking and strenuous activity during the advised healing period.",
        "Contact the clinic promptly for increasing pain, swelling or mobility concerns.",
      ],
      guideHref: "/downloads/post-treatment-care-guide.html",
    },
    {
      id: "rct-aftercare",
      label: "Root canal aftercare",
      summary: "Short-term comfort tips after endodontic visits.",
      imageSrc: "/images/journey/assess-v2.jpg",
      imageAlt: "Illustrative assessment scene related to root canal aftercare",
      instructions: [
        "Expect temporary tenderness; use prescribed or recommended pain relief.",
        "Avoid chewing hard foods on the treated side until restored as advised.",
        "Complete the definitive restoration appointment to protect the tooth.",
        "Seek review if swelling, fever or severe pain develops.",
      ],
      guideHref: "/downloads/post-treatment-care-guide.html",
    },
    {
      id: "extraction-aftercare",
      label: "Tooth extraction aftercare",
      summary: "Socket care and activity guidance after extractions.",
      imageSrc: "/images/journey/care-v2.jpg",
      imageAlt: "Illustrative follow-up care scene after dental treatment",
      instructions: [
        "Bite on gauze as instructed and avoid disturbing the clot.",
        "Skip rinsing, straws and vigorous spitting for the advised period.",
        "Choose soft, cool foods and stay hydrated without hot drinks initially.",
        "Call the clinic for persistent bleeding, marked swelling or difficulty breathing.",
      ],
      guideHref: "/downloads/post-treatment-care-guide.html",
    },
    {
      id: "whitening-aftercare",
      label: "Teeth whitening aftercare",
      summary: "Shade maintenance and sensitivity management after whitening.",
      imageSrc: "/images/smile-gallery/whitening-after-v9.jpg",
      imageAlt: "Demonstration smile photography related to whitening aftercare",
      instructions: [
        "Avoid strongly pigmented foods and drinks during the advised window.",
        "Use sensitivity toothpaste if recommended by your clinician.",
        "Maintain excellent hygiene to support longer-lasting shade results.",
        "Schedule reviews before repeating whitening protocols.",
      ],
      guideHref: "/downloads/post-treatment-care-guide.html",
    },
    {
      id: "aligner-maintenance",
      label: "Clear aligner maintenance",
      summary: "Wear-time, cleaning and retainer habits for aligner care.",
      imageSrc: "/images/smile-gallery/aligners-after-v3.jpg",
      imageAlt: "Demonstration smile photography related to aligner maintenance",
      instructions: [
        "Wear aligners for the daily hours prescribed by your clinician.",
        "Remove trays for meals and clean teeth before reinserting.",
        "Clean aligners with approved methods — avoid hot water that can warp trays.",
        "Use retainers as directed after active treatment to protect results.",
      ],
      guideHref: "/downloads/post-treatment-care-guide.html",
    },
    {
      id: "follow-up",
      label: "Follow-up appointments",
      summary: "Why review visits matter across treatment pathways.",
      imageSrc: "/images/journey/book-v2.jpg",
      imageAlt: "Illustrative booking scene for scheduling follow-up appointments",
      instructions: [
        "Keep review visits even when you feel comfortable.",
        "Bring questions about healing, oral care products or next steps.",
        "Share any new symptoms between visits by contacting the clinic.",
        "Confirm future preventive intervals with your clinician.",
      ],
      guideHref: "/downloads/first-visit-guide.html",
    },
  ],
} as const;

export const patientCareGuide = {
  eyebrow: "Care guide",
  title: "Prepare before treatment. Recover with clarity.",
  description:
    "Short preparation and aftercare notes by pathway. Clinical review required before launch.",
  modes: [
    {
      id: "pre",
      label: "Before treatment",
      items: [
        {
          id: "general-dentistry",
          title: "General dentistry",
          summary: "Routine exams, cleaning and restorative visits.",
          instructions: [
            "Brush and floss before your appointment unless advised otherwise.",
            "Share recent symptoms or bite changes at check-in.",
            "Bring medications and prior radiographs if available.",
          ],
        },
        {
          id: "dental-implants",
          title: "Dental implants",
          summary: "Planning and surgical preparation notes.",
          instructions: [
            "Complete requested history and imaging beforehand.",
            "Follow fasting, medication or escort instructions if given.",
            "Disclose blood thinners and systemic conditions early.",
          ],
        },
        {
          id: "clear-aligners",
          title: "Clear aligners",
          summary: "Scanning and start-visit preparation.",
          instructions: [
            "Arrive with clean teeth for records and scans.",
            "Discuss wear-time and retention expectations.",
            "Share prior orthodontic history with your clinician.",
          ],
        },
      ],
    },
    {
      id: "post",
      label: "After treatment",
      items: [
        {
          id: "oral-hygiene",
          title: "Oral hygiene",
          summary: "Daily habits that support healing.",
          instructions: [
            "Brush gently twice daily with a soft brush.",
            "Clean between teeth as recommended.",
            "Keep review visits to monitor progress.",
          ],
        },
        {
          id: "extraction-aftercare",
          title: "Extraction aftercare",
          summary: "Socket care and activity guidance.",
          instructions: [
            "Bite on gauze as instructed and protect the clot.",
            "Skip straws and vigorous rinsing for the advised period.",
            "Call the clinic for persistent bleeding or marked swelling.",
          ],
        },
        {
          id: "aligner-maintenance",
          title: "Aligner maintenance",
          summary: "Wear-time and cleaning habits.",
          instructions: [
            "Wear trays for the daily hours prescribed.",
            "Remove for meals and clean teeth before reinserting.",
            "Use retainers as directed after active treatment.",
          ],
        },
      ],
    },
  ],
} as const;

export type PatientFaqCategory =
  | "general"
  | "appointments"
  | "treatments"
  | "payment"
  | "aftercare";

export const patientFaqCategories: {
  id: PatientFaqCategory | "all";
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "general", label: "General Questions" },
  { id: "appointments", label: "Appointments" },
  { id: "treatments", label: "Dental Treatments" },
  { id: "payment", label: "Payment & Insurance" },
  { id: "aftercare", label: "Treatment Aftercare" },
];

export type PatientFaq = FaqItem & {
  category: PatientFaqCategory;
};

export const patientFaqs: PatientFaq[] = [
  {
    id: "faq-general-1",
    category: "general",
    question: "Is this website content final clinic policy?",
    answer:
      "No. Guidance here is demonstration content pending clinic confirmation and clinical review.",
  },
  {
    id: "faq-general-2",
    category: "general",
    question: "Where is the clinic located?",
    answer: `${brandConfig.contact.addressLine1}, ${brandConfig.contact.addressLine2}. Address details are temporary placeholders.`,
  },
  {
    id: "faq-appt-1",
    category: "appointments",
    question: "How do I book an appointment?",
    answer:
      "Use Book Appointment to submit a request. The clinic confirms availability.",
  },
  {
    id: "faq-appt-2",
    category: "appointments",
    question: "What should I bring to my first visit?",
    answer:
      "Bring ID, a medication list, prior dental records if available, and notes about your goals.",
  },
  {
    id: "faq-tx-1",
    category: "treatments",
    question: "Will I receive a treatment plan before care begins?",
    answer:
      "Yes. After assessment, clinicians discuss options, sequencing and visit flow before elective treatment.",
  },
  {
    id: "faq-tx-2",
    category: "treatments",
    question: "Do you offer implants and clear aligners?",
    answer:
      "Those pathways appear in the demonstration catalogue. Confirm suitability during consultation.",
  },
  {
    id: "faq-pay-1",
    category: "payment",
    question: "Which payment methods are accepted?",
    answer:
      "Accepted methods will be listed only after clinic confirmation. Contact the clinic for current guidance.",
  },
  {
    id: "faq-after-1",
    category: "aftercare",
    question: "Where can I find aftercare instructions?",
    answer:
      "See the Care Guide section on this page. Instructions require clinical review before launch.",
  },
];

export const patientDownloads = {
  eyebrow: "Patient downloads",
  title: "Guides and forms for a more prepared visit.",
  description:
    "Downloadable resources for demonstration use. Replace with clinic-approved PDFs and registration documents before launch.",
  note: "Documents are provisional placeholders. Clinical content requires professional review.",
  items: [
    {
      id: "first-visit-guide",
      title: "First Visit Guide",
      description: "What to expect from booking through follow-up care.",
      fileName: "first-visit-guide.html",
      href: "/downloads/first-visit-guide.html",
      type: "Guide",
    },
    {
      id: "registration-form",
      title: "Patient Registration Form",
      description: "Printable registration fields for demonstration check-in.",
      fileName: "patient-registration-form.html",
      href: "/downloads/patient-registration-form.html",
      type: "Form",
    },
    {
      id: "pre-treatment",
      title: "Pre-Treatment Guidelines",
      description: "Preparation notes across common treatment pathways.",
      fileName: "pre-treatment-guidelines.html",
      href: "/downloads/pre-treatment-guidelines.html",
      type: "Guide",
    },
    {
      id: "post-treatment",
      title: "Post-Treatment Care Guide",
      description: "Aftercare topics for comfort and healing support.",
      fileName: "post-treatment-care-guide.html",
      href: "/downloads/post-treatment-care-guide.html",
      type: "Guide",
    },
    {
      id: "hygiene",
      title: "Dental Hygiene Guide",
      description: "Daily oral hygiene habits for lasting oral health.",
      fileName: "dental-hygiene-guide.html",
      href: "/downloads/dental-hygiene-guide.html",
      type: "Guide",
    },
  ],
} as const;

export const patientInfoCta = {
  eyebrow: "Begin your visit",
  title: "Your healthier smile begins with a conversation.",
  description:
    "Book a calm consultation or contact the clinic to plan your next step.",
  primary: {
    label: brandConfig.cta.primary,
    href: routes.bookAppointment,
  },
  secondary: {
    label: "Contact Clinic",
    href: routes.contactUs,
  },
  backgroundImage: {
    src: "/images/smile-gallery/cta-parallax-smile.webp",
    alt: "Close-up of a bright natural smile with soft cinematic lighting",
  },
} as const;
