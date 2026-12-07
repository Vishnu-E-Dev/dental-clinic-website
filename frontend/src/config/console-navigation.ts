import type { LucideIcon } from "lucide-react";
import {
  CalendarDays,
  FileText,
  Inbox,
  LayoutDashboard,
  MessageSquareQuote,
  Settings,
  Stethoscope,
  Syringe,
  Users,
} from "lucide-react";
import { consoleRoutes } from "@/config/console-routes";

export type ConsoleNavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  soon?: boolean;
};

export type ConsoleNavSection = {
  label: string;
  items: ConsoleNavItem[];
};

export const consoleNavigation: ConsoleNavSection[] = [
  {
    label: "Overview",
    items: [
      {
        label: "Dashboard",
        href: consoleRoutes.dashboard,
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "Clinic",
    items: [
      {
        label: "Appointments",
        href: consoleRoutes.appointments,
        icon: CalendarDays,
      },
      {
        label: "Patients",
        href: consoleRoutes.patients,
        icon: Users,
      },
      {
        label: "Doctors",
        href: consoleRoutes.doctors,
        icon: Stethoscope,
      },
      {
        label: "Treatments",
        href: consoleRoutes.treatments,
        icon: Syringe,
        soon: true,
      },
      {
        label: "Enquiries",
        href: consoleRoutes.enquiries,
        icon: Inbox,
      },
    ],
  },
  {
    label: "Content",
    items: [
      {
        label: "Blogs",
        href: consoleRoutes.blogs,
        icon: FileText,
      },
      {
        label: "Testimonials",
        href: consoleRoutes.testimonials,
        icon: MessageSquareQuote,
      },
    ],
  },
  {
    label: "System",
    items: [
      {
        label: "Settings",
        href: consoleRoutes.settings,
        icon: Settings,
        soon: true,
      },
    ],
  },
];
