"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save, UserRound } from "lucide-react";
import { PatientFormFields } from "@/components/console/patients/patient-form-fields";
import { ConsoleFormPageLayout } from "@/components/console/console-form-page-layout";
import { ConsoleFormSidebarHero } from "@/components/console/console-form-step-sidebar";
import { ConsolePageToolbar } from "@/components/console/console-page-toolbar";
import {
  ConsoleDiscardDialog,
  consoleFormToolbarCancelClass,
  consoleFormToolbarSaveClass,
} from "@/components/console/console-form-primitives";
import { adminToast } from "@/components/providers/admin-toaster";
import { Button } from "@/components/ui/button";
import { consoleRoutes } from "@/config/console-routes";
import { cn } from "@/lib/utils";
import { useUnsavedFormGuard } from "@/hooks/use-unsaved-form-guard";
import { usePatientMutations } from "@/hooks/use-patients-queries";
import { patientInitials } from "@/lib/console-patients";
import {
  adminPatientSchema,
  type AdminPatientFormValues,
} from "@/lib/appointment-admin-schema";
import { PatientsApiError } from "@/lib/patients-admin-api";

const FORM_ID = "patient-admin-form";

const PATIENT_FORM_STEPS = [
  { id: "patient-form-contact", label: "Contact Information" },
  { id: "patient-form-notes", label: "Administrative Notes" },
] as const;

/** Full-page create flow. Edits use `PatientFormDialog`. */
export function PatientForm() {
  const router = useRouter();
  const { create } = usePatientMutations();

  const listHref = consoleRoutes.patients;

  const form = useForm<AdminPatientFormValues>({
    resolver: zodResolver(adminPatientSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      fullName: "",
      phoneCountryCode: "+91",
      phone: "",
      email: "",
      patientType: "new",
      administrativeNotes: "",
    },
  });

  const fullName = form.watch("fullName");
  const initials = patientInitials(fullName || "Patient");

  const isDirty = form.formState.isDirty;
  const { discardOpen, setDiscardOpen, requestNavigate, confirmDiscard } =
    useUnsavedFormGuard(isDirty);

  const isSaving = create.isPending;

  function applyFieldErrors(error: unknown) {
    if (!(error instanceof PatientsApiError) || !error.errors) return;
    for (const [key, messages] of Object.entries(error.errors)) {
      const message = Array.isArray(messages) ? messages[0] : messages;
      if (!message) continue;
      if (key in form.getValues()) {
        form.setError(key as keyof AdminPatientFormValues, { type: "server", message });
      }
    }
  }

  async function onSubmit(values: AdminPatientFormValues) {
    try {
      const created = await create.mutateAsync(values);
      adminToast.success("Patient created");
      form.reset(values);
      router.push(consoleRoutes.patientDetail(created.id));
    } catch (e) {
      applyFieldErrors(e);
      adminToast.error(e instanceof Error ? e.message : "Save failed");
    }
  }

  function handleCancel() {
    requestNavigate(listHref);
  }

  return (
    <>
      <form
        id={FORM_ID}
        noValidate
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full space-y-3 pb-6 [&_input]:placeholder:text-[0.8125rem] [&_textarea]:placeholder:text-[0.8125rem]"
      >
        <ConsolePageToolbar>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleCancel}
            className={consoleFormToolbarCancelClass}
          >
            Cancel
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={isSaving}
            className={cn(consoleFormToolbarSaveClass, "gap-1.5")}
            onClick={() => void form.handleSubmit(onSubmit)()}
          >
            <Save className="size-4" />
            {isSaving ? "Saving…" : "Save Patient"}
          </Button>
        </ConsolePageToolbar>

        <ConsoleFormPageLayout
          steps={[...PATIENT_FORM_STEPS]}
          sidebarHeader={
            <ConsoleFormSidebarHero>
              <span className="flex size-[7.25rem] items-center justify-center rounded-full bg-gradient-to-br from-[#0b4f8a] to-[#176bce] text-2xl font-bold text-white shadow-[0_10px_28px_rgb(37_99_235/0.18)] ring-4 ring-white">
                {initials || <UserRound className="size-10" />}
              </span>
              <span className="mt-4 text-[0.98rem] font-semibold tracking-tight text-[#0f2742]">
                Patient profile
              </span>
              <span className="mt-1 text-[0.78rem] text-[#64748b]">
                {fullName.trim() || "Enter name in step 1"}
              </span>
              <span className="mt-3 inline-flex rounded-full bg-white/80 px-3 py-1 text-[0.68rem] font-medium tracking-wide text-[#64748b] shadow-sm ring-1 ring-[#dbe7f5]">
                Demo registry · same fields as website booking
              </span>
            </ConsoleFormSidebarHero>
          }
        >
          <PatientFormFields form={form} variant="page" />
        </ConsoleFormPageLayout>
      </form>

      <ConsoleDiscardDialog
        open={discardOpen}
        onOpenChange={setDiscardOpen}
        onConfirm={confirmDiscard}
        entityLabel="patient record"
      />
    </>
  );
}