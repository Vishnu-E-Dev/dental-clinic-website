/** @deprecated Legacy SQLite session — replaced by JWT + refresh cookie flow */
export const ADMIN_SESSION_COOKIE = "dc_admin_session";
/** @deprecated Legacy session cookie max-age (seconds) */
export const ADMIN_SESSION_MAX_AGE = 60 * 60 * 12;

export const ADMIN_REFRESH_COOKIE = "dc_admin_refresh";
export const ADMIN_CSRF_COOKIE = "dc_admin_csrf";
export const ADMIN_CSRF_HEADER = "x-csrf-token";
export const AUTH_CLIENT_HEADER = "x-auth-client";
export const AUTH_CLIENT_VALUE = "dental-clinic-admin";

export const ADMIN_ROLES = ["SUPER_ADMIN", "ADMIN", "RECEPTIONIST"] as const;
export type AdminRoleName = (typeof ADMIN_ROLES)[number];

export const ROLE_PERMISSIONS: Record<AdminRoleName, string[]> = {
  SUPER_ADMIN: ["*"],
  ADMIN: [
    "dashboard:read",
    "appointments:*",
    "patients:*",
    "doctors:*",
    "treatments:*",
    "website:*",
    "testimonials:*",
    "gallery:*",
    "blogs:*",
    "enquiries:*",
    "notifications:*",
    "settings:read",
    "settings:write",
    "profile:*",
  ],
  RECEPTIONIST: [
    "dashboard:read",
    "appointments:*",
    "patients:*",
    "doctors:read",
    "treatments:read",
    "enquiries:*",
    "notifications:*",
    "profile:*",
  ],
};

export function roleHasPermission(
  role: AdminRoleName,
  permission: string,
): boolean {
  const grants = ROLE_PERMISSIONS[role] ?? [];
  if (grants.includes("*")) return true;
  if (grants.includes(permission)) return true;
  const [resource, action] = permission.split(":");
  return grants.includes(`${resource}:*`) || grants.includes(`${resource}:${action}`);
}
