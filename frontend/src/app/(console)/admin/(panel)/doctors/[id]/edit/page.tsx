"use client";

import { use } from "react";
import Link from "next/link";
import { DoctorForm } from "@/components/console/doctors/doctor-form";
import { Button } from "@/components/ui/button";
import { consoleRoutes } from "@/config/console-routes";
import { useDoctorDetailQuery } from "@/hooks/use-doctors-queries";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default function AdminDoctorEditRoute({ params }: PageProps) {
  const { id } = use(params);
  const { data: doctor, isLoading, isError } = useDoctorDetailQuery(id);

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-sky-100 bg-white px-6 py-16 text-center text-sm text-muted-foreground">
        Loading doctor…
      </div>
    );
  }

  if (isError || !doctor) {
    return (
      <div className="rounded-2xl border border-dashed border-sky-200 bg-white px-6 py-16 text-center">
        <h1 className="font-heading text-xl font-semibold text-navy">
          Doctor not found
        </h1>
        <Button
          type="button"
          className="mt-5"
          render={<Link href={consoleRoutes.doctors} />}
        >
          Back to Doctors
        </Button>
      </div>
    );
  }

  return <DoctorForm mode="edit" initialDoctor={doctor} />;
}
