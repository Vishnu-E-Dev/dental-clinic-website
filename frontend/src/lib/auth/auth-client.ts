"use client";

import {
  ADMIN_CSRF_COOKIE,
  ADMIN_CSRF_HEADER,
  AUTH_CLIENT_HEADER,
  AUTH_CLIENT_VALUE,
} from "@/lib/auth/constants";
import type { AdminProfile, ApiEnvelope, AuthSuccessPayload } from "@/lib/auth/types";

function getCsrfToken() {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${ADMIN_CSRF_COOKIE}=`));
  return match ? decodeURIComponent(match.split("=")[1] ?? "") : null;
}

async function parseJson<T>(response: Response): Promise<ApiEnvelope<T>> {
  return (await response.json()) as ApiEnvelope<T>;
}

export class AuthApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

let accessTokenMemory: string | null = null;
let refreshInFlight: Promise<string | null> | null = null;

export function getAccessToken() {
  return accessTokenMemory;
}

export function setAccessToken(token: string | null) {
  accessTokenMemory = token;
}

export async function authLogin(input: {
  email: string;
  password: string;
  rememberMe: boolean;
}): Promise<AuthSuccessPayload> {
  let response: Response;
  try {
    response = await fetch("/api/auth/login", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      [AUTH_CLIENT_HEADER]: AUTH_CLIENT_VALUE,
    },
    body: JSON.stringify(input),
    });
  } catch {
    throw new AuthApiError("Cannot reach the API. Is the backend running on port 5000?", 0);
  }
  const body = await parseJson<AuthSuccessPayload>(response);
  if (!response.ok || !body.success || !body.data) {
    throw new AuthApiError(body.message ?? "Sign in failed.", response.status);
  }
  setAccessToken(body.data.accessToken);
  return body.data;
}

export async function refreshAccessToken(): Promise<string | null> {
  if (refreshInFlight) return refreshInFlight;

  refreshInFlight = (async () => {
    const csrf = getCsrfToken();
    const response = await fetch("/api/auth/refresh", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        [AUTH_CLIENT_HEADER]: AUTH_CLIENT_VALUE,
        ...(csrf ? { [ADMIN_CSRF_HEADER]: csrf } : {}),
      },
    });
    const body = await parseJson<AuthSuccessPayload>(response);
    if (!response.ok || !body.success || !body.data?.accessToken) {
      setAccessToken(null);
      return null;
    }
    setAccessToken(body.data.accessToken);
    return body.data.accessToken;
  })();

  try {
    return await refreshInFlight;
  } finally {
    refreshInFlight = null;
  }
}

export async function fetchMe(retry = false): Promise<AdminProfile | null> {
  const token = getAccessToken() ?? (await refreshAccessToken());
  if (!token) return null;

  const response = await fetch("/api/auth/me", {
    headers: {
      Authorization: `Bearer ${token}`,
      [AUTH_CLIENT_HEADER]: AUTH_CLIENT_VALUE,
    },
    credentials: "include",
  });

  if (response.status === 401 && !retry) {
    const renewed = await refreshAccessToken();
    if (!renewed) return null;
    return fetchMe(true);
  }

  const body = await parseJson<{ admin: AdminProfile }>(response);
  if (!response.ok || !body.success || !body.data?.admin) return null;
  return body.data.admin;
}

export async function authLogout() {
  const token = getAccessToken();
  const csrf = getCsrfToken();
  await fetch("/api/auth/logout", {
    method: "POST",
    credentials: "include",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      [AUTH_CLIENT_HEADER]: AUTH_CLIENT_VALUE,
      ...(csrf ? { [ADMIN_CSRF_HEADER]: csrf } : {}),
    },
  });
  setAccessToken(null);
}

export async function authFetch(input: RequestInfo, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  let token = getAccessToken();

  if (!token) {
    token = await refreshAccessToken();
  }
  if (token) headers.set("Authorization", `Bearer ${token}`);
  headers.set(AUTH_CLIENT_HEADER, AUTH_CLIENT_VALUE);

  let response = await fetch(input, { ...init, headers, credentials: "include" });

  if (response.status === 401) {
    const renewed = await refreshAccessToken();
    if (renewed) {
      headers.set("Authorization", `Bearer ${renewed}`);
      response = await fetch(input, { ...init, headers, credentials: "include" });
    }
  }

  return response;
}