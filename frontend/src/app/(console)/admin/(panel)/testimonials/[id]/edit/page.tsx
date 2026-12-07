import { TestimonialFormPage } from "@/components/console/testimonials/testimonial-form-page";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminTestimonialEditPage({ params }: PageProps) {
  const { id } = await params;
  return <TestimonialFormPage mode="edit" testimonialId={id} />;
}
