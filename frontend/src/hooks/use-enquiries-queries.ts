"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteAdminEnquiry,
  fetchAdminEnquiryById,
  fetchAdminEnquiries,
  fetchAdminEnquiryStats,
  replyAdminEnquiry,
  setAdminEnquiryStatus,
  updateAdminEnquiry,
  type EnquiryListQuery,
} from "@/lib/enquiries-admin-api";
import { queryKeys } from "@/lib/queryKeys";
import type { ConsoleEnquiry, EnquiryStatus } from "@/types/console-enquiry";

function invalidateEnquiryCaches(
  client: ReturnType<typeof useQueryClient>,
  enquiry?: ConsoleEnquiry,
) {
  void client.invalidateQueries({ queryKey: queryKeys.enquiries.lists() });
  void client.invalidateQueries({ queryKey: queryKeys.enquiries.stats() });
  void client.invalidateQueries({ queryKey: queryKeys.dashboard.all });
  if (enquiry) {
    client.setQueryData(queryKeys.enquiries.detail(enquiry.id), enquiry);
  }
}

export function useEnquiriesListQuery(params: EnquiryListQuery) {
  return useQuery({
    queryKey: queryKeys.enquiries.list(
      params as unknown as Record<string, string | number | boolean | undefined>,
    ),
    queryFn: () => fetchAdminEnquiries(params),
    staleTime: 15_000,
    placeholderData: (prev) => prev,
  });
}

export function useEnquiryStatsQuery() {
  return useQuery({
    queryKey: queryKeys.enquiries.stats(),
    queryFn: fetchAdminEnquiryStats,
    staleTime: 20_000,
  });
}

export function useEnquiryDetailQuery(id: string, enabled = true) {
  const client = useQueryClient();
  return useQuery({
    queryKey: queryKeys.enquiries.detail(id),
    queryFn: () => fetchAdminEnquiryById(id),
    enabled: Boolean(id) && enabled,
    placeholderData: () => {
      const lists = client.getQueriesData<{ data: ConsoleEnquiry[] }>({
        queryKey: queryKeys.enquiries.lists(),
      });
      for (const [, value] of lists) {
        const match = value?.data?.find((row) => row.id === id);
        if (match) return match;
      }
      return undefined;
    },
  });
}

export function useEnquiryMutations() {
  const client = useQueryClient();

  const setStatus = useMutation({
    mutationFn: ({
      id,
      status,
      note,
    }: {
      id: string;
      status: EnquiryStatus;
      note?: string;
    }) => setAdminEnquiryStatus(id, status, note),
    onSuccess: (enquiry) => invalidateEnquiryCaches(client, enquiry),
  });

  const update = useMutation({
    mutationFn: ({
      id,
      input,
    }: {
      id: string;
      input: {
        status?: EnquiryStatus;
        internalNotes?: string;
        treatmentInterest?: string;
      };
    }) => updateAdminEnquiry(id, input),
    onSuccess: (enquiry) => invalidateEnquiryCaches(client, enquiry),
  });

  const reply = useMutation({
    mutationFn: ({
      id,
      body,
      sendEmail,
    }: {
      id: string;
      body: string;
      sendEmail?: boolean;
    }) => replyAdminEnquiry(id, body, sendEmail ?? true),
    onSuccess: (enquiry) => invalidateEnquiryCaches(client, enquiry),
  });

  const remove = useMutation({
    mutationFn: (id: string) => deleteAdminEnquiry(id),
    onSuccess: (_data, id) => {
      client.removeQueries({ queryKey: queryKeys.enquiries.detail(id) });
      void client.invalidateQueries({ queryKey: queryKeys.enquiries.lists() });
      void client.invalidateQueries({ queryKey: queryKeys.enquiries.stats() });
    },
  });

  return { setStatus, update, reply, remove };
}
