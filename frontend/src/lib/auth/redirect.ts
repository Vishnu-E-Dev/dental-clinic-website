import { consoleRoutes } from "@/config/console-routes";

export const ADMIN_LAST_PATH_KEY = "dc_admin_last_path";

/** Internal admin paths only — blocks open redirects. */
export function isSafeAdminRedirect(path: string | null | undefined): path is string {
  if (!path || !path.startsWith("/admin")) return false;
  if (path === consoleRoutes.login || path.startsWith(`${consoleRoutes.login}?`)) {
    return false;
  }
  return true;
}

export function getPostLoginRedirect(nextParam?: string | null): string {
  if (isSafeAdminRedirect(nextParam)) return nextParam;

  if (typeof window !== "undefined") {
    const last = sessionStorage.getItem(ADMIN_LAST_PATH_KEY);
    if (isSafeAdminRedirect(last)) return last;
  }

  return consoleRoutes.dashboard;
}

export function rememberAdminPath(pathname: string) {
  if (typeof window === "undefined") return;
  if (!isSafeAdminRedirect(pathname)) return;
  sessionStorage.setItem(ADMIN_LAST_PATH_KEY, pathname);
}