import { redirect } from "next/navigation";
import { consoleRoutes } from "@/config/console-routes";

export default function AdminPatientsNewRedirect() {
  redirect(consoleRoutes.patientsAdd);
}