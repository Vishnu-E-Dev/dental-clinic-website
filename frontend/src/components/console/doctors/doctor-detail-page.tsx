"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Languages,
  Pencil,
  Star,
  Trash2,
} from "lucide-react";
import { DoctorAvatar } from "@/components/console/doctors/doctor-avatar";
import { DoctorDeleteDialog } from "@/components/console/doctors/doctor-delete-dialog";
import {
  DoctorActiveBadge,
  DoctorAvailabilityBadge,
  DoctorDraftNotice,
  DoctorPublishBadge,
} from "@/components/console/doctors/doctor-status-badge";
import { useDoctorsStore } from "@/components/console/doctors/doctors-store";
import { adminToast } from "@/components/providers/admin-toaster";
import { Button } from "@/components/ui/button";
import { consoleRoutes } from "@/config/console-routes";
import { DOCTOR_WORKING_DAY_OPTIONS } from "@/data/console-doctors";
import { useDoctorDetailQuery } from "@/hooks/use-doctors-queries";
import { formatDoctorDate } from "@/lib/console-doctors";
import { cn } from "@/lib/utils";

type DoctorDetailPageProps = {
  doctorId: string;
};

export function DoctorDetailPage({ doctorId }: DoctorDetailPageProps) {
  const router = useRouter();
  const { deleteDoctor } = useDoctorsStore();
  const { data: doctor, isLoading, isError } = useDoctorDetailQuery(doctorId);
  const [deleteOpen, setDeleteOpen] = useState(false);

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
        <p className="mt-2 text-sm text-muted-foreground">
          This profile may have been deleted from the console list.
        </p>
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

  const workingLabels = DOCTOR_WORKING_DAY_OPTIONS.filter((day) =>
    doctor.workingDays.includes(day.value),
  ).map((day) => day.label);

  return (
    <div className="space-y-6">
      {doctor.publishStatus === "draft" ? (
        <DoctorDraftNotice
          doctorName={doctor.name}
          editHref={consoleRoutes.doctorEdit(doctor.id)}
        />
      ) : null}

      <section className="overflow-hidden rounded-xl border border-sky-100 bg-white shadow-[0_10px_30px_rgb(15_39_66/0.05)]">
        <div
          className={cn(
            "relative px-6 py-8 pr-24 text-white md:px-8 md:pr-28",
            doctor.publishStatus === "draft"
              ? "bg-[linear-gradient(135deg,#0f2742_0%,#0b4f8a_48%,#176bce_100%)] ring-1 ring-amber-300/25 ring-inset"
              : "bg-[linear-gradient(135deg,#0f2742_0%,#0b4f8a_55%,#176bce_100%)]",
          )}
        >
          <div className="absolute top-4 right-4 z-10 flex items-center gap-2 md:top-5 md:right-5">
            <Link
              href={consoleRoutes.doctorEdit(doctor.id)}
              className="flex size-10 items-center justify-center rounded-full bg-white text-[#0b4f8a] shadow-[0_4px_16px_rgb(0_0_0/0.14)] ring-1 ring-white/80 transition-colors hover:bg-sky-50"
              aria-label="Edit doctor"
            >
              <Pencil className="size-4 stroke-[2.25]" />
            </Link>
            <button
              type="button"
              onClick={() => setDeleteOpen(true)}
              className="flex size-10 items-center justify-center rounded-full bg-white text-red-600 shadow-[0_4px_16px_rgb(0_0_0/0.14)] ring-1 ring-white/80 transition-colors hover:bg-red-50"
              aria-label="Delete doctor"
            >
              <Trash2 className="size-4 stroke-[2.25]" />
            </button>
          </div>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <DoctorAvatar
              name={doctor.name}
              initials={doctor.initials}
              imageSrc={doctor.imageSrc}
              imageAlt={doctor.imageAlt}
              size="xl"
              className="ring-white/30"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-white">
                  {doctor.name}
                </h2>
                {doctor.isFeatured ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2.5 py-1 text-xs font-medium text-amber-100">
                    <Star className="size-3 fill-current" />
                    Featured
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-sky-100">{doctor.designation}</p>
              <p className="mt-1 text-sm text-sky-100/85">
                {doctor.qualification}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-lg bg-white/15 px-2.5 py-1 text-xs font-medium">
                  {doctor.specialty}
                </span>
                <DoctorActiveBadge active={doctor.isActive} />
                <DoctorAvailabilityBadge available={doctor.isAvailable} />
                <DoctorPublishBadge
                  status={doctor.publishStatus}
                  className={
                    doctor.publishStatus === "draft"
                      ? "border-amber-200/90 bg-white/95 text-amber-900 shadow-sm ring-2 ring-white/50 [&_svg]:text-amber-700"
                      : "border-indigo-200/90 bg-white/95 text-indigo-900 shadow-sm ring-2 ring-white/50 [&_svg]:text-indigo-600"
                  }
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 p-6 md:grid-cols-3 md:p-8">
          <DetailBlock title="Professional biography" className="md:col-span-2">
            <p className="text-sm leading-relaxed text-slate-700">
              {doctor.bio || "No biography yet."}
            </p>
            {doctor.philosophy ? (
              <blockquote className="mt-4 border-l-2 border-sky-300 pl-4 text-sm text-slate-600 italic">
                {doctor.philosophy}
              </blockquote>
            ) : null}
          </DetailBlock>

          <DetailBlock title="At a glance">
            <MetaRow label="Experience" value={`${doctor.yearsExperience} years`} />
            <MetaRow label="Display order" value={String(doctor.sortOrder)} />
            <MetaRow label="Homepage" value={doctor.showOnHomepage ? "Yes" : "No"} />
            <MetaRow label="Slug" value={doctor.slug} />
            <MetaRow label="Updated" value={formatDoctorDate(doctor.updatedAt)} />
          </DetailBlock>

          <DetailBlock title="Education">
            <BulletList items={doctor.education} />
          </DetailBlock>
          <DetailBlock title="Areas of expertise">
            <BulletList items={doctor.clinicalExpertise} />
          </DetailBlock>
          <DetailBlock title="Focus areas">
            <ChipList items={doctor.focusAreas} />
          </DetailBlock>

          {(doctor.certifications.length > 0 ||
            doctor.achievements.length > 0 ||
            doctor.memberships.length > 0) && (
            <>
              <DetailBlock title="Certifications">
                <BulletList items={doctor.certifications} empty="None listed" />
              </DetailBlock>
              <DetailBlock title="Achievements">
                <BulletList items={doctor.achievements} empty="None listed" />
              </DetailBlock>
              <DetailBlock title="Memberships">
                <BulletList items={doctor.memberships} empty="None listed" />
              </DetailBlock>
            </>
          )}

          <DetailBlock title="Availability">
            <div className="space-y-3 text-sm text-slate-700">
              <p className="flex items-start gap-2">
                <CalendarDays className="mt-0.5 size-4 text-[#0b4f8a]" />
                <span>{workingLabels.join(", ") || "No days selected"}</span>
              </p>
              <p className="flex items-start gap-2">
                <Clock3 className="mt-0.5 size-4 text-[#0b4f8a]" />
                <span>{doctor.consultationHours || "—"}</span>
              </p>
              <p>{doctor.availabilityNote || "No availability note."}</p>
            </div>
          </DetailBlock>

          <DetailBlock title="Languages">
            <p className="flex items-start gap-2 text-sm text-slate-700">
              <Languages className="mt-0.5 size-4 text-[#0b4f8a]" />
              <span>{doctor.languages.join(", ") || "—"}</span>
            </p>
          </DetailBlock>

          <DetailBlock title="Website & SEO">
            <MetaRow label="Meta title" value={doctor.metaTitle || "—"} />
            <MetaRow
              label="Meta description"
              value={doctor.metaDescription || "—"}
            />
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 py-2 text-sm last:border-0">
              <span className="text-muted-foreground">Status</span>
              <div className="flex flex-wrap justify-end gap-1.5">
                <DoctorPublishBadge status={doctor.publishStatus} />
                <DoctorActiveBadge active={doctor.isActive} />
              </div>
            </div>
          </DetailBlock>
        </div>
      </section>

      <DoctorDeleteDialog
        doctor={doctor}
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onConfirm={() => {
          void (async () => {
            try {
              await deleteDoctor(doctor.id);
              adminToast.success(`${doctor.name} deleted`);
              router.push(consoleRoutes.doctors);
            } catch (err) {
              adminToast.error(
                err instanceof Error ? err.message : "Delete failed",
              );
            }
          })();
        }}
      />
    </div>
  );
}

function DetailBlock({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <h3 className="font-heading text-sm font-semibold tracking-wide text-navy uppercase">
        {title}
      </h3>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-slate-100 py-2 text-sm last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="max-w-[60%] text-right font-medium text-slate-700">
        {value}
      </span>
    </div>
  );
}

function BulletList({
  items,
  empty = "Not provided",
}: {
  items: string[];
  empty?: string;
}) {
  if (!items.length) {
    return <p className="text-sm text-muted-foreground">{empty}</p>;
  }
  return (
    <ul className="space-y-1.5 text-sm text-slate-700">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#0b4f8a]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ChipList({ items }: { items: string[] }) {
  if (!items.length) {
    return <p className="text-sm text-muted-foreground">Not provided</p>;
  }
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-800"
        >
          {item}
        </span>
      ))}
    </div>
  );
}
