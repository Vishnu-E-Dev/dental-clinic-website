"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createAdminAppointment,
  deleteAdminAppointment,
  deleteAdminAppointments,
  fetchAdminAppointmentById,
  fetchAdminAppointmentDashboard,
  fetchAdminAppointmentStats,
  fetchAdminAppointments,
  fetchAppointmentEmails,
  resendAppointmentEmail,
  setAdminAppointmentStatus,
  updateAdminAppointment,
} from "@/lib/appointments-admin-api";
import { queryKeys } from "@/lib/queryKeys";
import type {
  AppointmentStatus,
  ConsoleAppointment,
  ConsoleAppointmentInput,
} from "@/types/console-appointment";

function patchAppointmentCaches(
  client: ReturnType<typeof useQueryClient>,
  appointment: ConsoleAppointment,
) {
  client.setQueryData<ConsoleAppointment[]>(queryKeys.appointments.list(), (prev) => {
    if (!prev) return [appointment];
    const has = prev.some((a) => a.id === appointment.id);
    return has
      ? prev.map((a) => (a.id === appointment.id ? appointment : a))
      : [appointment, ...prev];
  });
  client.setQueryData(queryKeys.appointments.detail(appointment.id), appointment);
  void client.invalidateQueries({ queryKey: queryKeys.appointments.stats() });
  void client.invalidateQueries({ queryKey: queryKeys.appointments.dashboard() });
  void client.invalidateQueries({ queryKey: queryKeys.dashboard.all });
  void client.invalidateQueries({ queryKey: queryKeys.patients.all });
  void client.invalidateQueries({ queryKey: queryKeys.booking.all });
}

export function useAppointmentsListQuery() {
  return useQuery({
    queryKey: queryKeys.appointments.list(),
    queryFn: fetchAdminAppointments,
    staleTime: 20_000,
  });
}

export function useAppointmentStatsQuery() {
  return useQuery({
    queryKey: queryKeys.appointments.stats(),
    queryFn: fetchAdminAppointmentStats,
    staleTime: 20_000,
  });
}

export function useAppointmentDashboardQuery() {
  return useQuery({
    queryKey: queryKeys.appointments.dashboard(),
    queryFn: fetchAdminAppointmentDashboard,
    staleTime: 20_000,
  });
}

export function useAppointmentDetailQuery(id: string, enabled = true) {
  const client = useQueryClient();
  return useQuery({
    queryKey: queryKeys.appointments.detail(id),
    queryFn: () => fetchAdminAppointmentById(id),
    enabled: Boolean(id) && enabled,
    placeholderData: () => {
      const list = client.getQueryData<ConsoleAppointment[]>(
        queryKeys.appointments.list(),
      );
      return list?.find((a) => a.id === id);
    },
  });
}

export function useAppointmentEmailsQuery(id: string, enabled = true) {
  return useQuery({
    queryKey: queryKeys.appointments.emails(id),
    queryFn: () => fetchAppointmentEmails(id),
    enabled: Boolean(id) && enabled,
    staleTime: 10_000,
  });
}

export function useResendAppointmentEmailMutation(appointmentId: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (emailId: string) => resendAppointmentEmail(emailId),
    onSuccess: () => {
      void client.invalidateQueries({
        queryKey: queryKeys.appointments.emails(appointmentId),
      });
    },
  });
}

export function useAppointmentMutations() {
  const client = useQueryClient();

  const create = useMutation({
    mutationFn: (input: ConsoleAppointmentInput) => createAdminAppointment(input),
    onSuccess: (appointment) => patchAppointmentCaches(client, appointment),
  });

  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: ConsoleAppointmentInput }) =>
      updateAdminAppointment(id, input),
    onSuccess: (appointment) => patchAppointmentCaches(client, appointment),
  });

  const setStatus = useMutation({
    mutationFn: ({
      id,
      status,
      note,
    }: {
      id: string;
      status: AppointmentStatus;
      note?: string;
    }) => setAdminAppointmentStatus(id, status, note),
    onSuccess: (appointment) => patchAppointmentCaches(client, appointment),
  });

  const remove = useMutation({
    mutationFn: (id: string) => deleteAdminAppointment(id),
    onSuccess: (_data, id) => {
      client.setQueryData<ConsoleAppointment[]>(
        queryKeys.appointments.list(),
        (prev) => prev?.filter((a) => a.id !== id),
      );
      client.removeQueries({ queryKey: queryKeys.appointments.detail(id) });
      void client.invalidateQueries({ queryKey: queryKeys.appointments.stats() });
      void client.invalidateQueries({ queryKey: queryKeys.appointments.dashboard() });
      void client.invalidateQueries({ queryKey: queryKeys.dashboard.all });
      void client.invalidateQueries({ queryKey: queryKeys.patients.all });
      void client.invalidateQueries({ queryKey: queryKeys.booking.all });
    },
  });

  const removeMany = useMutation({
    mutationFn: (ids: string[]) => deleteAdminAppointments(ids),
    onSuccess: (_data, ids) => {
      const set = new Set(ids);
      client.setQueryData<ConsoleAppointment[]>(
        queryKeys.appointments.list(),
        (prev) => prev?.filter((a) => !set.has(a.id)),
      );
      void client.invalidateQueries({ queryKey: queryKeys.appointments.stats() });
      void client.invalidateQueries({ queryKey: queryKeys.appointments.dashboard() });
      void client.invalidateQueries({ queryKey: queryKeys.dashboard.all });
      void client.invalidateQueries({ queryKey: queryKeys.patients.all });
      void client.invalidateQueries({ queryKey: queryKeys.booking.all });
    },
  });

  return { create, update, setStatus, remove, removeMany };
}

export function useAppointmentsStore() {
  const list = useAppointmentsListQuery();
  const stats = useAppointmentStatsQuery();
  const mutations = useAppointmentMutations();

  return {
    appointments: list.data ?? [],
    stats: stats.data,
    loading: list.isLoading,
    refreshing: list.isFetching && !list.isLoading,
    error: list.error,
    refresh: () => list.refetch(),
    ...mutations,
  };
}
