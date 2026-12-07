"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Phone, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PHONE_COUNTRY_CODES } from "@/features/booking/constants";
import {
  bookingPatientSchema,
  type BookingPatientInput,
} from "@/features/booking/schema";
import { cn } from "@/lib/utils";

type PatientStepProps = {
  defaultValues: BookingPatientInput;
  onSubmit: (values: BookingPatientInput) => void;
};

export function PatientStep({ defaultValues, onSubmit }: PatientStepProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<BookingPatientInput>({
    resolver: zodResolver(bookingPatientSchema),
    defaultValues,
    mode: "onBlur",
  });

  const bookingFor = watch("bookingFor");
  const patientType = watch("patientType");

  return (
    <form
      id="booking-patient-form"
      className="space-y-5"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight text-navy">
          Patient details
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 md:text-base">
          Book as a guest — no account required. We only ask for what the clinic
          needs to reach you.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Full name"
          required
          error={errors.fullName?.message}
          className="sm:col-span-2"
        >
          <div className="relative">
            <UserRound className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
            <Input
              {...register("fullName")}
              className="h-11 rounded-xl border-sky-200 pl-10"
              autoComplete="name"
              aria-invalid={Boolean(errors.fullName)}
            />
          </div>
        </Field>

        <Field label="Mobile number" required error={errors.phone?.message}>
          <div className="flex gap-2">
            <select
              {...register("phoneCountryCode")}
              className="h-11 rounded-xl border border-sky-200 bg-white px-2 text-sm"
              aria-label="Country code"
            >
              {PHONE_COUNTRY_CODES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.code}
                </option>
              ))}
            </select>
            <div className="relative flex-1">
              <Phone className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
              <Input
                {...register("phone")}
                className="h-11 rounded-xl border-sky-200 pl-10"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="9876543210"
                aria-invalid={Boolean(errors.phone)}
              />
            </div>
          </div>
        </Field>

        <Field label="Email address" required error={errors.email?.message}>
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
            <Input
              {...register("email")}
              type="email"
              className="h-11 rounded-xl border-sky-200 pl-10"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
            />
          </div>
        </Field>
      </div>

      <fieldset>
        <legend className="text-sm font-semibold text-navy">
          Appointment for <span className="text-destructive">*</span>
        </legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(
            [
              ["self", "Myself"],
              ["someone_else", "Someone else"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() =>
                setValue("bookingFor", value, { shouldValidate: true })
              }
              className={cn(
                "rounded-xl border px-3 py-3 text-sm font-semibold transition-colors",
                bookingFor === value
                  ? "border-primary bg-primary text-white"
                  : "border-sky-200 bg-white text-slate-700 hover:border-primary/40",
              )}
            >
              {label}
            </button>
          ))}
        </div>
        {errors.bookingFor ? (
          <p className="mt-1 text-xs text-destructive">
            {errors.bookingFor.message}
          </p>
        ) : null}
      </fieldset>

      <fieldset>
        <legend className="text-sm font-semibold text-navy">
          Patient type <span className="text-destructive">*</span>
        </legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(
            [
              ["new", "New patient"],
              ["existing", "Existing patient"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() =>
                setValue("patientType", value, { shouldValidate: true })
              }
              className={cn(
                "rounded-xl border px-3 py-3 text-sm font-semibold transition-colors",
                patientType === value
                  ? "border-primary bg-primary text-white"
                  : "border-sky-200 bg-white text-slate-700 hover:border-primary/40",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>

      <Field label="Reason for visiting (optional)" error={errors.reason?.message}>
        <Input
          {...register("reason")}
          className="h-11 rounded-xl border-sky-200"
          placeholder="e.g. Tooth sensitivity, check-up"
        />
      </Field>

      <Field label="Additional message (optional)" error={errors.message?.message}>
        <Textarea
          {...register("message")}
          className="min-h-24 rounded-xl border-sky-200"
          placeholder="Anything the team should know before your visit"
        />
      </Field>

      <Button type="submit" className="sr-only">
        Continue
      </Button>
    </form>
  );
}

function Field({
  label,
  required,
  error,
  children,
  className,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label className="text-sm font-semibold text-navy">
        {label}
        {required ? <span className="text-destructive"> *</span> : null}
      </Label>
      <div className="mt-1.5">{children}</div>
      {error ? <p className="mt-1 text-xs text-destructive">{error}</p> : null}
    </div>
  );
}