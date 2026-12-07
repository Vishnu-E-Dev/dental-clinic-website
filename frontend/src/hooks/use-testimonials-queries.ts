"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/queryKeys";
import {
  createAdminTestimonial,
  deleteAdminTestimonial,
  fetchAdminTestimonialById,
  fetchAdminTestimonials,
  fetchAdminTestimonialStats,
  setAdminTestimonialFeatured,
  setAdminTestimonialStatus,
  updateAdminTestimonial,
  uploadAdminTestimonialImage,
  type ConsoleTestimonialInput,
  type TestimonialListQuery,
} from "@/lib/testimonials-admin-api";
import type {
  ConsoleTestimonial,
  TestimonialStatus,
} from "@/types/console-testimonial";

function invalidateTestimonialCaches(
  client: ReturnType<typeof useQueryClient>,
  item?: ConsoleTestimonial,
) {
  void client.invalidateQueries({ queryKey: queryKeys.testimonials.lists() });
  void client.invalidateQueries({ queryKey: queryKeys.testimonials.stats() });
  void client.invalidateQueries({
    queryKey: queryKeys.publicTestimonials.all,
  });
  void client.invalidateQueries({ queryKey: queryKeys.dashboard.all });
  if (item) {
    client.setQueryData(queryKeys.testimonials.detail(item.id), item);
  }
}

export function useTestimonialsListQuery(params: TestimonialListQuery) {
  return useQuery({
    queryKey: queryKeys.testimonials.list(
      params as unknown as Record<string, string | number | boolean | undefined>,
    ),
    queryFn: () => fetchAdminTestimonials(params),
    staleTime: 15_000,
    placeholderData: (prev) => prev,
  });
}

export function useTestimonialStatsQuery() {
  return useQuery({
    queryKey: queryKeys.testimonials.stats(),
    queryFn: fetchAdminTestimonialStats,
    staleTime: 20_000,
  });
}

export function useTestimonialDetailQuery(id: string, enabled = true) {
  const client = useQueryClient();
  return useQuery({
    queryKey: queryKeys.testimonials.detail(id),
    queryFn: () => fetchAdminTestimonialById(id),
    enabled: Boolean(id) && enabled,
    placeholderData: () => {
      const lists = client.getQueriesData<{ data: ConsoleTestimonial[] }>({
        queryKey: queryKeys.testimonials.lists(),
      });
      for (const [, value] of lists) {
        const match = value?.data?.find((row) => row.id === id);
        if (match) return match;
      }
      return undefined;
    },
  });
}

export function useTestimonialMutations() {
  const client = useQueryClient();

  const create = useMutation({
    mutationFn: (input: ConsoleTestimonialInput) =>
      createAdminTestimonial(input),
    onSuccess: (item) => invalidateTestimonialCaches(client, item),
  });

  const update = useMutation({
    mutationFn: ({
      id,
      input,
    }: {
      id: string;
      input: Partial<ConsoleTestimonialInput>;
    }) => updateAdminTestimonial(id, input),
    onSuccess: (item) => invalidateTestimonialCaches(client, item),
  });

  const remove = useMutation({
    mutationFn: (id: string) => deleteAdminTestimonial(id),
    onSuccess: (_data, id) => {
      client.removeQueries({ queryKey: queryKeys.testimonials.detail(id) });
      void client.invalidateQueries({
        queryKey: queryKeys.testimonials.lists(),
      });
      void client.invalidateQueries({
        queryKey: queryKeys.testimonials.stats(),
      });
      void client.invalidateQueries({
        queryKey: queryKeys.publicTestimonials.all,
      });
    },
  });

  const setStatus = useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: string;
      status: TestimonialStatus;
    }) => setAdminTestimonialStatus(id, status),
    onSuccess: (item) => invalidateTestimonialCaches(client, item),
  });

  const setFeatured = useMutation({
    mutationFn: ({ id, featured }: { id: string; featured: boolean }) =>
      setAdminTestimonialFeatured(id, featured),
    onSuccess: (item) => invalidateTestimonialCaches(client, item),
  });

  const uploadImage = useMutation({
    mutationFn: (file: File) => uploadAdminTestimonialImage(file),
  });

  return {
    create,
    update,
    remove,
    setStatus,
    setFeatured,
    uploadImage,
  };
}
