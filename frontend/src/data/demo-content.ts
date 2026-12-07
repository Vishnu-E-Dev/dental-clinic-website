import { routes } from "@/config/routes";
import type {
  DemoBlogCard,
  DemoDoctorCard,
  DemoSmileCase,
  DemoTestimonialCard,
} from "@/types/content";
import type { FaqItem } from "@/components/common/faq-accordion";

/** Clearly marked demonstration content for internal previews only. */
export const demoDoctors: DemoDoctorCard[] = [
  {
    name: "Dr. A. Specialist",
    role: "Demonstration profile",
    specialty: "General Dentistry",
    href: routes.doctorDetail("demo-specialist"),
    initials: "AS",
  },
];

export const demoTestimonials: DemoTestimonialCard[] = [
  {
    quote:
      "The consultation felt calm and clearly explained. This is demonstration copy only.",
    attribution: "Sample Patient",
    context: "Demonstration testimonial",
    isDemonstration: true,
  },
];

export const demoBlogPosts: DemoBlogCard[] = [
  {
    title: "How to prepare for a dental visit",
    excerpt:
      "A short educational placeholder about first-visit preparation.",
    href: routes.blogDetail("demo-oral-health-guide"),
    category: "Patient Guidance",
    dateLabel: "Demo article",
  },
];

export const demoSmileCases: DemoSmileCase[] = [
  {
    title: "Whitening refinement study",
    category: "Teeth Whitening",
    description:
      "Illustrative smile brightening comparison. Demonstration imagery only — not a verified patient result.",
    beforeSrc: "/images/smile-gallery/whitening-before-v9.jpg",
    afterSrc: "/images/smile-gallery/whitening-after-v9.jpg",
  },
];

export const demoFaqs: FaqItem[] = [
  {
    id: "first-visit",
    question: "What should I bring to my first visit?",
    answer:
      "Demonstration answer: bring identification and any previous dental records if available.",
  },
  {
    id: "booking",
    question: "How do I request an appointment?",
    answer:
      "Use the Book Appointment page. Staff confirmation will be handled by the clinic.",
  },
];
