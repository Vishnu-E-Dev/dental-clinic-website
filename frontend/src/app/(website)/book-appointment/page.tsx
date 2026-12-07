import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { BookingFlow } from "@/features/booking/components/booking-flow";
import { BookingPageShell } from "@/features/booking/components/booking-page-shell";
import {
  getPublishedDoctorBySlug,
  getPublishedDoctors,
} from "@/services/cms/doctors";
import { getBookingTreatmentBySlug } from "@/features/booking/data/booking-treatments";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Request a DentalCare Clinic consultation with a premium multi-step booking experience. Demonstration scheduling — clinic confirmation required.",
};

type BookAppointmentPageProps = {
  searchParams: Promise<{ doctor?: string; treatment?: string }>;
};

function BookingShell({
  heading,
  description,
  children,
}: {
  heading: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <BookingPageShell heading={heading} description={description}>
      {children}
    </BookingPageShell>
  );
}

async function BookingContent({
  searchParams,
}: {
  searchParams: Promise<{ doctor?: string; treatment?: string }>;
}) {
  const params = await searchParams;
  const requestedDoctorSlug = params.doctor?.trim() ?? "";
  const requestedTreatmentSlug = params.treatment?.trim() ?? "";

  const [publishedDoctors, selectedDoctor] = await Promise.all([
    getPublishedDoctors(),
    requestedDoctorSlug
      ? getPublishedDoctorBySlug(requestedDoctorSlug)
      : Promise.resolve(undefined),
  ]);

  const selectedTreatment = requestedTreatmentSlug
    ? getBookingTreatmentBySlug(requestedTreatmentSlug)
    : undefined;

  const heading = selectedDoctor
    ? `Request a visit with ${selectedDoctor.name}`
    : selectedTreatment
      ? `Request a ${selectedTreatment.name} consultation`
      : "Schedule your clinic consultation";

  const description = selectedDoctor
    ? `${selectedDoctor.specialty} is ready to preselect. Complete the steps below — demonstration availability only until live scheduling is connected.`
    : selectedTreatment
      ? `${selectedTreatment.name} is preselected. Choose a clinician and preferred slot — requests require clinic confirmation.`
      : "A calm, multi-step request flow with treatment, clinician, calendar, and review. No online payment required.";

  return (
    <BookingShell heading={heading} description={description}>
      <BookingFlow
        doctors={publishedDoctors}
        initialDoctorSlug={selectedDoctor?.slug}
        initialTreatmentSlug={selectedTreatment?.slug}
      />
    </BookingShell>
  );
}

export default function BookAppointmentPage({
  searchParams,
}: BookAppointmentPageProps) {
  return (
    <Suspense
      fallback={
        <BookingShell
          heading="Schedule your clinic consultation"
          description="A calm, multi-step request flow with treatment, clinician, calendar, and review. No online payment required."
        >
          <div className="min-h-[32rem] animate-pulse rounded-[1.4rem] border border-sky-100 bg-white/80" />
        </BookingShell>
      }
    >
      <BookingContent searchParams={searchParams} />
    </Suspense>
  );
}
