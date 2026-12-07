import type { BackendAdminRole } from "@/lib/auth/roles";

export type AdminProfile = {
  id: string;
  fullName: string;
  email: string;
  role: BackendAdminRole;
  profileImage: string | null;
  isActive: boolean;
  lastLoginAt: string | null;
  lastPasswordChangeAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

export type AuthSuccessPayload = {
  accessToken: string;
  admin: AdminProfile;
};

export type ApiEnvelope<T> = {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
};