"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { PatientFormFields } from "@/components/console/patients/patient-form-fields";
import { ConsoleSlidePanel } from "@/components/console/console-slide-panel";
import { adminToast } from "@/components/providers/admin-toaster";
import { Button } from "@/components/ui/button";
import {
  usePatientDetailQuery,
  usePatientMutations,
} from "@/hooks/use-patients-queries";
import {
  adminPatientSchema,
  type AdminPatientFormValues,
} from "@/lib/appointment-admin-schema";
import { PatientsApiError } from "@/lib/patients-admin-api";
import { usePatientsListUi } from "@/stores/patientsUI.store";
import type { ConsolePatient } from "@/types/console-patient";

function patientToForm(patient: ConsolePatient): AdminPatientFormValues {
  return {
    fullName: patient.fullName,
    phoneCountryCode: patient.phoneCountryCode,
    phone: patient.phone,
    email: patient.email,
    patientType: patient.patientType,
    administrativeNotes: patient.administrativeNotes,
  };
}

/** Edit only — new patients use `/admin/patients/add`. */
export function PatientFormDialog() {
  const { formOpen, editingId, closeForm } = usePatientsListUi();
  const { data: editing, isLoading } = usePatientDetailQuery(
    editingId ?? "",
    Boolean(formOpen && editingId),
  );
  const { update } = usePatientMutations();

  const form = useForm<AdminPatientFormValues>({
    resolver: zodResolver(adminPatientSchema),
    defaultValues: {
      fullName: "",
      phoneCountryCode: "+91",
      phone: "",
      email: "",
      patientType: "new",
      administrativeNotes: "",
    },
  });

  useEffect(() => {
    if (!formOpen || !editing) return;
    form.reset(patientToForm(editing));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formOpen, editing]);

  async function onSubmit(values: AdminPatientFormValues) {
    if (!editing) return;
    try {
      await update.mutateAsync({ id: editing.id, input: values });
      adminToast.success("Patient updated");
      closeForm();
    } catch (e) {
      if (e instanceof PatientsApiError && e.errors) {
        for (const [key, messages] of Object.entries(e.errors)) {
          const message = Array.isArray(messages) ? messages[0] : messages;
          if (message && key in form.getValues()) {
            form.setError(key as keyof AdminPatientFormValues, {
              type: "server",
              message,
            });
          }
        }
      }
      adminToast.error(e instanceof Error ? e.message : "Save failed");
    }
  }

  if (!formOpen) return null;

  return (
    <ConsoleSlidePanel
      open={formOpen}
      onOpenChange={(open) => !open && closeForm()}
      title="Edit patient"
      description="Update registry details. New patients are added from the Add Patient page."
      size="half"
    >
      {isLoading && !editing ? (
        <p className="text-sm text-muted-foreground">Loading patient…</p>
      ) : (
        <form className="space-y-6" noValidate onSubmit={form.handleSubmit(onSubmit)}>
          <PatientFormFields form={form} variant="drawer" />
          <div className="flex flex-wrap gap-2 border-t border-sky-100 pt-5">
            <Button
              type="submit"
              className="gap-1.5 rounded-full px-6"
              disabled={update.isPending}
            >
              <Save className="size-4" />
              {update.isPending ? "Saving…" : "Save changes"}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="rounded-full"
              onClick={closeForm}
            >
              Cancel
            </Button>
          </div>
        </form>
      )}
    </ConsoleSlidePanel>
  );
}