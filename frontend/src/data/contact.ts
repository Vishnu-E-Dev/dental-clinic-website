import { brandConfig } from "@/config/brand";
import { routes } from "@/config/routes";
import type { FaqItem } from "@/components/common/faq-accordion";
import {
  buildDirectionsUrl,
  buildMapsEmbedUrl,
  clinicWeeklyHours,
} from "@/lib/contact/hours";
import { inquiryTypeLabels, inquiryTypes } from "@/lib/contact/schema";

export const contactHero = {
  eyebrow: "Contact us",
  title: brandConfig.shortName,
  headline: "Let's Connect for a Healthier Smile.",
  description:
    "Reach the DentalCare team for appointments, treatment questions or visit guidance. We respond during published clinic hours with calm, clear next steps.",
  primaryCta: {
    label: brandConfig.cta.tertiary,
    href: brandConfig.contact.phoneHref,
  },
  secondaryCta: {
    label: brandConfig.cta.primary,
    href: routes.bookAppointment,
  },
  image: {
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1800&q=85",
    alt: "Demonstration photograph of a modern dental clinic reception",
  },
  supportingImage: {
    src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=85",
    alt: "Demonstration photograph of a dental consultation space",
  },
  note: brandConfig.contactVerified
    ? "We look forward to welcoming you."
    : "Contact details are temporary placeholders pending clinic confirmation.",
  breadcrumbs: [
    { label: "Home", href: routes.home },
    { label: "Contact Us" },
  ],
} as const;

export const contactInfoContent = {
  eyebrow: "Clinic contact",
  title: "Reach us the way that fits your day.",
  description:
    "Visit details and direct lines from the clinic configuration used across this website.",
  visit: {
    label: "Visit the clinic",
    addressLine1: brandConfig.contact.addressLine1,
    addressLine2: brandConfig.contact.addressLine2,
    note: brandConfig.contactVerified
      ? "We look forward to welcoming you."
      : "Address is a temporary placeholder pending clinic confirmation.",
    directionsHref: buildDirectionsUrl(),
    directionsLabel: brandConfig.contact.mapsLabel,
  },
  channels: [
    {
      id: "phone",
      label: "Call",
      value: brandConfig.contact.phoneDisplay,
      detail: "Speak with the front desk during published hours.",
      href: brandConfig.contact.phoneHref,
      action: brandConfig.cta.tertiary,
      icon: "phone" as const,
      external: false,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: brandConfig.contact.whatsappDisplay,
      detail: "Send a quick message on the clinic WhatsApp line.",
      href: brandConfig.contact.whatsappHref,
      action: brandConfig.cta.secondary,
      icon: "whatsapp" as const,
      external: true,
    },
    {
      id: "email",
      label: "Email",
      value: brandConfig.contact.emailDisplay,
      detail: "Best for non-urgent questions and document sharing.",
      href: brandConfig.contact.emailHref,
      action: "Email Clinic",
      icon: "email" as const,
      external: false,
    },
    {
      id: "hours",
      label: "Hours",
      value: brandConfig.hours.display,
      detail: brandConfig.hours.note,
      href: "#clinic-hours",
      action: "View schedule",
      icon: "clock" as const,
      external: false,
    },
  ],
} as const;

export const contactFormContent = {
  eyebrow: "Send a message",
  title: "Tell us how we can help.",
  description:
    "Share your question and the team will follow up during clinic hours. For booking a visit, use Book Appointment.",
  panelEyebrow: "Clinic conversations",
  panelTitle: "Clear questions. Thoughtful replies during clinic hours.",
  panelNote: brandConfig.hours.display,
  image: {
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=85",
    alt: "Demonstration photograph of a modern dental clinic treatment room",
  },
  supportingImage: {
    src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=85",
    alt: "Demonstration photograph of a calm dental consultation",
  },
  inquiryOptions: inquiryTypes.map((value) => ({
    value,
    label: inquiryTypeLabels[value],
  })),
} as const;

export const contactHoursContent = {
  eyebrow: "Clinic availability",
  title: "Working hours shaped around calmer weekday and Saturday visits.",
  description: brandConfig.hours.note,
  schedule: clinicWeeklyHours,
  holidayNote: "Sunday is currently listed as the weekly holiday based on the Mon–Sat schedule in clinic settings.",
  emergencyNote:
    "Emergency availability outside listed hours is not confirmed. For life-threatening emergencies, seek local emergency medical services.",
} as const;

export const contactLocationContent = {
  eyebrow: "Find the clinic",
  title: "Visit us in Bengaluru.",
  description:
    "Use the map and directions link based on the clinic address configured for this website. Replace with a verified pin before launch.",
  addressLine1: brandConfig.contact.addressLine1,
  addressLine2: brandConfig.contact.addressLine2,
  directionsHref: buildDirectionsUrl(),
  directionsLabel: brandConfig.contact.mapsLabel,
  embedSrc: buildMapsEmbedUrl(),
  landmarks: [
    "Near Wellness Avenue / central Bengaluru demonstration address",
  ],
  parking:
    "Parking details will be published after the clinic confirms on-site or nearby options.",
} as const;

export const contactQuickConnect = [
  {
    id: "call",
    title: "Call Our Clinic",
    description: "Speak with the front desk during published hours.",
    href: brandConfig.contact.phoneHref,
    label: brandConfig.cta.tertiary,
    icon: "phone" as const,
    external: false,
  },
  {
    id: "whatsapp",
    title: "Chat on WhatsApp",
    description: "Send a quick message on the clinic WhatsApp line.",
    href: brandConfig.contact.whatsappHref,
    label: brandConfig.cta.secondary,
    icon: "whatsapp" as const,
    external: true,
  },
  {
    id: "email",
    title: "Send an Email",
    description: "Write to the clinic for non-urgent questions.",
    href: brandConfig.contact.emailHref,
    label: "Email Clinic",
    icon: "email" as const,
    external: false,
  },
  {
    id: "book",
    title: "Book an Appointment",
    description: "Request a visit online and wait for confirmation.",
    href: routes.bookAppointment,
    label: brandConfig.cta.primary,
    icon: "calendar" as const,
    external: false,
  },
] as const;

export const contactFaqs: FaqItem[] = [
  {
    id: "contact-how",
    question: "How can I contact the clinic?",
    answer: `Call ${brandConfig.contact.phoneDisplay}, email ${brandConfig.contact.emailDisplay}, use WhatsApp, or send a message through this page. Contact channels remain provisional until clinic confirmation.`,
  },
  {
    id: "contact-appointment",
    question: "Do I need an appointment?",
    answer:
      "Yes. Most visits are by appointment so the team can prepare a calm consultation. Use Book Appointment or ask the clinic about the earliest available slot.",
  },
  {
    id: "contact-reschedule",
    question: "Can I reschedule my appointment?",
    answer:
      "Please contact the clinic as early as possible to request a new time. Formal notice windows will be published after clinic policy confirmation.",
  },
  {
    id: "contact-hours",
    question: "What are the clinic's working hours?",
    answer: `${brandConfig.hours.display}. ${brandConfig.hours.note}`,
  },
  {
    id: "contact-reach",
    question: "How can I reach the clinic?",
    answer: `Use the published phone number, WhatsApp, email, or the contact form on this page. The clinic address is listed as ${brandConfig.contact.addressLine1}, ${brandConfig.contact.addressLine2}.`,
  },
  {
    id: "contact-emergency",
    question: "How can I contact the clinic for a dental emergency?",
    answer: `Call ${brandConfig.contact.phoneDisplay} during published clinic hours. No 24/7 emergency service is advertised. For life-threatening situations, seek local emergency medical services.`,
  },
];

export const contactCta = {
  eyebrow: "Next step",
  title: "Your Healthier Smile Starts Here.",
  description:
    "Book a visit or send the team a message — we are ready to help you plan the right next conversation.",
  primary: {
    label: brandConfig.cta.primary,
    href: routes.bookAppointment,
  },
  secondary: {
    label: "Contact Our Team",
    href: "#contact-form",
  },
  image: {
    src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1400&q=85",
    alt: "Demonstration photograph of a confident patient smile",
  },
} as const;
