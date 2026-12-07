/**
 * Thin HTTP client for the external Node.js + MongoDB backend.
 * When API_BASE_URL is unset, callers should use static / local fallbacks.
 */

const DEFAULT_TIMEOUT_MS = 8_000;

export function getApiBaseUrl(): string | null {
  const value =
    process.env.API_BASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ||
    "";
  return value ? value.replace(/\/+$/, "") : null;
}

export function isBackendConfigured(): boolean {
  return Boolean(getApiBaseUrl());
}

type FetchJsonOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  timeoutMs?: number;
};

export async function fetchBackendJson<T>(
  path: string,
  options: FetchJsonOptions = {},
): Promise<T | null> {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return null;

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${baseUrl}${normalizedPath}`;
  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    options.timeoutMs ?? DEFAULT_TIMEOUT_MS,
  );

  try {
    const headers: Record<string, string> = {
      Accept: "application/json",
    };

    const token = process.env.API_TOKEN?.trim();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    if (options.body !== undefined) {
      headers["Content-Type"] = "application/json";
    }

    const response = await fetch(url, {
      method: options.method ?? "GET",
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      signal: controller.signal,
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(
        `[backend-api] ${options.method ?? "GET"} ${normalizedPath} failed:`,
        response.status,
      );
      return null;
    }

    if (response.status === 204) {
      return null;
    }

    return (await response.json()) as T;
  } catch (error) {
    console.error(`[backend-api] ${normalizedPath} error:`, error);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}
