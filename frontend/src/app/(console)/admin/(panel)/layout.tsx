"use client";

import { AdminAuthGate } from "@/components/auth/admin-auth-gate";
import { useAuth } from "@/components/auth/auth-provider";
import { DoctorsPrefetch } from "@/components/console/doctors/doctors-prefetch";
import { ConsoleShell } from "@/components/console/console-shell";

function PanelShell({ children }: { children: React.ReactNode }) {
  const { admin } = useAuth();
  return (
    <ConsoleShell adminName={admin?.fullName ?? "Clinic Admin"}>
      <DoctorsPrefetch />
      {children}
    </ConsoleShell>
  );
}

export default function AdminPanelLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AdminAuthGate>
      <PanelShell>{children}</PanelShell>
    </AdminAuthGate>
  );
}
