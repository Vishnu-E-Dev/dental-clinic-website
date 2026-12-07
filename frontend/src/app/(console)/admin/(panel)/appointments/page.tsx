import { Suspense } from "react";
import { AppointmentsListPage } from "@/components/console/appointments/appointments-list-page";

export default function AdminAppointmentsPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-sky-100 bg-white px-6 py-16 text-center text-sm text-muted-foreground">
          Loading appointments…
        </div>
      }
    >
      <AppointmentsListPage />
    </Suspense>
  );
}