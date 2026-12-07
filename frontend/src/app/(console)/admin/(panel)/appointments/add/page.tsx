import { Suspense } from "react";
import { AddAppointmentPage } from "@/components/console/appointments/add-appointment-page";

export default function AdminAppointmentsAddPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-sky-100 bg-white px-6 py-16 text-center text-sm text-muted-foreground">
          Loading form…
        </div>
      }
    >
      <AddAppointmentPage />
    </Suspense>
  );
}