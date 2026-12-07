import type { AdminRoleName } from "@/lib/auth/constants";

export type BackendAdminRole = "super_admin" | "admin";

export function backendRoleToUi(role: BackendAdminRole | string): AdminRoleName {
  if (role === "super_admin") return "SUPER_ADMIN";
  return "ADMIN";
}

export function uiRoleToBackend(role: AdminRoleName): BackendAdminRole {
  if (role === "SUPER_ADMIN") return "super_admin";
  return "admin";
}