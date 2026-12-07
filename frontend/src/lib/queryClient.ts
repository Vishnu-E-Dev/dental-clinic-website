import { QueryClient } from "@tanstack/react-query";

/**
 * Factory for a browser QueryClient. Call once per React tree (via useState)
 * so SSR/request boundaries never share cache between users.
 */
export function createAppQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        gcTime: 5 * 60_000,
        refetchOnWindowFocus: false,
        retry: 1,
      },
      mutations: {
        retry: 0,
      },
    },
  });
}
