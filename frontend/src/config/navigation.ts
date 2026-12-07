import { treatments } from "@/data/treatments";
import { routes } from "@/config/routes";
import type { NavLinkItem, PrimaryNavItem } from "@/types/navigation";

export const primaryNavigation: PrimaryNavItem[] = [
  {
    label: "Home",
    href: routes.home,
  },
  {
    label: "About",
    href: routes.aboutUs,
  },
  {
    label: "Smile Gallery",
    href: routes.smileGallery,
  },
  {
    label: "Doctors",
    href: routes.doctors,
  },
  {
    id: "services",
    label: "Dental Treatment",
    href: routes.dentalServices,
    mega: true,
    children: [
      {
        label: "All Dental Treatments",
        href: routes.dentalServices,
        description: "Browse the full treatment catalogue",
      },
      ...treatments.map((treatment) => ({
        label: treatment.name,
        href: treatment.href,
        description: treatment.shortDescription,
      })),
    ],
  },
  {
    label: "Patient Corner",
    href: routes.patientCorner,
  },
  {
    label: "Blog",
    href: routes.blog,
  },
  {
    label: "Contact",
    href: routes.contactUs,
  },
];

export const footerQuickLinks: NavLinkItem[] = [
  { label: "Home", href: routes.home },
  { label: "About Us", href: routes.aboutUs },
  { label: "Our Doctors", href: routes.doctors },
  { label: "Dental Treatment", href: routes.dentalServices },
  { label: "Smile Gallery", href: routes.smileGallery },
  { label: "Patient Corner", href: routes.patientCorner },
  { label: "Blog", href: routes.blog },
  { label: "Book Appointment", href: routes.bookAppointment },
  { label: "Contact Us", href: routes.contactUs },
];

export const footerTreatmentLinks: NavLinkItem[] = treatments.map(
  (treatment) => ({
    label: treatment.name,
    href: treatment.href,
  }),
);

export const legalLinks: NavLinkItem[] = [
  { label: "Privacy Policy", href: routes.privacyPolicy },
  { label: "Terms & Conditions", href: routes.termsAndConditions },
];

export const appointmentCta = {
  label: "Book Appointment",
  href: routes.bookAppointment,
} as const;
