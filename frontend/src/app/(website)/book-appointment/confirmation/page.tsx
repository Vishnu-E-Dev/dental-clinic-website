import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { getPublishedDoctorBySlug } from "@/services/cms/doctors";
import { routes } from "@/config/routes";

export const metadata: Metadata = {
  title: "Appointment Request Received",
  description:
    "Demonstration confirmation for DentalCare Clinic appointment requests.",
};

type ConfirmationPageProps = {
  searchParams: Promise<{ doctor?: string; name?: string }>;
};

function ConfirmationFallback() {
  return (
    <div className="mx-auto max-w-xl rounded-[1.25rem] border border-sky-200/80 bg-white p-8 text-center shadow-[0_18px_44px_rgb(15_39_66/0.08)] md:p-10">
      <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-sky-50 text-primary">
        <CheckCircle2 className="size-7" aria-hidden />
      </span>
      <h1 className="font-heading mt-5 text-[clamp(1.7rem,3vw,2.3rem)] font-bold tracking-tight text-navy">
        Request received
      </h1>
      <p className="mt-3 text-base leading-relaxed text-slate-600">
        Loading confirmation details…
      </p>
    </div>
  );
}

async function ConfirmationContent({
  searchParams,
}: {
  searchParams: Promise<{ doctor?: string; name?: string }>;
}) {
  const params = await searchParams;
  const doctor = params.doctor
    ? await getPublishedDoctorBySlug(params.doctor)
    : undefined;
  const name = params.name?.trim();

  return (
    <div className="mx-auto max-w-xl rounded-[1.25rem] border border-sky-200/80 bg-white p-8 text-center shadow-[0_18px_44px_rgb(15_39_66/0.08)] md:p-10">
      <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-sky-50 text-primary">
        <CheckCircle2 className="size-7" aria-hidden />
      </span>
      <h1 className="font-heading mt-5 text-[clamp(1.7rem,3vw,2.3rem)] font-bold tracking-tight text-navy">
        Request received
      </h1>
      <p className="mt-3 text-base leading-relaxed text-slate-600">
        {name ? `Thank you, ${name}. ` : "Thank you. "}
        This confirmation page is for demonstration routing only. Prefer the
        in-flow success screen on the booking page — no live appointment has been
        saved or confirmed yet.
      </p>
      {doctor ? (
        <p className="mt-4 rounded-lg border border-sky-200 bg-sky-50/80 px-4 py-3 text-sm text-navy">
          Preferred clinician:{" "}
          <span className="font-semibold">{doctor.name}</span> (
          {doctor.specialty})
        </p>
      ) : null}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button
          className="rounded-full px-5"
          render={<Link href={routes.home} />}
        >
          Back to home
        </Button>
        <Button
          variant="outline"
          className="rounded-full border-sky-200 px-5"
          render={<Link href={routes.doctors} />}
        >
          Browse doctors
        </Button>
      </div>
    </div>
  );
}

export default function AppointmentConfirmationPage({
  searchParams,
}: ConfirmationPageProps) {
  return (
    <div className="relative overflow-hidden bg-[linear-gradient(180deg,#eef6ff_0%,#ffffff_70%)]">
      <Container className="relative flex min-h-[60vh] items-center justify-center py-16 md:py-20">
        <Suspense fallback={<ConfirmationFallback />}>
          <ConfirmationContent searchParams={searchParams} />
        </Suspense>
      </Container>
    </div>
  );
}
