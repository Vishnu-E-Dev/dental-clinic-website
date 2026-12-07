import { AdminToaster } from "@/components/providers/admin-toaster";

export default function DoctorsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
      <AdminToaster />
    </>
  );
}
