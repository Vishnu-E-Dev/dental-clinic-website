import type { Metadata } from "next";
import { ConsoleDashboardPage } from "@/components/console/dashboard/dashboard-page";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function Page() {
  return <ConsoleDashboardPage />;
}
