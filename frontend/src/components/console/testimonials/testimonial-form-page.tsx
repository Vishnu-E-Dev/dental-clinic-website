"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Eye, ImagePlus, Save, Send, Star, X } from "lucide-react";
import { ConsolePageToolbar } from "@/components/console/console-page-toolbar";
import { TestimonialPreviewDialog } from "@/components/console/testimonials/testimonial-preview-dialog";
import { adminToast } from "@/components/providers/admin-toaster";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { consoleRoutes } from "@/config/console-routes";
import {
  useTestimonialDetailQuery,
  useTestimonialMutations,
} from "@/hooks/use-testimonials-queries";
import {
  TestimonialsApiError,
  type ConsoleTestimonialInput,
} from "@/lib/testimonials-admin-api";
import { cn } from "@/lib/utils";
import type {
  ConsoleTestimonial,
  TestimonialMediaType,
  TestimonialStatus,
} from "@/types/console-testimonial";

type FormValues = {
  patientName: string;
  treatment: string;
  quote: string;
  rating: number;
  imageSrc: string;
  imagePublicId: string;
  mediaType: TestimonialMediaType;
  videoUrl: string;
  featured: boolean;
  status: TestimonialStatus;
};

type TestimonialFormPageProps = {
  mode: "create" | "edit";
  testimonialId?: string;
};

function emptyForm(): FormValues {
  return {
    patientName: "",
    treatment: "",
    quote: "",
    rating: 5,
    imageSrc: "",
    imagePublicId: "",
    mediaType: "image",
    videoUrl: "",
    featured: false,
    status: "pending",
  };
}

function fromItem(item: ConsoleTestimonial): FormValues {
  return {
    patientName: item.patientName,
    treatment: item.treatment,
    quote: item.quote,
    rating: item.rating,
    imageSrc: item.imageSrc,
    imagePublicId: item.imagePublicId ?? "",
    mediaType: item.mediaType,
    videoUrl: item.videoUrl,
    featured: item.featured,
    status: item.status,
  };
}

export function TestimonialFormPage({
  mode,
  testimonialId,
}: TestimonialFormPageProps) {
  const router = useRouter();
  const detailQuery = useTestimonialDetailQuery(
    testimonialId ?? "",
    mode === "edit" && Boolean(testimonialId),
  );
  const existing = detailQuery.data ?? null;
  const { create, update, uploadImage } = useTestimonialMutations();

  const [form, setForm] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>(
    {},
  );
  const [formReady, setFormReady] = useState(mode === "create");
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (mode !== "edit" || !existing) return;
    setForm(fromItem(existing));
    setFormReady(true);
  }, [mode, existing]);

  const saving = create.isPending || update.isPending;
  const loadingEdit =
    mode === "edit" && detailQuery.isPending && !existing;

  function patch<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (form.patientName.trim().length < 2)
      next.patientName = "Enter the patient name.";
    if (form.treatment.trim().length < 2)
      next.treatment = "Enter the related treatment.";
    if (form.quote.trim().length < 12)
      next.quote = "Add the testimonial content.";
    if (form.rating < 1 || form.rating > 5)
      next.rating = "Rating must be between 1 and 5.";
    if (form.mediaType === "image" && !form.imageSrc.trim())
      next.imageSrc = "Add a profile image for image testimonials.";
    if (form.mediaType === "video" && !form.videoUrl.trim())
      next.videoUrl = "Add a video URL for video testimonials.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function buildPreview(): ConsoleTestimonial {
    return {
      id: existing?.id ?? "preview",
      patientName: form.patientName.trim() || "Patient",
      treatment: form.treatment.trim() || "Treatment",
      quote: form.quote.trim(),
      rating: form.rating,
      imageSrc:
        form.imageSrc ||
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      mediaType: form.mediaType,
      videoUrl: form.videoUrl,
      featured: form.featured,
      status: form.status,
      submittedAt: existing?.submittedAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  function buildPayload(status: TestimonialStatus): ConsoleTestimonialInput {
    return {
      patientName: form.patientName.trim(),
      treatment: form.treatment.trim(),
      quote: form.quote.trim(),
      rating: form.rating,
      imageSrc: form.imageSrc.trim() || undefined,
      imagePublicId: form.imagePublicId || undefined,
      mediaType: form.mediaType,
      videoUrl: form.videoUrl.trim(),
      featured: form.featured,
      status,
    };
  }

  async function persist(nextStatus?: TestimonialStatus) {
    if (!validate()) {
      adminToast.error("Please fix the highlighted fields.");
      return;
    }
    const status = nextStatus ?? form.status;
    const payload = buildPayload(status);
    try {
      if (mode === "edit" && testimonialId) {
        await update.mutateAsync({ id: testimonialId, input: payload });
        adminToast.success(
          status === "published" ? "Testimonial published" : "Testimonial saved",
        );
      } else {
        await create.mutateAsync(payload);
        adminToast.success(
          status === "published"
            ? "Testimonial published"
            : "Testimonial saved",
        );
      }
      router.push(consoleRoutes.testimonials);
    } catch (err) {
      adminToast.error(
        err instanceof TestimonialsApiError
          ? err.message
          : "Something went wrong while saving.",
      );
    }
  }

  async function onImageFile(file: File | null) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      adminToast.error("Please choose an image file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      adminToast.error("Image must be 5MB or smaller.");
      return;
    }
    try {
      adminToast.message("Uploading image…");
      const uploaded = await uploadImage.mutateAsync(file);
      patch("imageSrc", uploaded.url);
      patch("imagePublicId", uploaded.publicId || uploaded.storageKey);
      adminToast.success("Profile image uploaded");
    } catch (err) {
      adminToast.error(
        err instanceof TestimonialsApiError
          ? err.message
          : "Image upload failed. Try again.",
      );
    }
  }

  const field =
    "h-10 rounded-xl border-sky-200 bg-[#f8fbff] px-3 text-sm dark:border-slate-700 dark:bg-slate-950/50";

  if (mode === "edit" && detailQuery.isError) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-6 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
        {detailQuery.error instanceof Error
          ? detailQuery.error.message
          : "Could not load this testimonial."}{" "}
        <Link href={consoleRoutes.testimonials} className="underline">
          Back to testimonials
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-8">
      {loadingEdit || !formReady ? (
        <p className="text-sm text-muted-foreground">Loading testimonial…</p>
      ) : null}
      <ConsolePageToolbar>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-8 gap-1 rounded-full px-3 text-xs"
          render={<Link href={consoleRoutes.testimonials} />}
        >
          <ArrowLeft className="size-3.5" />
          Back
        </Button>
        <div className="ml-auto flex flex-wrap items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 gap-1 rounded-full px-3 text-xs"
            disabled={saving}
            onClick={() => setPreviewOpen(true)}
          >
            <Eye className="size-3.5" />
            Preview
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 gap-1 rounded-full px-3 text-xs"
            disabled={saving || loadingEdit || !formReady}
            onClick={() => void persist("pending")}
          >
            <Save className="size-3.5" />
            Save
          </Button>
          <Button
            type="button"
            size="sm"
            className="h-8 gap-1 rounded-full px-3 text-xs"
            disabled={saving || loadingEdit || !formReady}
            onClick={() => void persist("published")}
          >
            <Send className="size-3.5" />
            {saving ? "Saving…" : "Approve & Publish"}
          </Button>
        </div>
      </ConsolePageToolbar>

      <section className="overflow-hidden rounded-[1.35rem] border border-sky-100 bg-[linear-gradient(135deg,#0f2742_0%,#0b4f8a_55%,#176bce_100%)] p-6 text-white dark:border-slate-800">
        <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-sky-100/85 uppercase">
          {mode === "edit" ? "Edit story" : "New story"}
        </p>
        <h1 className="font-heading mt-2 text-[clamp(1.5rem,2.6vw,2rem)] font-bold tracking-[-0.03em]">
          {mode === "edit" ? "Edit Testimonial" : "Add Testimonial"}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-sky-50/90">
          Capture the same fields shown on homepage and Patient Corner cards —
          name, treatment, rating, quote, profile image, and optional video.
        </p>
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <section className="space-y-4 rounded-2xl border border-sky-100 bg-white/90 p-5 dark:border-slate-800 dark:bg-slate-950/50">
          <h2 className="font-heading text-base font-semibold text-navy dark:text-slate-100">
            Patient details
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="tst-name">Patient name</Label>
              <Input
                id="tst-name"
                value={form.patientName}
                className={field}
                onChange={(e) => patch("patientName", e.target.value)}
              />
              {errors.patientName ? (
                <p className="text-sm text-red-600">{errors.patientName}</p>
              ) : null}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tst-treatment">Treatment</Label>
              <Input
                id="tst-treatment"
                value={form.treatment}
                className={field}
                placeholder="Cosmetic Dentistry"
                onChange={(e) => patch("treatment", e.target.value)}
              />
              {errors.treatment ? (
                <p className="text-sm text-red-600">{errors.treatment}</p>
              ) : null}
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="tst-quote">Testimonial content</Label>
              <Textarea
                id="tst-quote"
                rows={5}
                value={form.quote}
                className="rounded-xl border-sky-200 bg-[#f8fbff] dark:border-slate-700 dark:bg-slate-950/50"
                placeholder="Share the patient feedback shown on the website…"
                onChange={(e) => patch("quote", e.target.value)}
              />
              {errors.quote ? (
                <p className="text-sm text-red-600">{errors.quote}</p>
              ) : null}
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label>Star rating</Label>
              <div className="flex flex-wrap items-center gap-1.5">
                {Array.from({ length: 5 }).map((_, i) => {
                  const value = i + 1;
                  return (
                    <button
                      key={value}
                      type="button"
                      className="rounded-lg p-1.5 hover:bg-sky-50 dark:hover:bg-slate-800"
                      onClick={() => patch("rating", value)}
                      aria-label={`${value} stars`}
                    >
                      <Star
                        className={
                          value <= form.rating
                            ? "size-6 fill-amber-400 text-amber-400"
                            : "size-6 text-slate-300"
                        }
                      />
                    </button>
                  );
                })}
                <span className="ml-2 text-sm text-slate-500">
                  {form.rating} / 5
                </span>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tst-media">Media type</Label>
              <select
                id="tst-media"
                value={form.mediaType}
                className={cn(field, "w-full")}
                onChange={(e) =>
                  patch("mediaType", e.target.value as TestimonialMediaType)
                }
              >
                <option value="image">Image testimonial</option>
                <option value="video">Video testimonial</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tst-status">Status</Label>
              <select
                id="tst-status"
                value={form.status}
                className={cn(field, "w-full")}
                onChange={(e) =>
                  patch("status", e.target.value as TestimonialStatus)
                }
              >
                <option value="pending">Pending</option>
                <option value="published">Published</option>
                <option value="hidden">Hidden</option>
              </select>
            </div>
            {form.mediaType === "video" ? (
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="tst-video">Video URL</Label>
                <Input
                  id="tst-video"
                  value={form.videoUrl}
                  className={field}
                  placeholder="https://www.youtube.com/watch?v=…"
                  onChange={(e) => patch("videoUrl", e.target.value)}
                />
                {errors.videoUrl ? (
                  <p className="text-sm text-red-600">{errors.videoUrl}</p>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    Optional for future website video stories; image still used
                    as the card thumbnail.
                  </p>
                )}
              </div>
            ) : null}
          </div>
        </section>

        <aside className="space-y-5 xl:sticky xl:top-24 xl:self-start">
          <section className="space-y-3 rounded-2xl border border-sky-100 bg-white/90 p-4 dark:border-slate-800 dark:bg-slate-950/50">
            <h2 className="font-heading text-sm font-semibold text-navy dark:text-slate-100">
              Profile image
            </h2>
            <div className="relative mx-auto size-28 overflow-hidden rounded-full border border-dashed border-sky-200 bg-sky-50/50 dark:border-slate-700">
              {form.imageSrc ? (
                <>
                  <Image
                    src={form.imageSrc}
                    alt={form.patientName || "Patient"}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                  <button
                    type="button"
                    className="absolute top-1 right-1 inline-flex size-7 items-center justify-center rounded-full bg-white/90 text-navy shadow"
                    onClick={() => patch("imageSrc", "")}
                    aria-label="Remove image"
                  >
                    <X className="size-3.5" />
                  </button>
                </>
              ) : (
                <div className="flex h-full items-center justify-center text-sky-600">
                  <ImagePlus className="size-6" />
                </div>
              )}
            </div>
            <Input
              value={form.imageSrc}
              placeholder="https://… or upload"
              className={field}
              onChange={(e) => patch("imageSrc", e.target.value)}
            />
            {errors.imageSrc ? (
              <p className="text-sm text-red-600">{errors.imageSrc}</p>
            ) : null}
            <label className="inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-sky-200 bg-white px-3 text-xs font-medium text-navy hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
              <ImagePlus className="size-3.5" />
              Upload image
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => void onImageFile(e.target.files?.[0] ?? null)}
              />
            </label>
          </section>

          <section className="space-y-3 rounded-2xl border border-sky-100 bg-white/90 p-4 dark:border-slate-800 dark:bg-slate-950/50">
            <h2 className="font-heading text-sm font-semibold text-navy dark:text-slate-100">
              Visibility
            </h2>
            <label className="flex items-center justify-between gap-3 text-sm">
              <span>Featured testimonial</span>
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => patch("featured", e.target.checked)}
                className="size-4 accent-[#0b4f8a]"
              />
            </label>
            <p className="text-xs text-muted-foreground">
              Featured stories are prioritised for homepage and Patient Corner
              placements.
            </p>
          </section>
        </aside>
      </div>

      <TestimonialPreviewDialog
        testimonial={buildPreview()}
        open={previewOpen}
        onOpenChange={setPreviewOpen}
      />
    </div>
  );
}
