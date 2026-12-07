"use client";

import Image from "next/image";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Clock3, LoaderCircle, Send } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactFormContent } from "@/data/contact";
import {
  contactInquirySchema,
  type ContactInquiryInput,
} from "@/lib/contact/schema";
import { cn } from "@/lib/utils";

type FormValues = ContactInquiryInput;

const fieldClassName =
  "h-12 rounded-xl border-sky-200/90 bg-[#f8fbff] px-4 text-[0.95rem] shadow-[inset_0_1px_0_rgb(255_255_255/0.9)] transition-[border-color,background-color,box-shadow] duration-300 placeholder:text-slate-400 focus-visible:border-primary/50 focus-visible:bg-white focus-visible:ring-[3px] focus-visible:ring-primary/15";

export function ContactForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [successId, setSuccessId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(contactInquirySchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      inquiryType: "general",
      message: "",
      website: "",
    },
  });

  const locked = isSubmitting || Boolean(successId);

  async function onSubmit(values: FormValues) {
    if (isSubmitting || successId) return;
    setServerError(null);
    setNotice(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          source: "contact_page",
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        id?: string;
        error?: string;
        notice?: string;
        duplicate?: boolean;
      };

      if (!response.ok || !payload.ok) {
        setServerError(
          payload.error ||
            "We could not send your message right now. Please try again.",
        );
        return;
      }

      setSuccessId(payload.id || "sent");
      if (payload.duplicate) {
        setNotice(
          "We already received this message recently. Our team will get back to you shortly.",
        );
      } else if (payload.notice) {
        setNotice(payload.notice);
      }
      reset({
        fullName: "",
        email: "",
        phone: "",
        subject: "",
        inquiryType: "general",
        message: "",
        website: "",
      });
    } catch {
      setServerError(
        "Network error while sending your message. Please check your connection and try again.",
      );
    }
  }

  return (
    <SectionWrapper
      id="contact-form"
      tone="muted"
      className="relative scroll-mt-28 overflow-x-clip"
      aria-labelledby="contact-form-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgb(14_165_233/0.1),transparent_45%),radial-gradient(ellipse_at_90%_80%,rgb(15_39_66/0.05),transparent_40%)]"
        aria-hidden
      />

      <div className="relative grid items-stretch gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 xl:gap-12">
        <ScrollReveal className="flex flex-col gap-4">
          <div className="relative min-h-[22rem] flex-1 overflow-hidden rounded-[1.5rem] lg:min-h-full">
            <Image
              src={contactFormContent.image.src}
              alt={contactFormContent.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
              priority={false}
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(15_39_66/0.12)_0%,rgb(15_39_66/0.78)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-8">
              <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-sky-200 uppercase">
                {contactFormContent.panelEyebrow}
              </p>
              <p className="font-heading mt-3 max-w-sm text-[1.65rem] leading-snug font-bold tracking-tight sm:text-[1.85rem]">
                {contactFormContent.panelTitle}
              </p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1.5 text-sm text-sky-50 ring-1 ring-white/20 backdrop-blur-sm">
                <Clock3 className="size-3.5" aria-hidden />
                {contactFormContent.panelNote}
              </p>
            </div>
          </div>

          <div className="relative hidden h-40 overflow-hidden rounded-[1.25rem] sm:block lg:h-44">
            <Image
              src={contactFormContent.supportingImage.src}
              alt={contactFormContent.supportingImage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(15_39_66/0.45)_0%,rgb(15_39_66/0.15)_100%)]" />
            <p className="absolute bottom-4 left-5 max-w-xs text-sm font-medium text-white/95">
              Calm consultations with clear next steps for every inquiry.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.06}>
          <div className="relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-sky-200/80 bg-white shadow-[0_24px_56px_rgb(15_39_66/0.09)]">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent"
              aria-hidden
            />

            <div className="relative flex flex-1 flex-col p-6 sm:p-8 lg:p-9">
              <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-primary uppercase">
                {contactFormContent.eyebrow}
              </p>
              <h2
                id="contact-form-heading"
                className="font-heading mt-2 text-[clamp(1.55rem,2.4vw,2.05rem)] font-bold tracking-[-0.03em] text-navy"
              >
                {contactFormContent.title}
              </h2>
              <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
                {contactFormContent.description}
              </p>

              {successId ? (
                <div
                  className="mt-8 rounded-[1.2rem] border border-emerald-200/90 bg-[linear-gradient(165deg,#ecfdf5_0%,#f8fffb_100%)] p-5"
                  role="status"
                  aria-live="polite"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-[0_12px_24px_rgb(5_150_105/0.25)]">
                      <CheckCircle2 className="size-5" aria-hidden />
                    </span>
                    <div>
                      <p className="font-heading text-lg font-bold text-navy">
                        Message sent
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        Thank you. The clinic team will follow up during
                        published hours.
                      </p>
                      {notice ? (
                        <p className="mt-2 text-xs text-slate-500">{notice}</p>
                      ) : null}
                      <Button
                        className="mt-5 rounded-full"
                        variant="outline"
                        onClick={() => {
                          setSuccessId(null);
                          setNotice(null);
                        }}
                      >
                        Send another message
                      </Button>
                    </div>
                  </div>
                </div>
              ) : null}

              <form
                className={cn("mt-7 flex flex-1 flex-col space-y-5", successId && "hidden")}
                onSubmit={handleSubmit(onSubmit)}
                noValidate
              >
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden
                  className="hidden"
                  {...register("website")}
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="Full name"
                    htmlFor="fullName"
                    error={errors.fullName?.message}
                  >
                    <Input
                      id="fullName"
                      autoComplete="name"
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      disabled={locked}
                      className={fieldClassName}
                      {...register("fullName")}
                    />
                  </Field>
                  <Field
                    label="Email"
                    htmlFor="email"
                    error={errors.email?.message}
                  >
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      disabled={locked}
                      className={fieldClassName}
                      {...register("email")}
                    />
                  </Field>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="Phone"
                    htmlFor="phone"
                    error={errors.phone?.message}
                  >
                    <Input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 …"
                      aria-invalid={Boolean(errors.phone)}
                      disabled={locked}
                      className={fieldClassName}
                      {...register("phone")}
                    />
                  </Field>
                  <Field
                    label="Inquiry type"
                    htmlFor="inquiryType"
                    error={errors.inquiryType?.message}
                  >
                    <select
                      id="inquiryType"
                      className={cn(
                        fieldClassName,
                        "w-full outline-none disabled:opacity-50 aria-invalid:border-destructive",
                      )}
                      aria-invalid={Boolean(errors.inquiryType)}
                      disabled={locked}
                      {...register("inquiryType")}
                    >
                      {contactFormContent.inquiryOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field
                  label="Subject"
                  htmlFor="subject"
                  error={errors.subject?.message}
                >
                  <Input
                    id="subject"
                    placeholder="How can we help?"
                    aria-invalid={Boolean(errors.subject)}
                    disabled={locked}
                    className={fieldClassName}
                    {...register("subject")}
                  />
                </Field>

                <Field
                  label="Message"
                  htmlFor="message"
                  error={errors.message?.message}
                >
                  <Textarea
                    id="message"
                    rows={4}
                    placeholder="Share a little context so we can reply clearly…"
                    aria-invalid={Boolean(errors.message)}
                    disabled={locked}
                    className={cn(
                      fieldClassName,
                      "min-h-[7.5rem] py-3.5 leading-relaxed",
                    )}
                    {...register("message")}
                  />
                </Field>

                {serverError ? (
                  <p
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                    role="alert"
                  >
                    {serverError}
                  </p>
                ) : null}

                <div className="mt-auto flex flex-col gap-3 border-t border-sky-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    type="submit"
                    size="lg"
                    className="h-12 rounded-full px-8 text-[0.95rem] shadow-[0_16px_34px_rgb(11_79_138/0.22)]"
                    disabled={locked}
                  >
                    {isSubmitting ? (
                      <>
                        <LoaderCircle className="size-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="size-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                  <p className="text-xs leading-relaxed text-slate-500 sm:max-w-[14rem] sm:text-right">
                    Replies during published clinic hours.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label
        htmlFor={htmlFor}
        className="text-[0.78rem] font-semibold tracking-[0.04em] text-navy uppercase"
      >
        {label}
      </Label>
      {children}
      {error ? (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
