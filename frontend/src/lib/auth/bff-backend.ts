import { getBackendBaseUrl } from "@/lib/auth/cookies";
import type { ApiEnvelope } from "@/lib/auth/types";

export async function postBackend<T>(
  path: string,
  body: unknown,
  headers?: HeadersInit,
): Promise<{ response: Response; body: ApiEnvelope<T> }> {
  const response = await fetch(`${getBackendBaseUrl()}/api${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(headers ?? {}),
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  const json = (await response.json()) as ApiEnvelope<T>;
  return { response, body: json };
}

export async function getBackend<T>(path: string, headers?: HeadersInit) {
  const response = await fetch(`${getBackendBaseUrl()}/api${path}`, {
    method: "GET",
    headers,
    cache: "no-store",
  });
  const json = (await response.json()) as ApiEnvelope<T>;
  return { response, body: json };
}

export async function patchBackend<T>(
  path: string,
  body: unknown,
  headers?: HeadersInit,
) {
  const response = await fetch(`${getBackendBaseUrl()}/api${path}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...(headers ?? {}),
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  const json = (await response.json()) as ApiEnvelope<T>;
  return { response, body: json };
}