"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createAdminBlog,
  deleteAdminBlog,
  fetchAdminBlogById,
  fetchAdminBlogs,
  fetchAdminBlogStats,
  setAdminBlogFeatured,
  setAdminBlogStatus,
  setAdminBlogTrending,
  updateAdminBlog,
  uploadAdminBlogImage,
  type BlogListQuery,
  type ConsoleBlogInput,
} from "@/lib/blogs-admin-api";
import { queryKeys } from "@/lib/queryKeys";
import type { BlogStatus, ConsoleBlog } from "@/types/console-blog";

function invalidateBlogCaches(
  client: ReturnType<typeof useQueryClient>,
  blog?: ConsoleBlog,
) {
  void client.invalidateQueries({ queryKey: queryKeys.blogs.lists() });
  void client.invalidateQueries({ queryKey: queryKeys.blogs.stats() });
  void client.invalidateQueries({ queryKey: queryKeys.publicBlogs.all });
  void client.invalidateQueries({ queryKey: queryKeys.dashboard.all });
  if (blog) {
    client.setQueryData(queryKeys.blogs.detail(blog.id), blog);
  }
}

export function useBlogsListQuery(params: BlogListQuery) {
  return useQuery({
    queryKey: queryKeys.blogs.list(
      params as unknown as Record<string, string | number | boolean | undefined>,
    ),
    queryFn: () => fetchAdminBlogs(params),
    staleTime: 15_000,
    placeholderData: (prev) => prev,
  });
}

export function useBlogStatsQuery() {
  return useQuery({
    queryKey: queryKeys.blogs.stats(),
    queryFn: fetchAdminBlogStats,
    staleTime: 20_000,
  });
}

export function useBlogDetailQuery(id: string, enabled = true) {
  const client = useQueryClient();
  return useQuery({
    queryKey: queryKeys.blogs.detail(id),
    queryFn: () => fetchAdminBlogById(id),
    enabled: Boolean(id) && enabled,
    placeholderData: () => {
      const lists = client.getQueriesData<{ data: ConsoleBlog[] }>({
        queryKey: queryKeys.blogs.lists(),
      });
      for (const [, value] of lists) {
        const match = value?.data?.find((row) => row.id === id);
        if (match) return match;
      }
      return undefined;
    },
  });
}

export function useBlogMutations() {
  const client = useQueryClient();

  const create = useMutation({
    mutationFn: (input: ConsoleBlogInput) => createAdminBlog(input),
    onSuccess: (blog) => invalidateBlogCaches(client, blog),
  });

  const update = useMutation({
    mutationFn: ({
      id,
      input,
    }: {
      id: string;
      input: Partial<ConsoleBlogInput>;
    }) => updateAdminBlog(id, input),
    onSuccess: (blog) => invalidateBlogCaches(client, blog),
  });

  const remove = useMutation({
    mutationFn: (id: string) => deleteAdminBlog(id),
    onSuccess: (_data, id) => {
      client.removeQueries({ queryKey: queryKeys.blogs.detail(id) });
      void client.invalidateQueries({ queryKey: queryKeys.blogs.lists() });
      void client.invalidateQueries({ queryKey: queryKeys.blogs.stats() });
      void client.invalidateQueries({ queryKey: queryKeys.publicBlogs.all });
    },
  });

  const setStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: BlogStatus }) =>
      setAdminBlogStatus(id, status),
    onSuccess: (blog) => invalidateBlogCaches(client, blog),
  });

  const setFeatured = useMutation({
    mutationFn: ({ id, featured }: { id: string; featured: boolean }) =>
      setAdminBlogFeatured(id, featured),
    onSuccess: (blog) => invalidateBlogCaches(client, blog),
  });

  const setTrending = useMutation({
    mutationFn: ({ id, trending }: { id: string; trending: boolean }) =>
      setAdminBlogTrending(id, trending),
    onSuccess: (blog) => invalidateBlogCaches(client, blog),
  });

  const uploadImage = useMutation({
    mutationFn: (file: File) => uploadAdminBlogImage(file),
  });

  return {
    create,
    update,
    remove,
    setStatus,
    setFeatured,
    setTrending,
    uploadImage,
  };
}
