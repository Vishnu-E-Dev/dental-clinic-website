import { redirect } from "next/navigation";
import { routes } from "@/config/routes";

/** Convenience alias — canonical contact page remains `/contact-us`. */
export default function ContactAliasPage() {
  redirect(routes.contactUs);
}
