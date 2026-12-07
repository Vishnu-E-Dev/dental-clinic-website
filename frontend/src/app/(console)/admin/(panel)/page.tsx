import { redirect } from "next/navigation";
import { consoleRoutes } from "@/config/console-routes";

export default function Page() {
  redirect(consoleRoutes.dashboard);
}
