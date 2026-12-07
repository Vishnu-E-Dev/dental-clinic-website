import { BlogFormPage } from "@/components/console/blogs/blog-form-page";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminBlogEditPage({ params }: PageProps) {
  const { id } = await params;
  return <BlogFormPage mode="edit" blogId={id} />;
}
