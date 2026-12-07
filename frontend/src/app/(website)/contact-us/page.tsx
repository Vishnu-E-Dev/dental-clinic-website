import type { Metadata } from "next";
import { ContactPage } from "@/components/sections/contact/contact-page";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact DentalCare Clinic for appointments, treatment questions and visit guidance. Call, WhatsApp, email or send a message through the clinic contact form.",
};

export default function Page() {
  return <ContactPage />;
}
