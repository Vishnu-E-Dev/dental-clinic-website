"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";
import {
  archiveAdminPatient,
  createAdminPatient,
  deleteAdminPatient,
  fetchAdminPatientAppointments,
  fetchAdminPatientById,
  fetchAdminPatientStats,
  fetchAdminPatients,
  restoreAdminPatient,
  updateAdminPatient,
} from "@/lib/patients-admin-api";
import { queryKeys } from "@/lib/queryKeys";
import type {
  ConsolePatient,
  ConsolePatientInput,
  PatientListQuery,
  PatientStats,
} from "@/types/console-patient";

function invalidatePatients(client: QueryClient) {
  void client.invalidateQueries({ queryKey: queryKeys.dashboard.all });
  return client.invalidateQueries({ queryKey: queryKeys.patients.all });
}

function patchPatientInCaches(client: QueryClient, patient: ConsolePatient) {
  client.setQueriesData<{ items: ConsolePatient[] }>(
    { queryKey: queryKeys.patients.lists() },
    (prev) => {
      if (!prev?.items) return prev;
      const has = prev.items.some((row) => row.id === patient.id);
      return {
        ...prev,
        items: has
          ? prev.items.map((row) => (row.id === patient.id ? patient : row))
          : prev.items,
      };
    },
  );
  client.setQueryData(queryKeys.patients.detail(patient.id), patient);
}

export function usePatientsListQuery(params: Partial<PatientListQuery>) {
  return useQuery({
    queryKey: queryKeys.patients.list(params as Record<string, string | number | boolean | undefined>),
    queryFn: () => fetchAdminPatients(params),
    staleTime: 20_000,
    placeholderData: (previous) => previous,
  });
}

export function usePatientStatsQuery() {
  return useQuery({
    queryKey: queryKeys.patients.stats(),
    queryFn: fetchAdminPatientStats,
    staleTime: 20_000,
  });
}

export function usePatientDetailQuery(id: string, enabled = true) {
  const client = useQueryClient();
  return useQuery({
    queryKey: queryKeys.patients.detail(id),
    queryFn: () => fetchAdminPatientById(id),
    enabled: Boolean(id) && enabled,
    staleTime: 15_000,
    placeholderData: () => {
      const lists = client.getQueriesData<{ items: ConsolePatient[] }>({
        queryKey: queryKeys.patients.lists(),
      });
      for (const [, data] of lists) {
        const match = data?.items?.find((p) => p.id === id);
        if (match) return match;
      }
      return undefined;
    },
  });
}

export function usePatientAppointmentsQuery(patientId: string, enabled = true) {
  return useQuery({
    queryKey: queryKeys.patients.appointments(patientId),
    queryFn: () => fetchAdminPatientAppointments(patientId),
    enabled: Boolean(patientId) && enabled,
    staleTime: 15_000,
  });
}

export function usePatientMutations() {
  const client = useQueryClient();

  const create = useMutation({
    mutationFn: (input: ConsolePatientInput) => createAdminPatient(input),
    onSuccess: (patient) => {
      client.setQueryData(queryKeys.patients.detail(patient.id), patient);
      void invalidatePatients(client);
    },
  });

  const update = useMutation({
    mutationFn: ({
      id,
      input,
    }: {
      id: string;
      input: Partial<ConsolePatientInput>;
    }) => updateAdminPatient(id, input),
    onSuccess: (patient) => {
      patchPatientInCaches(client, patient);
      void client.invalidateQueries({ queryKey: queryKeys.patients.stats() });
    },
  });

  const archive = useMutation({
    mutationFn: (id: string) => archiveAdminPatient(id),
    onSuccess: (patient) => {
      patchPatientInCaches(client, patient);
      void invalidatePatients(client);
    },
  });

  const restore = useMutation({
    mutationFn: (id: string) => restoreAdminPatient(id),
    onSuccess: (patient) => {
      patchPatientInCaches(client, patient);
      void invalidatePatients(client);
    },
  });

  const remove = useMutation({
    mutationFn: (id: string) => deleteAdminPatient(id),
    onSuccess: (_data, id) => {
      client.removeQueries({ queryKey: queryKeys.patients.detail(id) });
      void invalidatePatients(client);
    },
  });

  return { create, update, archive, restore, remove };
}

/** Facade for mutations and a compact patient picker list. */
export function usePatientsStore() {
  const list = usePatientsListQuery({
    page: 1,
    pageSize: 100,
    includeArchived: false,
    sort: "name-asc",
    search: "",
    patientType: "all",
    appointmentFilter: "all",
    registeredFrom: null,
    registeredTo: null,
  });
  const statsQuery = usePatientStatsQuery();
  const mutations = usePatientMutations();
  const client = useQueryClient();

  const stats: PatientStats | undefined = statsQuery.data;

  return {
    patients: list.data?.items ?? [],
    stats,
    loading: list.isPending && !list.data,
    refreshing: list.isFetching && Boolean(list.data),
    error: list.error,
    refresh: () => invalidatePatients(client),
    ...mutations,
  };
}