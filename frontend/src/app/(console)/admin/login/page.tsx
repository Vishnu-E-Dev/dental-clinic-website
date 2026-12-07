import type { Metadata } from "next";
import { ConsoleLoginPage } from "@/components/console/login-page";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function Page() {
  return <ConsoleLoginPage />;
}
