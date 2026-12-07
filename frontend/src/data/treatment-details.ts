import type { TreatmentDetail } from "@/types/treatment";

/**
 * Rich treatment detail content for /dental-services/[slug].
 * Placeholder clinical copy and illustrative imagery — replace after clinic approval.
 */

const note =
  "Demonstration clinical guidance only. Confirm protocols with the clinic before publishing.";

export const treatmentDetails: TreatmentDetail[] = [
  {
    slug: "general-dentistry",
    name: "General Dentistry",
    eyebrow: "Everyday oral care",
    headline: "Calm check-ups, clear findings and practical next steps.",
    shortDescription: "Routine check-ups, fillings and everyday oral care.",
    overview:
      "General dentistry is the foundation of long-term oral health. Our demonstration pathway focuses on unhurried examinations, early detection and straightforward restorative care when needed.",
    overviewPoints: [
      "Comprehensive oral examinations with clear explanations",
      "Fillings and everyday restorative support",
      "Hygiene guidance tailored to your routine",
      note,
    ],
    audienceTitle: "Who needs general dentistry?",
    audienceIntro:
      "Most patients benefit from regular general dental visits. Consider this pathway if you need:",
    audience: [
      "Routine check-ups and oral health reviews",
      "Support for cavities, sensitivity or worn fillings",
      "A first visit to establish a calm care baseline",
      "Guidance before starting cosmetic or specialist treatment",
    ],
    benefitsTitle: "Benefits of general dental care",
    benefits: [
      {
        title: "Early detection",
        description: "Catch concerns before they become complex pathways.",
      },
      {
        title: "Practical planning",
        description: "Understand priorities, timing and visit expectations.",
      },
      {
        title: "Comfort-led visits",
        description: "Paced consultations with clear chairside updates.",
      },
      {
        title: "Continuity of care",
        description: "A trusted starting point for specialist referrals.",
      },
    ],
    procedureTitle: "How a general dentistry visit unfolds",
    procedureIntro:
      "Illustrative steps for a typical general care appointment. Final visit flow may vary by clinical need.",
    procedureSteps: [
      {
        id: "gd-1",
        title: "Welcome & history",
        description:
          "We review your concerns, medical notes and smile goals in a calm consult setting.",
        image: {
          src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative clinic reception for a general dentistry visit",
        },
      },
      {
        id: "gd-2",
        title: "Examination & imaging",
        description:
          "A thorough oral review with imaging when helpful for clearer planning.",
        image: {
          src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative dental examination chairside setting",
        },
      },
      {
        id: "gd-3",
        title: "Findings discussion",
        description:
          "Results are explained in plain language with recommended next steps.",
        image: {
          src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative clinician discussing dental findings",
        },
      },
      {
        id: "gd-4",
        title: "Care & follow-up",
        description:
          "Same-day care where appropriate, plus a clear recall or specialist plan.",
        image: {
          src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative dental instruments prepared for care",
        },
      },
    ],
    duration: "Most check-up visits: 30–60 minutes (demonstration estimate).",
    risks: [
      "Mild temporary sensitivity after polishing or restorations",
      "Imaging or treatment recommendations may require additional visits",
      "Individual responses vary — clinical confirmation required",
    ],
    recovery: [
      "Resume normal routines immediately after most check-ups",
      "Follow hygiene guidance shared at the visit",
      "Contact the clinic if unexpected discomfort continues",
    ],
    aftercareTitle: "Post-visit care notes",
    aftercare: [
      "Brush twice daily with a soft brush and fluoride toothpaste",
      "Clean between teeth daily with floss or interdental aids",
      "Keep recommended recall intervals",
      "Share medication or health changes before future visits",
    ],
    faqs: [
      {
        id: "gd-faq-1",
        question: "How often should I schedule a check-up?",
        answer:
          "Many patients attend every six months, though timing depends on oral health needs. This is a demonstration guideline only.",
      },
      {
        id: "gd-faq-2",
        question: "Will every visit include X-rays?",
        answer:
          "Imaging is recommended when clinically useful. Your clinician will explain why a radiograph is being considered.",
      },
      {
        id: "gd-faq-3",
        question: "Can general dentistry lead to specialist care?",
        answer:
          "Yes. General visits often identify when implants, orthodontics or other pathways may help.",
      },
    ],
    relatedSlugs: [
      "preventive-dentistry",
      "teeth-whitening",
      "crowns-and-bridges",
    ],
    specialistSpecialties: ["Preventive Care", "Cosmetic Dentistry", "Endodontics"],
    heroImage: {
      src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1600&q=85",
      alt: "Illustrative general dentistry treatment room",
    },
    supportingImage: {
      src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=85",
      alt: "Illustrative clinic reception space",
    },
    ctaTitle: "Book a general dentistry consultation",
    ctaDescription:
      "Start with a calm examination and a clear plan for your oral health priorities.",
    layout: {
      hero: "split-right",
      accent: "sky",
      procedure: "rail",
      benefits: "grid",
    },
  },
  {
    slug: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    eyebrow: "Smile refinement",
    headline: "Subtle enhancements planned around facial harmony.",
    shortDescription: "Smile refinements planned around facial harmony.",
    overview:
      "Cosmetic dentistry focuses on the appearance of your smile while respecting tooth structure and long-term health. Demonstration pathways may include veneers, contouring and shade refinement.",
    overviewPoints: [
      "Smile design conversations with visual planning",
      "Shade, shape and proportion refinements",
      "Conservative options explored before irreversible steps",
      note,
    ],
    audienceTitle: "Who considers cosmetic dentistry?",
    audienceIntro: "This pathway may suit patients seeking:",
    audience: [
      "More even tooth shape or smile symmetry",
      "Refinement of chips, gaps or uneven edges",
      "A coordinated whitening and veneer plan",
      "A confidence-focused smile update with clear expectations",
    ],
    benefitsTitle: "Cosmetic care advantages",
    benefits: [
      {
        title: "Personalised aesthetics",
        description: "Plans shaped around your facial features and preferences.",
      },
      {
        title: "Visual clarity",
        description: "Preview discussions that make outcomes easier to understand.",
      },
      {
        title: "Balanced planning",
        description: "Beauty goals paired with functional oral health checks.",
      },
      {
        title: "Staged options",
        description: "Progressive refinements when a full makeover is not needed.",
      },
    ],
    procedureTitle: "Cosmetic planning pathway",
    procedureIntro:
      "Illustrative sequence for cosmetic smile refinement consultations.",
    procedureSteps: [
      {
        id: "cd-1",
        title: "Smile assessment",
        description:
          "We review photos, proportions and the details you want to refine.",
        image: {
          src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative cosmetic smile assessment setting",
        },
      },
      {
        id: "cd-2",
        title: "Design conversation",
        description:
          "Shade, shape and material options are compared with your goals.",
        image: {
          src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative modern operatory for cosmetic planning",
        },
      },
      {
        id: "cd-3",
        title: "Preparation & try-in",
        description:
          "Where indicated, provisional feedback helps confirm the direction.",
        image: {
          src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative dental tools for cosmetic preparation",
        },
      },
      {
        id: "cd-4",
        title: "Final refinement",
        description:
          "Restorations are finished and aftercare guidance is shared.",
        image: {
          src: "/images/smile-gallery/cosmetic-after-v11.jpg",
          alt: "Illustrative refined smile after cosmetic demonstration",
        },
      },
    ],
    duration: "Planning visit: ~45–75 minutes. Multi-visit pathways vary.",
    risks: [
      "Temporary sensitivity after preparation",
      "Shade matching may need refinement visits",
      "Irreversible options require informed consent",
    ],
    recovery: [
      "Soft foods if provisional restorations are in place",
      "Avoid staining habits during whitening phases",
      "Attend review visits to fine-tune comfort and bite",
    ],
    aftercareTitle: "Protecting your cosmetic result",
    aftercare: [
      "Maintain excellent daily hygiene",
      "Use a non-abrasive toothpaste unless advised otherwise",
      "Wear a night guard if recommended for grinding",
      "Schedule polish and review appointments as advised",
    ],
    faqs: [
      {
        id: "cd-faq-1",
        question: "Are veneers always required?",
        answer:
          "No. Some smiles improve with whitening, bonding or minor contouring alone.",
      },
      {
        id: "cd-faq-2",
        question: "How natural will the result look?",
        answer:
          "Planning focuses on proportion, translucency and facial harmony rather than an overly uniform look.",
      },
      {
        id: "cd-faq-3",
        question: "Can cosmetic care combine with aligners?",
        answer:
          "Often yes. Alignment first can improve the foundation for veneers or whitening.",
      },
    ],
    relatedSlugs: [
      "teeth-whitening",
      "orthodontics-clear-aligners",
      "crowns-and-bridges",
    ],
    specialistSpecialties: ["Cosmetic Dentistry", "Orthodontics", "Preventive Care"],
    beforeAfter: {
      title: "Cosmetic smile refinement preview",
      description:
        "Illustrative before-and-after comparison. Not a verified patient outcome.",
      beforeSrc: "/images/smile-gallery/cosmetic-before-v11.jpg",
      afterSrc: "/images/smile-gallery/cosmetic-after-v11.jpg",
    },
    heroImage: {
      src: "/images/smile-gallery/cosmetic-after-v11.jpg",
      alt: "Illustrative cosmetic dentistry smile portrait",
    },
    supportingImage: {
      src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1000&q=85",
      alt: "Illustrative cosmetic dental suite",
    },
    ctaTitle: "Plan a cosmetic smile consultation",
    ctaDescription:
      "Explore refinement options with clear visuals and paced recommendations.",
    layout: {
      hero: "split-left",
      accent: "soft",
      procedure: "zigzag",
      benefits: "chips",
    },
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    eyebrow: "Tooth replacement",
    headline: "Stable replacement planned with digital diagnostics.",
    shortDescription: "Tooth replacement planned with digital diagnostics.",
    overview:
      "Dental implants replace missing teeth with a planned foundation for crowns or bridges. Demonstration content emphasises diagnostics, staging and recovery clarity.",
    overviewPoints: [
      "Digital imaging to assess bone and space",
      "Single-tooth or multi-tooth replacement pathways",
      "Restorative planning for natural contour",
      note,
    ],
    audienceTitle: "Who may need dental implants?",
    audienceIntro: "Implant pathways are often considered for:",
    audience: [
      "One or more missing teeth",
      "Uncomfortable removable replacements",
      "Desire for a fixed tooth replacement option",
      "Adequate healing capacity after clinical review",
    ],
    benefitsTitle: "Why patients explore implants",
    benefits: [
      {
        title: "Fixed stability",
        description: "Supports chewing comfort without relying on neighbouring teeth alone.",
      },
      {
        title: "Natural contour",
        description: "Restorations designed to blend with your smile line.",
      },
      {
        title: "Staged clarity",
        description: "Each surgical and restorative phase is explained in advance.",
      },
      {
        title: "Long-term focus",
        description: "Planning considers hygiene access and maintenance visits.",
      },
    ],
    procedureTitle: "Implant journey overview",
    procedureIntro:
      "Illustrative implant pathway. Exact sequencing depends on clinical findings.",
    procedureSteps: [
      {
        id: "di-1",
        title: "Diagnostics",
        description:
          "Imaging and oral review confirm suitability and sequencing.",
        image: {
          src: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative diagnostic imaging environment",
        },
      },
      {
        id: "di-2",
        title: "Surgical placement",
        description:
          "The implant fixture is placed with comfort-focused chairside care.",
        image: {
          src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative dental surgical care setting",
        },
      },
      {
        id: "di-3",
        title: "Healing phase",
        description:
          "Integration time is monitored with review visits and hygiene support.",
        image: {
          src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative clinical recovery guidance setting",
        },
      },
      {
        id: "di-4",
        title: "Final restoration",
        description:
          "A custom crown or bridge restores form and function.",
        image: {
          src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative restorative dental materials",
        },
      },
    ],
    duration: "Planning to final crown often spans several months (demonstration).",
    risks: [
      "Temporary swelling or tenderness after surgery",
      "Healing timelines vary by bone quality and health factors",
      "Rarely, implants may require revision planning",
    ],
    recovery: [
      "Follow soft-food guidance during early healing",
      "Use prescribed rinses or medications as directed",
      "Attend review visits before restorative stages",
    ],
    aftercareTitle: "Caring for implant restorations",
    aftercare: [
      "Clean around implant restorations daily",
      "Use recommended interdental brushes or floss aids",
      "Avoid smoking to support healing",
      "Keep maintenance appointments for long-term checks",
    ],
    faqs: [
      {
        id: "di-faq-1",
        question: "Are implants painful?",
        answer:
          "Placement is performed with local anaesthesia. Mild post-op tenderness is common and typically manageable.",
      },
      {
        id: "di-faq-2",
        question: "How long do implants last?",
        answer:
          "With good hygiene and reviews, implants are designed as a long-term option. Longevity varies by case.",
      },
      {
        id: "di-faq-3",
        question: "Can anyone get implants?",
        answer:
          "Suitability depends on bone, gum health and medical history. Diagnostics confirm the pathway.",
      },
    ],
    relatedSlugs: ["crowns-and-bridges", "oral-surgery", "general-dentistry"],
    specialistSpecialties: ["Dental Implants", "Oral Surgery", "Cosmetic Dentistry"],
    heroImage: {
      src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1600&q=85",
      alt: "Illustrative implant planning clinical environment",
    },
    supportingImage: {
      src: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000&q=85",
      alt: "Illustrative diagnostic technology for implant planning",
    },
    ctaTitle: "Request an implant planning visit",
    ctaDescription:
      "Review imaging options and a staged replacement plan with our implant team.",
    layout: {
      hero: "split-left",
      accent: "navy",
      procedure: "cards",
      benefits: "list-panel",
    },
  },
  {
    slug: "orthodontics-clear-aligners",
    name: "Orthodontics & Clear Aligners",
    eyebrow: "Alignment pathways",
    headline: "Discreet guidance toward a calmer, more even smile.",
    shortDescription: "Alignment options for discreet, guided correction.",
    overview:
      "Orthodontic and clear aligner care gently repositions teeth over time. Demonstration pathways highlight digital scans, progressive trays and review visits.",
    overviewPoints: [
      "Crowding, spacing and bite refinement options",
      "Clear aligner or appliance pathways after assessment",
      "Progress reviews with measurable checkpoints",
      note,
    ],
    audienceTitle: "Who benefits from alignment care?",
    audienceIntro: "Consider orthodontics or aligners if you have:",
    audience: [
      "Crowded or overlapping teeth",
      "Spaces you would like to close",
      "Bite concerns affecting comfort or wear",
      "A preference for discreet correction options",
    ],
    benefitsTitle: "Alignment care benefits",
    benefits: [
      {
        title: "Improved arrangement",
        description: "A more even smile line and cleaner hygiene access.",
      },
      {
        title: "Discreet options",
        description: "Clear aligners for patients seeking a lower-profile look.",
      },
      {
        title: "Predictable pacing",
        description: "Visit schedules and tray sequences explained upfront.",
      },
      {
        title: "Cosmetic foundation",
        description: "Better alignment can support later whitening or veneers.",
      },
    ],
    procedureTitle: "Aligner & orthodontic steps",
    procedureIntro:
      "Illustrative clear-aligner focused pathway with orthodontic review points.",
    procedureSteps: [
      {
        id: "oa-1",
        title: "Scan & records",
        description:
          "Digital impressions and photos capture your starting smile.",
        image: {
          src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative orthodontic records appointment",
        },
      },
      {
        id: "oa-2",
        title: "Plan preview",
        description:
          "Proposed tooth movements are reviewed before trays are made.",
        image: {
          src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative clinician reviewing an alignment plan",
        },
      },
      {
        id: "oa-3",
        title: "Wear sequence",
        description:
          "Trays are worn as directed with periodic progress checks.",
        image: {
          src: "/images/smile-gallery/aligners-before-v3.jpg",
          alt: "Illustrative crowded smile before aligner demonstration",
        },
      },
      {
        id: "oa-4",
        title: "Retention",
        description:
          "Retainers help protect the refined alignment after active movement.",
        image: {
          src: "/images/smile-gallery/aligners-after-v3.jpg",
          alt: "Illustrative aligned smile after aligner demonstration",
        },
      },
    ],
    duration: "Often several months depending on complexity (demonstration).",
    risks: [
      "Temporary pressure when changing trays",
      "Speech adjustment in the first days of wear",
      "Results depend on consistent tray wear",
    ],
    recovery: [
      "Mild tenderness is common after tray changes",
      "Maintain excellent hygiene around attachments",
      "Contact the clinic if a tray fits poorly",
    ],
    aftercareTitle: "After active alignment",
    aftercare: [
      "Wear retainers exactly as prescribed",
      "Keep trays clean with approved methods",
      "Attend retention reviews",
      "Protect results before cosmetic finishing treatments",
    ],
    faqs: [
      {
        id: "oa-faq-1",
        question: "Are clear aligners suitable for every case?",
        answer:
          "Not always. Complex bite issues may need alternative orthodontic approaches.",
      },
      {
        id: "oa-faq-2",
        question: "How many hours should trays be worn?",
        answer:
          "Most plans recommend nearly full-day wear except during meals and cleaning. Follow your personalised instructions.",
      },
      {
        id: "oa-faq-3",
        question: "Will I need attachments?",
        answer:
          "Small tooth attachments are often used to guide specific movements. Your plan will confirm this.",
      },
    ],
    relatedSlugs: ["cosmetic-dentistry", "teeth-whitening", "general-dentistry"],
    specialistSpecialties: ["Orthodontics", "Cosmetic Dentistry", "Pediatric Dentistry"],
    beforeAfter: {
      title: "Clear aligner demonstration comparison",
      description:
        "Crowded teeth before and a calmer alignment after — illustrative only.",
      beforeSrc: "/images/smile-gallery/aligners-before-v3.jpg",
      afterSrc: "/images/smile-gallery/aligners-after-v3.jpg",
    },
    heroImage: {
      src: "/images/smile-gallery/aligners-after-v3.jpg",
      alt: "Illustrative aligned smile for orthodontics page",
    },
    supportingImage: {
      src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1000&q=85",
      alt: "Illustrative orthodontic consultation imagery",
    },
    ctaTitle: "Book an alignment assessment",
    ctaDescription:
      "See whether clear aligners or orthodontic care fits your smile goals.",
    layout: {
      hero: "split-right",
      accent: "ice",
      procedure: "rail",
      benefits: "grid",
    },
  },
  {
    slug: "root-canal-treatment",
    name: "Root Canal Treatment",
    eyebrow: "Tooth preservation",
    headline: "Relieve infection while protecting your natural tooth.",
    shortDescription: "Care focused on relieving infection and preserving teeth.",
    overview:
      "Root canal treatment addresses inflamed or infected pulp tissue so the natural tooth can often be retained. Demonstration copy focuses on comfort, clarity and restoration planning.",
    overviewPoints: [
      "Diagnosis of pulp infection or irreversible inflammation",
      "Cleaning and sealing of the root canal system",
      "Follow-up restoration such as a crown when indicated",
      note,
    ],
    audienceTitle: "Who may need a root canal?",
    audienceIntro: "This treatment is commonly considered for:",
    audience: [
      "Lingering toothache or thermal sensitivity",
      "Infection signs near a tooth root",
      "Deep decay approaching the pulp",
      "Trauma affecting the tooth nerve",
    ],
    benefitsTitle: "Root canal benefits",
    benefits: [
      {
        title: "Pain relief focus",
        description: "Addresses the source of pulp-related discomfort.",
      },
      {
        title: "Tooth preservation",
        description: "Helps keep your natural tooth whenever clinically suitable.",
      },
      {
        title: "Structured visits",
        description: "Cleaning, sealing and restoration stages explained clearly.",
      },
      {
        title: "Comfort planning",
        description: "Local anaesthesia and paced care support a calmer visit.",
      },
    ],
    procedureTitle: "Root canal procedure steps",
    procedureIntro:
      "Illustrative endodontic sequence. Visit count depends on infection severity.",
    procedureSteps: [
      {
        id: "rc-1",
        title: "Diagnosis",
        description:
          "Testing and imaging confirm whether pulp therapy is indicated.",
        image: {
          src: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative diagnostic review for endodontic care",
        },
      },
      {
        id: "rc-2",
        title: "Cleaning",
        description:
          "Infected pulp tissue is removed and canals are carefully disinfected.",
        image: {
          src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative chairside endodontic treatment setting",
        },
      },
      {
        id: "rc-3",
        title: "Sealing",
        description:
          "Canals are filled and sealed to support healing.",
        image: {
          src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative dental instruments for canal sealing",
        },
      },
      {
        id: "rc-4",
        title: "Restoration",
        description:
          "A durable filling or crown protects the treated tooth.",
        image: {
          src: "/images/smile-gallery/restorative-after-v11.jpg",
          alt: "Illustrative restored smile after endodontic demonstration",
        },
      },
    ],
    duration: "Often 1–2 visits; complex cases may need more (demonstration).",
    risks: [
      "Temporary bite tenderness after treatment",
      "Some teeth later require crown reinforcement",
      "Rarely, additional endodontic care may be needed",
    ],
    recovery: [
      "Mild soreness can last a few days",
      "Avoid heavy chewing on the tooth until restored",
      "Take medications only as directed",
    ],
    aftercareTitle: "After root canal care",
    aftercare: [
      "Protect the tooth until the final restoration is placed",
      "Maintain gentle but thorough hygiene",
      "Report swelling, fever or increasing pain promptly",
      "Complete the recommended crown or coverage plan",
    ],
    faqs: [
      {
        id: "rc-faq-1",
        question: "Is a root canal very painful?",
        answer:
          "Modern care uses local anaesthesia. Most patients report pressure more than sharp pain during treatment.",
      },
      {
        id: "rc-faq-2",
        question: "Will I need a crown afterward?",
        answer:
          "Many back teeth benefit from a crown for strength. Your clinician will advise based on remaining structure.",
      },
      {
        id: "rc-faq-3",
        question: "Can antibiotics alone fix the tooth?",
        answer:
          "Antibiotics may support infection control but usually do not replace the need to clean the canal system.",
      },
    ],
    relatedSlugs: ["crowns-and-bridges", "general-dentistry", "oral-surgery"],
    specialistSpecialties: ["Endodontics", "Cosmetic Dentistry", "Oral Surgery"],
    heroImage: {
      src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1600&q=85",
      alt: "Illustrative root canal treatment environment",
    },
    supportingImage: {
      src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1000&q=85",
      alt: "Illustrative endodontic instrument setup",
    },
    ctaTitle: "Book a root canal assessment",
    ctaDescription:
      "Get a clear diagnosis and a comfort-focused plan to protect your tooth.",
    layout: {
      hero: "split-right",
      accent: "clinical",
      procedure: "zigzag",
      benefits: "list-panel",
    },
  },
  {
    slug: "pediatric-dentistry",
    name: "Pediatric Dentistry",
    eyebrow: "Care for growing smiles",
    headline: "Gentle dental visits designed for children and families.",
    shortDescription: "Gentle dental care designed for children and families.",
    overview:
      "Pediatric dentistry supports healthy habits from early visits through adolescence. Demonstration pathways emphasise comfort, coaching and prevention-first care.",
    overviewPoints: [
      "Friendly introductions to the dental chair",
      "Prevention, sealants and early habit guidance",
      "Support for childhood cavities and eruption concerns",
      note,
    ],
    audienceTitle: "Who is pediatric dentistry for?",
    audienceIntro: "Families often choose pediatric-focused care for:",
    audience: [
      "A child’s first dental visits",
      "Prevention and hygiene coaching",
      "Early cavity care with a gentle approach",
      "Guidance on habits like thumb sucking or pacifier use",
    ],
    benefitsTitle: "Why families value pediatric care",
    benefits: [
      {
        title: "Comfort-first pacing",
        description: "Visits designed to reduce fear and build trust.",
      },
      {
        title: "Prevention focus",
        description: "Sealants, fluoride guidance and home-care coaching.",
      },
      {
        title: "Growth monitoring",
        description: "Watching eruption patterns and alignment development.",
      },
      {
        title: "Parent partnership",
        description: "Clear explanations parents can reinforce at home.",
      },
    ],
    procedureTitle: "A typical pediatric visit",
    procedureIntro:
      "Illustrative child-friendly appointment flow.",
    procedureSteps: [
      {
        id: "pd-1",
        title: "Warm welcome",
        description:
          "We introduce instruments gradually and set a calm visit tone.",
        image: {
          src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative welcoming clinical environment for families",
        },
      },
      {
        id: "pd-2",
        title: "Gentle exam",
        description:
          "Teeth, gums and eruption progress are reviewed with coaching language.",
        image: {
          src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative gentle pediatric dental examination setting",
        },
      },
      {
        id: "pd-3",
        title: "Prevention steps",
        description:
          "Cleaning, fluoride or sealants may be recommended as needed.",
        image: {
          src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative clinic space for preventive pediatric care",
        },
      },
      {
        id: "pd-4",
        title: "Home-care plan",
        description:
          "Parents leave with simple routines and timing for the next visit.",
        image: {
          src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative clinician explaining pediatric home care",
        },
      },
    ],
    duration: "Most visits: 30–45 minutes (demonstration estimate).",
    risks: [
      "Mild gum tenderness after cleaning",
      "Young children may need shorter, staged visits",
      "Behaviour guidance approaches vary by age",
    ],
    recovery: [
      "Normal eating usually resumes immediately",
      "Supervise brushing after fluoride when advised",
      "Celebrate the visit to reinforce positive associations",
    ],
    aftercareTitle: "Home care for growing smiles",
    aftercare: [
      "Brush twice daily with age-appropriate toothpaste amounts",
      "Help with flossing until children can manage independently",
      "Limit frequent sugary snacks and sips",
      "Keep recall visits even when no toothache is present",
    ],
    faqs: [
      {
        id: "pd-faq-1",
        question: "When should a child first see a dentist?",
        answer:
          "Many guidelines suggest a first visit by the first tooth or first birthday. Confirm timing with your clinician.",
      },
      {
        id: "pd-faq-2",
        question: "Are sealants safe?",
        answer:
          "Sealants are a common preventive option for cavity-prone grooves. Suitability is assessed individually.",
      },
      {
        id: "pd-faq-3",
        question: "What if my child is anxious?",
        answer:
          "We use gentle introductions, shorter visits when needed and parent partnership to build comfort over time.",
      },
    ],
    relatedSlugs: [
      "preventive-dentistry",
      "orthodontics-clear-aligners",
      "general-dentistry",
    ],
    specialistSpecialties: ["Pediatric Dentistry", "Preventive Care", "Orthodontics"],
    heroImage: {
      src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1600&q=85",
      alt: "Illustrative family-friendly dental care environment",
    },
    supportingImage: {
      src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=85",
      alt: "Illustrative bright clinic space for pediatric visits",
    },
    ctaTitle: "Book a pediatric dental visit",
    ctaDescription:
      "Help your child experience a calm, coaching-led introduction to dental care.",
    layout: {
      hero: "split-left",
      accent: "soft",
      procedure: "cards",
      benefits: "chips",
    },
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    eyebrow: "Shade brightening",
    headline: "Clinically supervised whitening for a fresher smile.",
    shortDescription: "Clinically supervised whitening for a brighter smile.",
    overview:
      "Professional whitening lifts natural discoloration under guided protocols. Demonstration pathways emphasise shade assessment, sensitivity planning and realistic expectations.",
    overviewPoints: [
      "In-clinic or take-home supervised options",
      "Shade recording before and after treatment",
      "Sensitivity management built into the plan",
      note,
    ],
    audienceTitle: "Who is a candidate for whitening?",
    audienceIntro: "Whitening may suit patients with:",
    audience: [
      "Yellowing from diet, age or lifestyle stains",
      "A desire for brighter enamel before events",
      "Healthy gums and stable restorations",
      "Realistic expectations about shade change limits",
    ],
    benefitsTitle: "Whitening benefits",
    benefits: [
      {
        title: "Brighter enamel",
        description: "Lift natural discoloration for a fresher smile presence.",
      },
      {
        title: "Guided safety",
        description: "Strength and timing supervised by the clinical team.",
      },
      {
        title: "Event-ready timing",
        description: "Plans can align with weddings, photos or milestones.",
      },
      {
        title: "Pairable care",
        description: "Works well after cleaning or before cosmetic finishing.",
      },
    ],
    procedureTitle: "Whitening pathway",
    procedureIntro:
      "Illustrative professional whitening sequence.",
    procedureSteps: [
      {
        id: "tw-1",
        title: "Shade review",
        description:
          "We record your starting shade and discuss realistic brightening goals.",
        image: {
          src: "/images/smile-gallery/whitening-before-v9.jpg",
          alt: "Illustrative smile before whitening demonstration",
        },
      },
      {
        id: "tw-2",
        title: "Preparation",
        description:
          "Gums are protected and the whitening protocol is selected.",
        image: {
          src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative whitening preparation chairside",
        },
      },
      {
        id: "tw-3",
        title: "Whitening session",
        description:
          "Gel application follows the supervised timing for your plan.",
        image: {
          src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative whitening materials setup",
        },
      },
      {
        id: "tw-4",
        title: "Aftercare briefing",
        description:
          "Sensitivity tips and stain-avoidance guidance protect the new shade.",
        image: {
          src: "/images/smile-gallery/whitening-after-v9.jpg",
          alt: "Illustrative brighter smile after whitening demonstration",
        },
      },
    ],
    duration: "In-clinic sessions often 60–90 minutes; take-home plans vary.",
    risks: [
      "Temporary tooth sensitivity or gum tingling",
      "Existing restorations do not whiten like natural enamel",
      "Shade rebound can occur with staining habits",
    ],
    recovery: [
      "Sensitivity usually settles within 24–48 hours",
      "Avoid strongly pigmented foods/drinks briefly after treatment",
      "Use desensitising toothpaste if recommended",
    ],
    aftercareTitle: "Keeping your brighter shade",
    aftercare: [
      "Maintain excellent daily hygiene",
      "Limit frequent coffee, tea, wine or tobacco exposure",
      "Use a straw for dark beverages when practical",
      "Ask about touch-up timing at review visits",
    ],
    faqs: [
      {
        id: "tw-faq-1",
        question: "Will whitening make teeth unnaturally white?",
        answer:
          "Plans aim for a brighter yet natural result based on your starting shade and enamel response.",
      },
      {
        id: "tw-faq-2",
        question: "Can crowns and veneers be whitened?",
        answer:
          "Restorations typically do not change shade with whitening gel. Timing of new restorations matters.",
      },
      {
        id: "tw-faq-3",
        question: "Is at-home gel as effective as in-clinic care?",
        answer:
          "Both can work when supervised. Concentration, trays and compliance influence the result.",
      },
    ],
    relatedSlugs: [
      "cosmetic-dentistry",
      "preventive-dentistry",
      "orthodontics-clear-aligners",
    ],
    specialistSpecialties: ["Cosmetic Dentistry", "Preventive Care"],
    beforeAfter: {
      title: "Teeth whitening demonstration comparison",
      description:
        "Natural discoloration before and brighter enamel after — illustrative only.",
      beforeSrc: "/images/smile-gallery/whitening-before-v9.jpg",
      afterSrc: "/images/smile-gallery/whitening-after-v9.jpg",
    },
    heroImage: {
      src: "/images/smile-gallery/whitening-after-v9.jpg",
      alt: "Illustrative bright smile for teeth whitening page",
    },
    supportingImage: {
      src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1000&q=85",
      alt: "Illustrative whitening treatment suite",
    },
    ctaTitle: "Book a whitening consultation",
    ctaDescription:
      "Review shade goals, sensitivity planning and the right whitening format for you.",
    layout: {
      hero: "split-right",
      accent: "sky",
      procedure: "rail",
      benefits: "chips",
    },
  },
  {
    slug: "crowns-and-bridges",
    name: "Crowns & Bridges",
    eyebrow: "Restorative strength",
    headline: "Rebuild form, strength and a natural-looking smile line.",
    shortDescription: "Restorations that rebuild strength and natural appearance.",
    overview:
      "Crowns and bridges restore damaged or missing teeth with carefully matched contours. Demonstration pathways cover preparation, provisional care and final fit.",
    overviewPoints: [
      "Full-coverage crowns for strengthened teeth",
      "Bridges to replace selected missing teeth",
      "Shade and contour matching for a natural blend",
      note,
    ],
    audienceTitle: "Who needs crowns or bridges?",
    audienceIntro: "These restorations are often considered when:",
    audience: [
      "A tooth is cracked, heavily filled or root-treated",
      "One or more teeth are missing in a span",
      "A previous crown needs replacement",
      "Shape and shade need restorative correction",
    ],
    benefitsTitle: "Restorative advantages",
    benefits: [
      {
        title: "Reinforced strength",
        description: "Helps protect vulnerable teeth during chewing.",
      },
      {
        title: "Natural blend",
        description: "Shade and shape planned to complement neighbouring teeth.",
      },
      {
        title: "Functional comfort",
        description: "Bite balance reviewed during try-in and delivery.",
      },
      {
        title: "Smile continuity",
        description: "Bridges can restore spaces without removable options.",
      },
    ],
    procedureTitle: "Crown & bridge pathway",
    procedureIntro:
      "Illustrative restorative sequence from preparation to delivery.",
    procedureSteps: [
      {
        id: "cb-1",
        title: "Assessment",
        description:
          "We evaluate tooth structure, bite and shade goals.",
        image: {
          src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative restorative assessment consultation",
        },
      },
      {
        id: "cb-2",
        title: "Preparation",
        description:
          "The tooth is prepared and records are taken for the laboratory.",
        image: {
          src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative crown preparation chairside",
        },
      },
      {
        id: "cb-3",
        title: "Provisional phase",
        description:
          "A temporary restoration protects the tooth while the final is crafted.",
        image: {
          src: "/images/smile-gallery/restorative-before-v11.jpg",
          alt: "Illustrative smile during restorative demonstration phase",
        },
      },
      {
        id: "cb-4",
        title: "Final delivery",
        description:
          "Fit, contact points and aesthetics are refined before cementation.",
        image: {
          src: "/images/smile-gallery/restorative-after-v11.jpg",
          alt: "Illustrative smile after crown demonstration",
        },
      },
    ],
    duration: "Often 2 visits across 1–3 weeks (demonstration estimate).",
    risks: [
      "Temporary sensitivity under provisional crowns",
      "Adjustment visits may be needed for bite comfort",
      "Bridges require excellent hygiene beneath the span",
    ],
    recovery: [
      "Avoid sticky foods with temporary restorations",
      "Expect a short adaptation period to the new contours",
      "Report rocking, roughness or bite high spots promptly",
    ],
    aftercareTitle: "Caring for crowns & bridges",
    aftercare: [
      "Brush carefully along restoration margins",
      "Use floss threaders or interdental brushes under bridges",
      "Avoid chewing ice or very hard objects",
      "Attend reviews to monitor margins and gum health",
    ],
    faqs: [
      {
        id: "cb-faq-1",
        question: "How long do crowns last?",
        answer:
          "With good care, crowns can serve for many years. Material, bite forces and hygiene influence longevity.",
      },
      {
        id: "cb-faq-2",
        question: "Is a bridge better than an implant?",
        answer:
          "Both can replace teeth. Bone health, neighbouring teeth and preferences guide the recommendation.",
      },
      {
        id: "cb-faq-3",
        question: "Will my crown match nearby teeth?",
        answer:
          "Shade matching is a key part of planning. Minor characterisation helps restorations blend naturally.",
      },
    ],
    relatedSlugs: [
      "dental-implants",
      "root-canal-treatment",
      "cosmetic-dentistry",
    ],
    specialistSpecialties: ["Cosmetic Dentistry", "Dental Implants", "Endodontics"],
    beforeAfter: {
      title: "Restorative smile demonstration",
      description:
        "Illustrative crown/bridge pathway comparison. Not a verified clinical case.",
      beforeSrc: "/images/smile-gallery/restorative-before-v11.jpg",
      afterSrc: "/images/smile-gallery/restorative-after-v11.jpg",
    },
    heroImage: {
      src: "/images/smile-gallery/restorative-after-v11.jpg",
      alt: "Illustrative restored smile for crowns and bridges",
    },
    supportingImage: {
      src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1000&q=85",
      alt: "Illustrative restorative dental materials",
    },
    ctaTitle: "Book a restorative consultation",
    ctaDescription:
      "Review whether a crown, bridge or alternative pathway best protects your smile.",
    layout: {
      hero: "split-left",
      accent: "navy",
      procedure: "cards",
      benefits: "grid",
    },
  },
  {
    slug: "oral-surgery",
    name: "Oral Surgery",
    eyebrow: "Surgical dental care",
    headline: "Careful surgical support for extractions and complex needs.",
    shortDescription: "Surgical care for extractions and complex oral needs.",
    overview:
      "Oral surgery covers extractions and selected surgical procedures with a focus on preparation, comfort and recovery guidance. Demonstration content only.",
    overviewPoints: [
      "Simple and surgical extractions",
      "Supportive procedures linked to implant pathways",
      "Clear pre-op and post-op instructions",
      note,
    ],
    audienceTitle: "Who may need oral surgery?",
    audienceIntro: "Surgical dental care may be recommended for:",
    audience: [
      "Teeth that cannot be predictably restored",
      "Impacted or difficult-to-extract teeth",
      "Preparation related to implants or orthodontics",
      "Acute infections requiring surgical drainage support",
    ],
    benefitsTitle: "Oral surgery care benefits",
    benefits: [
      {
        title: "Problem-focused relief",
        description: "Addresses teeth or tissues that are causing ongoing issues.",
      },
      {
        title: "Prepared visits",
        description: "Medical history and imaging guide a safer plan.",
      },
      {
        title: "Recovery clarity",
        description: "Written aftercare makes home healing easier to follow.",
      },
      {
        title: "Team continuity",
        description: "Surgical care connects smoothly to restorative next steps.",
      },
    ],
    procedureTitle: "Surgical visit overview",
    procedureIntro:
      "Illustrative extraction-focused pathway. Complexity varies by case.",
    procedureSteps: [
      {
        id: "os-1",
        title: "Surgical review",
        description:
          "We confirm imaging, medical notes and anaesthesia planning.",
        image: {
          src: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative surgical planning review",
        },
      },
      {
        id: "os-2",
        title: "Preparation",
        description:
          "The site is prepared with sterile protocols and local anaesthesia.",
        image: {
          src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative clinical preparation for oral surgery",
        },
      },
      {
        id: "os-3",
        title: "Procedure",
        description:
          "The surgical step is completed with ongoing comfort checks.",
        image: {
          src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative oral surgery treatment setting",
        },
      },
      {
        id: "os-4",
        title: "Recovery briefing",
        description:
          "Medications, diet and warning signs are reviewed before you leave.",
        image: {
          src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative post-surgical guidance conversation",
        },
      },
    ],
    duration: "Procedure time varies from under an hour to longer complex visits.",
    risks: [
      "Swelling, bruising or limited opening for several days",
      "Bleeding that needs pressure management",
      "Rare nerve or sinus considerations for specific sites",
    ],
    recovery: [
      "Rest and elevate the head on day one",
      "Use cold compresses as advised",
      "Stick to soft foods and avoid straws when instructed",
    ],
    aftercareTitle: "Post-surgical care instructions",
    aftercare: [
      "Bite on gauze as directed to control bleeding",
      "Do not disturb sutures or the healing socket",
      "Take prescribed medication on schedule",
      "Call the clinic for persistent bleeding, fever or severe pain",
    ],
    faqs: [
      {
        id: "os-faq-1",
        question: "Will I be awake during oral surgery?",
        answer:
          "Most demonstration pathways use local anaesthesia. Additional comfort options are discussed when appropriate.",
      },
      {
        id: "os-faq-2",
        question: "How soon can I return to work?",
        answer:
          "Many patients resume light routines in 24–72 hours, depending on the procedure and personal healing.",
      },
      {
        id: "os-faq-3",
        question: "What replaces an extracted tooth?",
        answer:
          "Options may include implants, bridges or other plans discussed before or after surgery.",
      },
    ],
    relatedSlugs: [
      "dental-implants",
      "root-canal-treatment",
      "general-dentistry",
    ],
    specialistSpecialties: ["Oral Surgery", "Dental Implants", "Endodontics"],
    heroImage: {
      src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1600&q=85",
      alt: "Illustrative oral surgery clinical environment",
    },
    supportingImage: {
      src: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000&q=85",
      alt: "Illustrative surgical planning technology",
    },
    ctaTitle: "Request an oral surgery consultation",
    ctaDescription:
      "Review imaging, comfort options and recovery expectations before your procedure.",
    layout: {
      hero: "split-right",
      accent: "clinical",
      procedure: "zigzag",
      benefits: "list-panel",
    },
  },
  {
    slug: "preventive-dentistry",
    name: "Preventive Dentistry",
    eyebrow: "Protection first",
    headline: "Hygiene and prevention that safeguard long-term oral health.",
    shortDescription: "Hygiene and prevention to protect long-term oral health.",
    overview:
      "Preventive dentistry reduces future treatment needs through cleaning, risk assessment and personalised home-care coaching. Demonstration guidance only.",
    overviewPoints: [
      "Professional cleaning and gum health reviews",
      "Risk-based fluoride and sealant discussions",
      "Habit coaching for lasting protection",
      note,
    ],
    audienceTitle: "Who needs preventive dentistry?",
    audienceIntro: "Prevention visits help almost everyone, especially if you:",
    audience: [
      "Want to avoid larger restorative treatments",
      "Have a history of cavities or gum inflammation",
      "Wear aligners, retainers or have restorations to maintain",
      "Are building a reliable family oral-health routine",
    ],
    benefitsTitle: "Prevention advantages",
    benefits: [
      {
        title: "Fewer surprises",
        description: "Regular reviews catch concerns while they are still small.",
      },
      {
        title: "Fresher comfort",
        description: "Professional cleaning supports healthier gums and breath.",
      },
      {
        title: "Personalised habits",
        description: "Home-care advice matched to your risk profile.",
      },
      {
        title: "Cost of complexity",
        description: "Preventing advanced disease often means simpler future care.",
      },
    ],
    procedureTitle: "Preventive visit flow",
    procedureIntro:
      "Illustrative hygiene-focused appointment sequence.",
    procedureSteps: [
      {
        id: "pv-1",
        title: "Risk review",
        description:
          "We discuss diet, hygiene habits and previous dental findings.",
        image: {
          src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative preventive dentistry consultation space",
        },
      },
      {
        id: "pv-2",
        title: "Professional clean",
        description:
          "Plaque and tartar are carefully removed with comfort in mind.",
        image: {
          src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative professional dental cleaning setting",
        },
      },
      {
        id: "pv-3",
        title: "Protective measures",
        description:
          "Fluoride, sealants or remineralisation options may be recommended.",
        image: {
          src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative preventive dental materials",
        },
      },
      {
        id: "pv-4",
        title: "Home-care coaching",
        description:
          "You leave with a simple plan for brushes, interdental care and recalls.",
        image: {
          src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80",
          alt: "Illustrative clinician coaching preventive home care",
        },
      },
    ],
    duration: "Most preventive visits: 40–60 minutes (demonstration).",
    risks: [
      "Temporary gum tenderness after deep cleaning",
      "Sensitivity following polishing for some patients",
      "Additional periodontal therapy may be advised if disease is present",
    ],
    recovery: [
      "Resume normal brushing with a soft technique",
      "Warm salt rinses if gums feel tender",
      "Keep the recommended recall interval",
    ],
    aftercareTitle: "Daily prevention habits",
    aftercare: [
      "Brush for two minutes twice daily",
      "Clean between teeth every day",
      "Choose water over frequent sugary drinks",
      "Replace toothbrush heads regularly",
    ],
    faqs: [
      {
        id: "pv-faq-1",
        question: "Is cleaning the same as whitening?",
        answer:
          "No. Cleaning removes deposits; whitening changes enamel shade with dedicated gels.",
      },
      {
        id: "pv-faq-2",
        question: "How often should I book a hygiene visit?",
        answer:
          "Every six months is common, though higher-risk patients may need shorter intervals.",
      },
      {
        id: "pv-faq-3",
        question: "Do children need preventive visits too?",
        answer:
          "Yes. Early coaching and prevention support healthier adult smiles later.",
      },
    ],
    relatedSlugs: [
      "general-dentistry",
      "pediatric-dentistry",
      "teeth-whitening",
    ],
    specialistSpecialties: ["Preventive Care", "Periodontics", "Pediatric Dentistry"],
    heroImage: {
      src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=85",
      alt: "Illustrative preventive dentistry clinic environment",
    },
    supportingImage: {
      src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=85",
      alt: "Illustrative hygiene treatment setting",
    },
    ctaTitle: "Book a preventive care visit",
    ctaDescription:
      "Protect your smile with a calm cleaning visit and personalised prevention plan.",
    layout: {
      hero: "split-left",
      accent: "ice",
      procedure: "rail",
      benefits: "grid",
    },
  },
];

export const treatmentDetailSlugs = treatmentDetails.map((item) => item.slug);

export function getTreatmentDetailBySlug(
  slug: string,
): TreatmentDetail | undefined {
  return treatmentDetails.find((item) => item.slug === slug);
}

export function getRelatedTreatments(slug: string): TreatmentDetail[] {
  const current = getTreatmentDetailBySlug(slug);
  if (!current) return [];
  return current.relatedSlugs
    .map((relatedSlug) => getTreatmentDetailBySlug(relatedSlug))
    .filter((item): item is TreatmentDetail => Boolean(item));
}
