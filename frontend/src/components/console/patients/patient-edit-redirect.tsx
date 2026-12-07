"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { consoleRoutes } from "@/config/console-routes";
import { usePatientsListUi } from "@/stores/patientsUI.store";

/** Legacy `/patients/:id/edit` URL — opens drawer on patient detail. */
export function PatientEditRedirect({ patientId }: { patientId: string }) {
  const router = useRouter();
  const { openEditForm } = usePatientsListUi();

  useEffect(() => {
    openEditForm(patientId);
    router.replace(consoleRoutes.patientDetail(patientId));
  }, [patientId, openEditForm, router]);

  return (
    <div className="rounded-2xl border border-sky-100 bg-white px-6 py-16 text-center text-sm text-muted-foreground">
      Opening edit panel…
    </div>
  );
}