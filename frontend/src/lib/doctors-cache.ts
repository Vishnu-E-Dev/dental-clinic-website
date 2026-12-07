import type { ConsoleDoctor } from "@/types/console-doctor";

const LIST_KEY = "dc-doctors-list-v1";
const MAX_AGE_MS = 10 * 60_000;

type CachePayload = {
  at: number;
  data: ConsoleDoctor[];
};

export function readDoctorsListCache(): {
  data: ConsoleDoctor[];
  updatedAt: number;
} | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(LIST_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachePayload;
    if (!parsed?.data || !Array.isArray(parsed.data) || !parsed.at) return null;
    if (Date.now() - parsed.at > MAX_AGE_MS) return null;
    return { data: parsed.data, updatedAt: parsed.at };
  } catch {
    return null;
  }
}

export function writeDoctorsListCache(data: ConsoleDoctor[]) {
  if (typeof window === "undefined") return;
  try {
    const payload: CachePayload = { at: Date.now(), data };
    sessionStorage.setItem(LIST_KEY, JSON.stringify(payload));
  } catch {
    /* quota / private mode */
  }
}

export function clearDoctorsListCache() {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(LIST_KEY);
  } catch {
    /* ignore */
  }
}
