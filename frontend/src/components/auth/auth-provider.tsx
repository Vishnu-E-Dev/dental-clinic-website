"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useQueryClient } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { consoleRoutes } from "@/config/console-routes";
import {
  getPostLoginRedirect,
  rememberAdminPath,
} from "@/lib/auth/redirect";
import {
  authLogin,
  authLogout,
  fetchMe,
  type AuthApiError,
} from "@/lib/auth/auth-client";
import type { AdminProfile } from "@/lib/auth/types";
import { backendRoleToUi } from "@/lib/auth/roles";
import type { AdminRoleName } from "@/lib/auth/constants";
import { clearDoctorsListCache } from "@/lib/doctors-cache";
import { queryKeys } from "@/lib/queryKeys";
import { useAdminUIStore } from "@/stores/adminUI.store";

type AuthContextValue = {
  admin: AdminProfile | null;
  role: AdminRoleName | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (
    input: {
      email: string;
      password: string;
      rememberMe: boolean;
    },
    redirectTo?: string,
  ) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const queryClient = useQueryClient();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const bootstrap = useCallback(async () => {
    setLoading(true);
    try {
      const profile = await fetchMe();
      if (!profile) {
        // #region agent log
        fetch(
          "http://127.0.0.1:7648/ingest/dd6499de-e8ef-4b4b-aa6b-3ae2209820ec",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-Debug-Session-Id": "7fe686",
            },
            body: JSON.stringify({
              sessionId: "7fe686",
              hypothesisId: "B",
              location: "auth-provider.tsx:bootstrap",
              message: "fetchMe empty; clearing session",
              data: {
                pathname:
                  typeof window !== "undefined"
                    ? window.location.pathname
                    : null,
              },
              timestamp: Date.now(),
            }),
          },
        ).catch(() => {});
        // #endregion
        await authLogout();
      }
      setAdmin(profile);
    } catch {
      setAdmin(null);
      await authLogout();
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void bootstrap();
  }, [bootstrap]);

  const login = useCallback(
    async (
      input: { email: string; password: string; rememberMe: boolean },
      redirectTo?: string,
    ) => {
      const result = await authLogin(input);
      setAdmin(result.admin);
      const target =
        redirectTo ?? getPostLoginRedirect(searchParams.get("next"));
      rememberAdminPath(target);
      router.replace(target);
    },
    [router, searchParams],
  );

  const logout = useCallback(async () => {
    await authLogout();
    setAdmin(null);
    queryClient.removeQueries({ queryKey: queryKeys.doctors.all });
    queryClient.removeQueries({ queryKey: queryKeys.auth.all });
    clearDoctorsListCache();
    useAdminUIStore.getState().resetDoctorsListUi();
    router.replace(consoleRoutes.login);
  }, [queryClient, router]);

  const refreshProfile = useCallback(async () => {
    const profile = await fetchMe();
    setAdmin(profile);
  }, []);

  useEffect(() => {
    if (loading || !admin) return;
    if (pathname?.startsWith("/admin") && pathname !== consoleRoutes.login) {
      rememberAdminPath(pathname);
    }
  }, [admin, loading, pathname]);

  useEffect(() => {
    if (loading) return;
    if (admin && pathname === consoleRoutes.login) {
      router.replace(getPostLoginRedirect(searchParams.get("next")));
    }
  }, [admin, loading, pathname, router, searchParams]);

  const value = useMemo<AuthContextValue>(
    () => ({
      admin,
      role: admin ? backendRoleToUi(admin.role) : null,
      loading,
      isAuthenticated: Boolean(admin),
      login,
      logout,
      refreshProfile,
    }),
    [admin, loading, login, logout, refreshProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function mapAuthError(error: unknown) {
  if (error instanceof Error && "status" in error) {
    const authError = error as AuthApiError;
    if (authError.status === 403) {
      return "This administrator account is inactive. Contact your clinic lead.";
    }
    return authError.message;
  }
  return "Unable to sign in. Please try again.";
}