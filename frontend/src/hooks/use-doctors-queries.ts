"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";
import {
  bulkDeleteAdminDoctors,
  createAdminDoctor,
  deleteAdminDoctor,
  duplicateAdminDoctor,
  fetchAdminDoctorById,
  fetchAdminDoctorStats,
  fetchAdminDoctors,
  setAdminDoctorsActive,
  toggleAdminDoctorActive,
  updateAdminDoctor,
  uploadAdminDoctorImage,
} from "@/lib/doctors-admin-api";
import {
  readDoctorsListCache,
  writeDoctorsListCache,
} from "@/lib/doctors-cache";
import { queryKeys, doctorKeys } from "@/lib/queryKeys";
import type {
  ConsoleDoctor,
  ConsoleDoctorInput,
  DoctorStats,
} from "@/types/console-doctor";

export { doctorKeys, queryKeys };

function invalidateDoctors(client: QueryClient) {
  void client.invalidateQueries({ queryKey: queryKeys.dashboard.all });
  return client.invalidateQueries({ queryKey: queryKeys.doctors.all });
}

function patchDoctorInCaches(client: QueryClient, doctor: ConsoleDoctor) {
  client.setQueryData<ConsoleDoctor[]>(queryKeys.doctors.list(), (prev) => {
    const updated = prev
      ? prev.map((row) => (row.id === doctor.id ? doctor : row))
      : prev;
    if (updated) writeDoctorsListCache(updated);
    return updated;
  });
  client.setQueryData(queryKeys.doctors.detail(doctor.id), doctor);
}

function removeDoctorFromCaches(client: QueryClient, id: string) {
  client.setQueryData<ConsoleDoctor[]>(queryKeys.doctors.list(), (prev) => {
    const updated = prev ? prev.filter((row) => row.id !== id) : prev;
    if (updated) writeDoctorsListCache(updated);
    return updated;
  });
  client.removeQueries({ queryKey: queryKeys.doctors.detail(id) });
}

export function useDoctorsListQuery() {
  return useQuery({
    queryKey: queryKeys.doctors.list(),
    queryFn: async () => {
      const data = await fetchAdminDoctors();
      writeDoctorsListCache(data);
      return data;
    },
    staleTime: 60_000,
    gcTime: 10 * 60_000,
    placeholderData: (previous) => previous,
    initialData: () => readDoctorsListCache()?.data,
    initialDataUpdatedAt: () => readDoctorsListCache()?.updatedAt,
  });
}

export function useDoctorStatsQuery(enabled = true) {
  return useQuery({
    queryKey: queryKeys.doctors.stats(),
    queryFn: fetchAdminDoctorStats,
    staleTime: 60_000,
    gcTime: 10 * 60_000,
    enabled,
    placeholderData: (previous) => previous,
  });
}

export function useDoctorDetailQuery(id: string, enabled = true) {
  const client = useQueryClient();
  return useQuery({
    queryKey: queryKeys.doctors.detail(id),
    queryFn: () => fetchAdminDoctorById(id),
    enabled: Boolean(id) && enabled,
    staleTime: 30_000,
    placeholderData: () => {
      const list = client.getQueryData<ConsoleDoctor[]>(
        queryKeys.doctors.list(),
      );
      return list?.find((doctor) => doctor.id === id);
    },
  });
}

export function useDoctorMutations() {
  const client = useQueryClient();

  const create = useMutation({
    mutationFn: (input: ConsoleDoctorInput) => createAdminDoctor(input),
    onSuccess: (doctor) => {
      client.setQueryData<ConsoleDoctor[]>(queryKeys.doctors.list(), (prev) => {
        const updated = prev ? [doctor, ...prev] : [doctor];
        writeDoctorsListCache(updated);
        return updated;
      });
      client.setQueryData(queryKeys.doctors.detail(doctor.id), doctor);
      void client.invalidateQueries({ queryKey: queryKeys.doctors.stats() });
    },
  });

  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: ConsoleDoctorInput }) =>
      updateAdminDoctor(id, input),
    onSuccess: (doctor) => {
      patchDoctorInCaches(client, doctor);
      void client.invalidateQueries({ queryKey: queryKeys.doctors.stats() });
    },
  });

  const remove = useMutation({
    mutationFn: (id: string) => deleteAdminDoctor(id),
    onSuccess: (_data, id) => {
      removeDoctorFromCaches(client, id);
      void client.invalidateQueries({ queryKey: queryKeys.doctors.stats() });
    },
  });

  const removeMany = useMutation({
    mutationFn: (ids: string[]) => bulkDeleteAdminDoctors(ids),
    onSuccess: (_result, ids) => {
      const idSet = new Set(ids);
      client.setQueryData<ConsoleDoctor[]>(queryKeys.doctors.list(), (prev) => {
        const updated = prev
          ? prev.filter((row) => !idSet.has(row.id))
          : prev;
        if (updated) writeDoctorsListCache(updated);
        return updated;
      });
      ids.forEach((id) =>
        client.removeQueries({ queryKey: queryKeys.doctors.detail(id) }),
      );
      void client.invalidateQueries({ queryKey: queryKeys.doctors.stats() });
    },
  });

  const toggleActive = useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      toggleAdminDoctorActive(id, isActive),
    onMutate: async ({ id, isActive }) => {
      await client.cancelQueries({ queryKey: queryKeys.doctors.list() });
      const previous = client.getQueryData<ConsoleDoctor[]>(
        queryKeys.doctors.list(),
      );
      client.setQueryData<ConsoleDoctor[]>(queryKeys.doctors.list(), (prev) =>
        prev
          ? prev.map((row) =>
              row.id === id ? { ...row, isActive } : row,
            )
          : prev,
      );
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        client.setQueryData(queryKeys.doctors.list(), context.previous);
      }
    },
    onSuccess: (doctor) => {
      patchDoctorInCaches(client, doctor);
      void client.invalidateQueries({ queryKey: queryKeys.doctors.stats() });
    },
  });

  const setActiveMany = useMutation({
    mutationFn: ({
      ids,
      isActive,
    }: {
      ids: string[];
      isActive: boolean;
    }) => setAdminDoctorsActive(ids, isActive),
    onMutate: async ({ ids, isActive }) => {
      await client.cancelQueries({ queryKey: queryKeys.doctors.list() });
      const previous = client.getQueryData<ConsoleDoctor[]>(
        queryKeys.doctors.list(),
      );
      const idSet = new Set(ids);
      client.setQueryData<ConsoleDoctor[]>(queryKeys.doctors.list(), (prev) =>
        prev
          ? prev.map((row) =>
              idSet.has(row.id) ? { ...row, isActive } : row,
            )
          : prev,
      );
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        client.setQueryData(queryKeys.doctors.list(), context.previous);
      }
    },
    onSuccess: () => {
      void invalidateDoctors(client);
    },
  });

  const duplicate = useMutation({
    mutationFn: (id: string) => duplicateAdminDoctor(id),
    onSuccess: (doctor) => {
      client.setQueryData<ConsoleDoctor[]>(queryKeys.doctors.list(), (prev) => {
        const updated = prev ? [doctor, ...prev] : [doctor];
        writeDoctorsListCache(updated);
        return updated;
      });
      client.setQueryData(queryKeys.doctors.detail(doctor.id), doctor);
      void client.invalidateQueries({ queryKey: queryKeys.doctors.stats() });
    },
  });

  const uploadImage = useMutation({
    mutationFn: (file: File) => uploadAdminDoctorImage(file),
  });

  return {
    create,
    update,
    remove,
    removeMany,
    toggleActive,
    setActiveMany,
    duplicate,
    uploadImage,
    invalidate: () => invalidateDoctors(client),
  };
}

/** Facade matching the previous Context store API for gradual migration. */
export function useDoctorsStore() {
  const listQuery = useDoctorsListQuery();
  // Stats come from the list on first paint; soft-refresh remote stats in background.
  const statsQuery = useDoctorStatsQuery(Boolean(listQuery.data?.length));
  const mutations = useDoctorMutations();
  const client = useQueryClient();

  const doctors = listQuery.data ?? [];
  const stats: DoctorStats | null = statsQuery.data ?? null;
  const loading = listQuery.isPending && !listQuery.data;
  const refreshing = listQuery.isFetching && Boolean(listQuery.data);
  const error =
    listQuery.error instanceof Error ? listQuery.error.message : null;

  return {
    doctors,
    stats,
    loading,
    refreshing,
    error,
    refresh: async () => {
      await client.invalidateQueries({ queryKey: queryKeys.doctors.list() });
      void client.invalidateQueries({ queryKey: queryKeys.doctors.stats() });
    },
    getById: (id: string) => {
      const cached = client.getQueryData<ConsoleDoctor>(
        queryKeys.doctors.detail(id),
      );
      if (cached) return cached;
      return doctors.find((doctor) => doctor.id === id);
    },
    createDoctor: async (input: ConsoleDoctorInput) =>
      mutations.create.mutateAsync(input),
    updateDoctor: async (id: string, input: ConsoleDoctorInput) =>
      mutations.update.mutateAsync({ id, input }),
    deleteDoctor: async (id: string) => {
      await mutations.remove.mutateAsync(id);
      return true;
    },
    deleteMany: async (ids: string[]) => {
      const result = await mutations.removeMany.mutateAsync(ids);
      return result.deleted;
    },
    toggleActive: async (id: string) => {
      const current = doctors.find((d) => d.id === id);
      if (!current) return null;
      return mutations.toggleActive.mutateAsync({
        id,
        isActive: !current.isActive,
      });
    },
    duplicate: async (id: string) => mutations.duplicate.mutateAsync(id),
    setActiveMany: async (ids: string[], isActive: boolean) => {
      const result = await mutations.setActiveMany.mutateAsync({
        ids,
        isActive,
      });
      return result.updated;
    },
  };
}
