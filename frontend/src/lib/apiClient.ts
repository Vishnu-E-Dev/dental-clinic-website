/**
 * Shared client HTTP helpers.
 * Admin protected calls use authFetch (JWT + single-flight refresh).
 * Public calls use plain fetch with timeout/abort — never attach admin tokens.
 */

import { authFetch } from "@/lib/auth/auth-client";

const DEFAULT_TIMEOUT_MS = 15_000;

export class ApiClientError extends Error {
  status: number;
  errors?: Record<string, string[] | string>;

  constructor(
    message: string,
    status = 0,
    errors?: Record<string, string[] | string>,
  ) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.errors = errors;
  }
}

type RequestOptions = RequestInit & {
  timeoutMs?: number;
  /** When true, uses authFetch (access token + refresh). Default false. */
  auth?: boolean;
};

async function request(
  input: string,
  { timeoutMs = DEFAULT_TIMEOUT_MS, auth = false, ...init }: RequestOptions = {},
) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  const headers = new Headers(init.headers);
  const isForm =
    typeof FormData !== "undefined" && init.body instanceof FormData;
  if (!isForm && init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  headers.set("Accept", "application/json");

  try {
    const fetchFn = auth ? authFetch : fetch;
    return await fetchFn(input, {
      ...init,
      headers,
      signal: controller.signal,
      credentials: init.credentials ?? (auth ? "include" : "same-origin"),
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ApiClientError("Request timed out. Please try again.", 408);
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

/** Protected admin BFF request (JWT via authFetch). */
export async function adminApiFetch(
  path: string,
  init?: Omit<RequestOptions, "auth">,
) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return request(normalized, { ...init, auth: true });
}

/** Public / unauthenticated same-origin request. */
export async function publicApiFetch(
  path: string,
  init?: Omit<RequestOptions, "auth">,
) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return request(normalized, { ...init, auth: false });
}
