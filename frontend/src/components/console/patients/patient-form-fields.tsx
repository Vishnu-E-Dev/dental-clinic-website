"use client";

import type { UseFormReturn } from "react-hook-form";
import { ChevronDown, UserRound } from "lucide-react";
import {
  ConsoleFormCard,
  ConsoleFormField,
  consoleSelectClass,
} from "@/components/console/console-form-primitives";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PHONE_COUNTRY_CODES } from "@/features/booking/constants";
import type { AdminPatientFormValues } from "@/lib/appointment-admin-schema";
import { cn } from "@/lib/utils";

type PatientFormFieldsProps = {
  form: UseFormReturn<AdminPatientFormValues>;
  /** Drawer layout uses tighter cards without step numbers in sidebar flow */
  variant?: "page" | "drawer";
};

export function PatientFormFields({
  form,
  variant = "page",
}: PatientFormFieldsProps) {
  const compact = variant === "drawer";

  return (
    <div className={cn("space-y-5", compact && "space-y-4")}>
      <ConsoleFormCard
        id="patient-form-contact"
        step={1}
        title="Contact information"
        description="Patient identity and reachability for confirmations."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <ConsoleFormField
            label="Full name"
            required
            error={form.formState.errors.fullName?.message}
            className="md:col-span-2"
          >
            <div className="relative">
              <UserRound className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
              <Input
                className="h-11 pl-10"
                placeholder="Full name"
                {...form.register("fullName")}
              />
            </div>
          </ConsoleFormField>
          <ConsoleFormField
            label="Mobile number"
            required
            error={form.formState.errors.phone?.message}
          >
            <div className="flex gap-2">
              <select
                className={cn(
                  consoleSelectClass,
                  "h-11 w-[5.25rem] shrink-0 px-2",
                )}
                {...form.register("phoneCountryCode")}
                aria-label="Country code"
              >
                {PHONE_COUNTRY_CODES.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.code}
                  </option>
                ))}
              </select>
              <Input
                className="h-11 min-w-0 flex-1"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder="9876543210"
                {...form.register("phone")}
              />
            </div>
          </ConsoleFormField>
          <ConsoleFormField
            label="Email address"
            required
            error={form.formState.errors.email?.message}
          >
            <Input
              type="email"
              className="h-11"
              placeholder="name@email.com"
              autoComplete="email"
              {...form.register("email")}
            />
          </ConsoleFormField>
          <ConsoleFormField label="Patient type">
            <div className="relative">
              <select className={consoleSelectClass} {...form.register("patientType")}>
                <option value="new">New patient</option>
                <option value="existing">Existing patient</option>
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-400" />
            </div>
          </ConsoleFormField>
        </div>
      </ConsoleFormCard>

      <ConsoleFormCard
        id="patient-form-notes"
        step={2}
        title="Administrative notes"
        description="Internal notes for front-desk and coordinators only."
      >
        <ConsoleFormField label="Notes">
          <Textarea
            rows={compact ? 4 : 5}
            placeholder="Internal notes visible to staff only…"
            {...form.register("administrativeNotes")}
          />
        </ConsoleFormField>
      </ConsoleFormCard>
    </div>
  );
}