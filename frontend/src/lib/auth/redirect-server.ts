import { consoleRoutes } from "@/config/console-routes";

export function isSafeAdminRedirect(path: string | null | undefined): path is string {
  if (!path || !path.startsWith("/admin")) return false;
  if (path === consoleRoutes.login) return false;
  return true;
}

export function getPostLoginRedirectFromNext(next: string | null): string {
  if (isSafeAdminRedirect(next)) return next;
  return consoleRoutes.dashboard;
}