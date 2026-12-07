"use client";
"use no memo";

import { useRouter } from "next/navigation";
import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  AlertTriangle,
  Award,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Eye,
  FileText,
  GraduationCap,
  House,
  Image as ImageIcon,
  Link2,
  Minus,
  Plus,
  Save,
  Sparkles,
  Star,
  Stethoscope,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import { ConsolePageToolbar } from "@/components/console/console-page-toolbar";
import { useConsoleShell } from "@/components/console/console-shell";
import { useDoctorsStore } from "@/components/console/doctors/doctors-store";
import { adminToast } from "@/components/providers/admin-toaster";
import {
  DoctorsApiError,
  uploadAdminDoctorImage,
} from "@/lib/doctors-admin-api";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  createEmptyDoctorDraft,
  DOCTOR_WORKING_DAY_OPTIONS,
} from "@/data/console-doctors";
import { consoleRoutes } from "@/config/console-routes";
import {
  initialsFromName,
  slugifyDoctorName,
} from "@/lib/console-doctors";
import { cn } from "@/lib/utils";
import type {
  ConsoleDoctor,
  ConsoleDoctorInput,
  DoctorPublishStatus,
  DoctorWorkingDay,
} from "@/types/console-doctor";

type DoctorFormProps = {
  mode: "create" | "edit";
  initialDoctor?: ConsoleDoctor;
};

type FormErrors = Partial<
  Record<
    | "name"
    | "designation"
    | "specialty"
    | "qualification"
    | "yearsExperience",
    string
  >
>;

const FORM_ERROR_FIELDS = new Set<keyof FormErrors>([
  "name",
  "designation",
  "specialty",
  "qualification",
  "yearsExperience",
]);

const FORM_STEPS = [
  { id: "basic", label: "Basic Information" },
  { id: "professional", label: "Professional Details" },
  { id: "biography", label: "Biography" },
  { id: "availability", label: "Availability" },
  { id: "display", label: "Display Settings" },
  { id: "seo", label: "SEO Settings" },
] as const;

const DESIGNATION_OPTIONS = [
  "Consultant Dentist",
  "Senior Consultant",
  "Associate Dentist",
  "Specialist",
  "Resident Dentist",
];

const SPECIALTY_OPTIONS = [
  "General Dentistry",
  "Cosmetic Dentistry",
  "Dental Implants",
  "Orthodontics",
  "Pediatric Dentistry",
  "Periodontics",
  "Oral Surgery",
  "Endodontics",
  "Preventive Care",
  "Restorative Dentistry",
];

function toInput(
  doctor: Omit<ConsoleDoctor, "id" | "createdAt" | "updatedAt"> | ConsoleDoctor,
): ConsoleDoctorInput {
  return {
    id: "id" in doctor ? doctor.id : undefined,
    slug: doctor.slug,
    name: doctor.name,
    designation: doctor.designation,
    qualification: doctor.qualification,
    specialty: doctor.specialty,
    experienceLabel: doctor.experienceLabel,
    yearsExperience: doctor.yearsExperience,
    initials: doctor.initials,
    imageSrc: doctor.imageSrc,
    imageAlt: doctor.imageAlt,
    portraitSrc: doctor.portraitSrc,
    additionalImages: [...doctor.additionalImages],
    shortBio: doctor.shortBio,
    bio: doctor.bio,
    philosophy: doctor.philosophy,
    focusAreas: [...doctor.focusAreas],
    education: [...doctor.education],
    clinicalExpertise: [...doctor.clinicalExpertise],
    certifications: [...doctor.certifications],
    achievements: [...doctor.achievements],
    languages: [...doctor.languages],
    memberships: [...doctor.memberships],
    workingDays: [...doctor.workingDays],
    consultationHours: doctor.consultationHours,
    availabilityNote: doctor.availabilityNote,
    isAvailable: doctor.isAvailable,
    isFeatured: doctor.isFeatured,
    showOnHomepage: doctor.showOnHomepage,
    sortOrder: doctor.sortOrder,
    isActive: doctor.isActive,
    publishStatus: doctor.publishStatus,
    metaTitle: doctor.metaTitle,
    metaDescription: doctor.metaDescription,
    ogImageSrc: doctor.ogImageSrc,
  };
}

type HourSlot = { from: string; to: string };

function parseHourSlots(value: string): HourSlot[] {
  const matches = [
    ...value.matchAll(
      /(\d{1,2}:\d{2}\s*(?:AM|PM)?)\s*[–-]\s*(\d{1,2}:\d{2}\s*(?:AM|PM)?)/gi,
    ),
  ];
  if (!matches.length) return [{ from: "09:00", to: "17:00" }];
  return matches.map((match) => ({
    from: toTimeInput(match[1] ?? "09:00"),
    to: toTimeInput(match[2] ?? "17:00"),
  }));
}

function toTimeInput(value: string) {
  const trimmed = value.trim().toUpperCase();
  const ampm = trimmed.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/);
  if (ampm) {
    let hour = Number(ampm[1]);
    const minute = ampm[2];
    const period = ampm[3];
    if (period === "PM" && hour < 12) hour += 12;
    if (period === "AM" && hour === 12) hour = 0;
    return `${String(hour).padStart(2, "0")}:${minute}`;
  }
  const plain = trimmed.match(/^(\d{1,2}):(\d{2})$/);
  if (plain) {
    return `${String(Number(plain[1])).padStart(2, "0")}:${plain[2]}`;
  }
  return "09:00";
}

function formatHourSlots(slots: HourSlot[]) {
  return slots.map((slot) => `${slot.from} – ${slot.to}`).join(" · ");
}

export function DoctorForm({ mode, initialDoctor }: DoctorFormProps) {
  const router = useRouter();
  const { sidebarCollapsed } = useConsoleShell();
  const { createDoctor, updateDoctor, doctors } = useDoctorsStore();
  const specialtyOptions = useMemo(() => {
    const fromDoctors = doctors
      .map((doctor) => doctor.specialty)
      .filter(Boolean);
    return Array.from(new Set([...SPECIALTY_OPTIONS, ...fromDoctors])).sort();
  }, [doctors]);
  const createSeed = useMemo(
    () =>
      toInput(
        createEmptyDoctorDraft(
          Math.max(0, ...doctors.map((doctor) => doctor.sortOrder), 0) + 1,
        ),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  const baseline = useMemo(
    () => (initialDoctor ? toInput(initialDoctor) : createSeed),
    [initialDoctor, createSeed],
  );
  const [form, setForm] = useState<ConsoleDoctorInput>(baseline);
  const [errors, setErrors] = useState<FormErrors>({});
  const [dirty, setDirty] = useState(false);
  const [activeStep, setActiveStep] = useState<string>("basic");
  const [statusSelection, setStatusSelection] = useState(
    mode === "edit" ? (initialDoctor?.isActive ? "active" : "inactive") : "",
  );
  const [draftItem, setDraftItem] = useState({
    education: "",
    certifications: "",
    clinicalExpertise: "",
  });
  const [discardOpen, setDiscardOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const hourSlots = parseHourSlots(form.consultationHours);

  function updateHourSlot(index: number, key: "from" | "to", value: string) {
    const next = hourSlots.map((slot, slotIndex) =>
      slotIndex === index ? { ...slot, [key]: value } : slot,
    );
    patch("consultationHours", formatHourSlots(next));
  }

  function addHourSlot() {
    patch(
      "consultationHours",
      formatHourSlots([...hourSlots, { from: "14:00", to: "18:00" }]),
    );
  }

  function removeHourSlot(index: number) {
    if (hourSlots.length <= 1) return;
    patch(
      "consultationHours",
      formatHourSlots(hourSlots.filter((_, slotIndex) => slotIndex !== index)),
    );
  }

  useEffect(() => {
    if (mode === "create") return;
    setForm(baseline);
    setDirty(false);
  }, [baseline, mode]);

  useEffect(() => {
    if (!dirty) return;
    adminToast.warning("Unsaved changes");
  }, [dirty]);

  useEffect(() => {
    function onBeforeUnload(event: BeforeUnloadEvent) {
      if (!dirty) return;
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  useEffect(() => {
    const sections = FORM_STEPS.map((step) =>
      document.getElementById(`doctor-form-${step.id}`),
    ).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveStep(visible.target.id.replace("doctor-form-", ""));
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.2, 0.4, 0.6] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function patch<K extends keyof ConsoleDoctorInput>(
    key: K,
    value: ConsoleDoctorInput[K],
  ) {
    if (FORM_ERROR_FIELDS.has(key as keyof FormErrors)) {
      setErrors((prev) => {
        const field = key as keyof FormErrors;
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "name" && mode === "create") {
        const name = String(value);
        if (!prev.slug || prev.slug === slugifyDoctorName(prev.name)) {
          next.slug = slugifyDoctorName(name);
        }
        if (!prev.initials || prev.initials === initialsFromName(prev.name)) {
          next.initials = initialsFromName(name);
        }
        if (!prev.metaTitle || prev.metaTitle.startsWith(prev.name)) {
          next.metaTitle = name
            ? `${name} · ${prev.specialty} | DentalCare`
            : prev.metaTitle;
        }
      }
      return next;
    });
    setDirty(true);
  }

  function validate(nextStatus: DoctorPublishStatus | "preview" = "published") {
    const isDraft = nextStatus === "draft";

    if (isDraft) {
      if (!form.name.trim()) {
        setErrors({ name: "Full name is required." });
        return "Full name is required.";
      }
      setErrors({});
      return null;
    }

    const nextErrors: FormErrors = {};
    if (!form.name.trim()) nextErrors.name = "Full name is required.";
    if (!form.designation.trim()) {
      nextErrors.designation = "Designation is required.";
    }
    if (!form.specialty.trim()) {
      nextErrors.specialty = "Specialization is required.";
    }
    if (!form.qualification.trim()) {
      nextErrors.qualification = "Qualifications are required.";
    }
    if (form.yearsExperience <= 0) {
      nextErrors.yearsExperience = "Please set years of experience.";
    }
    setErrors(nextErrors);

    if (!statusSelection) {
      return "Please select a status.";
    }
    if (nextStatus === "published" && !form.imageSrc.trim()) {
      return "Add a profile image before publishing.";
    }
    if (Object.keys(nextErrors).length > 0) {
      return "Please fix the highlighted fields.";
    }
    return null;
  }

  function openPreview() {
    const validationMessage = validate("preview");
    if (validationMessage) {
      adminToast.error(validationMessage);
      return;
    }
    setPreviewOpen(true);
  }

  async function persist(status: DoctorPublishStatus) {
    const validationMessage = validate(status);
    if (validationMessage) {
      adminToast.error(validationMessage);
      return;
    }

    const payload: ConsoleDoctorInput = {
      ...form,
      name: form.name.trim(),
      designation: form.designation.trim() || "Consultant Dentist",
      specialty: form.specialty.trim() || "General Dentistry",
      qualification: form.qualification.trim() || "BDS",
      isActive:
        statusSelection === "inactive"
          ? false
          : statusSelection === "active"
            ? true
            : false,
      slug:
        form.slug.trim() ||
        slugifyDoctorName(form.name) ||
        "untitled-doctor",
      publishStatus: status,
      shortBio: form.shortBio.trim() || form.bio.trim().slice(0, 160),
      metaTitle:
        form.metaTitle.trim() ||
        `${form.name.trim()} · ${form.specialty.trim() || "Dentist"} | DentalCare`,
      metaDescription: form.metaDescription.trim() || form.shortBio.trim(),
      imageAlt:
        form.imageAlt.trim() ||
        `Portrait of ${form.name.trim() || "dental specialist"}`,
    };

    try {
      if (mode === "create") {
        const created = await createDoctor(payload);
        setDirty(false);
        setErrors({});
        adminToast.success(
          status === "draft"
            ? "Doctor saved as draft"
            : `${created.name} created`,
        );
        router.push(consoleRoutes.doctorDetail(created.id));
      } else if (initialDoctor) {
        const updated = await updateDoctor(initialDoctor.id, payload);
        setDirty(false);
        setErrors({});
        adminToast.success(
          status === "draft"
            ? "Draft updated"
            : `${updated?.name ?? "Doctor"} updated`,
        );
        router.push(consoleRoutes.doctorDetail(initialDoctor.id));
      }
    } catch (err) {
      const message =
        err instanceof DoctorsApiError
          ? err.message
          : "Something went wrong while saving.";
      adminToast.error(message);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void persist("published");
  }

  function handleCancel() {
    if (dirty) {
      setDiscardOpen(true);
      return;
    }
    router.push(consoleRoutes.doctors);
  }

  function confirmDiscard() {
    setDiscardOpen(false);
    setDirty(false);
    router.push(consoleRoutes.doctors);
  }

  async function onImageFile(file: File | null) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      adminToast.error("Please choose an image file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      adminToast.error("Image must be 5MB or smaller.");
      return;
    }
    try {
      adminToast.message("Uploading image…");
      const uploaded = await uploadAdminDoctorImage(file);
      patch("imageSrc", uploaded.url);
      patch("imagePublicId", uploaded.publicId || uploaded.storageKey);
      if (uploaded.width) patch("imageWidth", uploaded.width);
      if (uploaded.height) patch("imageHeight", uploaded.height);
      if (!form.ogImageSrc) patch("ogImageSrc", uploaded.url);
      adminToast.success("Image uploaded");
    } catch (err) {
      adminToast.error(
        err instanceof DoctorsApiError
          ? err.message
          : "Image upload failed. Try again.",
      );
    }
  }

  function toggleWorkingDay(day: DoctorWorkingDay) {
    const exists = form.workingDays.includes(day);
    patch(
      "workingDays",
      exists
        ? form.workingDays.filter((value) => value !== day)
        : [...form.workingDays, day],
    );
  }

  function addListItem(
    key: "education" | "certifications" | "clinicalExpertise",
  ) {
    const value = draftItem[key].trim();
    if (!value) return;
    patch(key, [...form[key], value]);
    setDraftItem((prev) => ({ ...prev, [key]: "" }));
  }

  function removeListItem(
    key: "education" | "certifications" | "clinicalExpertise",
    index: number,
  ) {
    patch(
      key,
      form[key].filter((_, itemIndex) => itemIndex !== index),
    );
  }

  function scrollToStep(id: string) {
    setActiveStep(id);
    document
      .getElementById(`doctor-form-${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <form
      id="doctor-form"
      noValidate
      onSubmit={onSubmit}
      className="w-full space-y-3 pb-6 [&_input]:placeholder:text-[0.8125rem] [&_input]:placeholder:font-normal [&_textarea]:placeholder:text-[0.8125rem] [&_textarea]:placeholder:font-normal [&_select]:text-sm [&_select]:font-normal"
    >
      <ConsolePageToolbar>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleCancel}
          className="h-9 rounded-xl border-[#e2e8f0] bg-white px-3.5 text-slate-600 shadow-none hover:bg-white hover:text-slate-800"
        >
          Cancel
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={openPreview}
          className="h-9 rounded-xl border-[#93c5fd] bg-[#eff6ff] px-3.5 text-[#0b4f8a] shadow-none hover:bg-[#dbeafe] hover:text-[#0b4f8a]"
        >
          <Eye className="size-4" />
          Preview
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            persist("draft");
          }}
          className="h-9 rounded-xl border-[#93c5fd] bg-[#eff6ff] px-3.5 text-[#0b4f8a] shadow-none hover:bg-[#dbeafe] hover:text-[#0b4f8a]"
        >
          <FileText className="size-4" />
          Save as Draft
        </Button>
        <Button
          type="submit"
          form="doctor-form"
          size="sm"
          className="h-9 min-w-[8.5rem] rounded-xl border-0 bg-[linear-gradient(135deg,#3b82f6_0%,#176bce_55%,#0b4f8a_100%)] px-3.5 text-white shadow-[0_8px_18px_rgb(23_107_206/0.32)] hover:brightness-105"
        >
          <Save className="size-4" />
          Save Doctor
        </Button>
      </ConsolePageToolbar>

      <div className="grid items-start gap-4 xl:grid-cols-[300px_minmax(0,1fr)]">
        <aside
          className={cn(
            "z-10 xl:fixed xl:top-[9.5rem] xl:w-[300px]",
            sidebarCollapsed ? "xl:left-[7.25rem]" : "xl:left-[20rem]",
          )}
        >
          <div className="overflow-hidden rounded-[1.75rem] border border-[#dbe7f5] bg-white shadow-[0_18px_50px_rgb(37_99_235/0.10)] xl:max-h-[calc(100dvh-11rem)] xl:overflow-y-auto">
            {/* Upload panel */}
            <div className="relative m-4 overflow-hidden rounded-[1.35rem] bg-[linear-gradient(165deg,#eaf3ff_0%,#f4f9ff_48%,#eef5ff_100%)] p-5">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-8 -right-6 size-28 rounded-full bg-[#cfe2ff]/70 blur-2xl"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-10 -left-8 size-32 rounded-full bg-[#dbeafe]/80 blur-2xl"
              />

              <label className="relative z-10 flex cursor-pointer flex-col items-center text-center">
                {form.imageSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={form.imageSrc}
                    alt={form.imageAlt || "Doctor preview"}
                    className="size-[7.25rem] rounded-full object-cover shadow-[0_10px_28px_rgb(37_99_235/0.18)] ring-4 ring-white"
                  />
                ) : (
                  <span className="relative flex size-[7.25rem] items-center justify-center rounded-full border-[1.5px] border-dashed border-[#9ec0ef] bg-white/55 text-[#3b82f6] shadow-[inset_0_1px_0_rgb(255_255_255/0.7)]">
                    <ImageIcon className="size-8 stroke-[1.5]" />
                    <span className="absolute top-[1.15rem] right-[1.2rem] flex size-5 items-center justify-center rounded-full bg-[#3b82f6] text-white shadow-sm">
                      <Plus className="size-3 stroke-[2.5]" />
                    </span>
                  </span>
                )}

                <span className="mt-4 text-[0.98rem] font-semibold tracking-tight text-[#0f2742]">
                  Upload Doctor Photo
                </span>
                <span className="mt-1 text-[0.78rem] text-[#64748b]">
                  {form.imageSrc
                    ? "Click to replace photo"
                    : "Drag & drop or click to browse"}
                </span>
                <span className="mt-3 inline-flex rounded-full bg-white/80 px-3 py-1 text-[0.68rem] font-medium tracking-wide text-[#64748b] shadow-sm ring-1 ring-[#dbe7f5]">
                  JPG, PNG, WebP (Max 5 MB)
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  onChange={(event) =>
                    onImageFile(event.target.files?.[0] ?? null)
                  }
                />
              </label>

              {form.imageSrc ? (
                <button
                  type="button"
                  onClick={() => {
                    patch("imageSrc", "");
                    patch("portraitSrc", "");
                    patch("ogImageSrc", "");
                    patch("imagePublicId", "");
                  }}
                  className="relative z-10 mt-3 inline-flex w-full items-center justify-center gap-1.5 text-xs font-medium text-red-500 hover:text-red-600"
                >
                  <Trash2 className="size-3" />
                  Remove photo
                </button>
              ) : null}
            </div>

            {/* Connected stepper */}
            <nav className="px-4 pb-5" aria-label="Form sections">
              <ol className="relative space-y-1">
                <span
                  aria-hidden
                  className="absolute top-4 bottom-4 left-[1.55rem] w-px bg-[#e2e8f0]"
                />
                {FORM_STEPS.map((step, index) => {
                  const active = activeStep === step.id;
                  return (
                    <li key={step.id} className="relative">
                      <button
                        type="button"
                        onClick={() => scrollToStep(step.id)}
                        className={cn(
                          "relative z-10 flex w-full items-center gap-3 rounded-2xl px-2.5 py-2.5 text-left transition-all",
                          active
                            ? "bg-[linear-gradient(90deg,#e8f1ff_0%,#f3f8ff_100%)] shadow-[0_6px_18px_rgb(59_130_246/0.08)]"
                            : "hover:bg-[#f8fafc]",
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-8 shrink-0 items-center justify-center rounded-full text-[0.78rem] font-semibold transition-all",
                            active
                              ? "bg-[#3b82f6] text-white shadow-[0_0_0_4px_rgb(59_130_246/0.18)]"
                              : "border border-[#e2e8f0] bg-white text-[#64748b]",
                          )}
                        >
                          {index + 1}
                        </span>
                        <span
                          className={cn(
                            "text-[0.92rem]",
                            active
                              ? "font-semibold text-[#0f2742]"
                              : "font-medium text-[#64748b]",
                          )}
                        >
                          {step.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>

            {/* Bottom dental visual */}
            <div
              aria-hidden
              className="relative mt-1 h-[150px] overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80"
                alt=""
                className="h-full w-full object-cover object-[center_35%]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(255_255_255/0.08)_0%,rgb(59_130_246/0.18)_100%)]" />
              <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white to-transparent" />
            </div>
          </div>
        </aside>

        <div className="min-w-0 space-y-5 xl:col-start-2">
          <FormCard
            id="doctor-form-basic"
            step={1}
            title="Basic Information"
            description="Core identity details for this doctor profile."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Full Name" required error={errors.name}>
                <IconInput icon={UserRound}>
                  <Input
                    value={form.name}
                    onChange={(event) => patch("name", event.target.value)}
                    placeholder="Dr. Sarah Johnson"
                    className="h-11 border-0 bg-transparent pl-10 shadow-none focus-visible:ring-0"
                  />
                </IconInput>
              </Field>

              <Field
                label="Designation"
                required
                error={errors.designation}
              >
                <div className="relative">
                  <select
                    value={form.designation}
                    onChange={(event) =>
                      patch("designation", event.target.value)
                    }
                    className="h-11 w-full cursor-pointer appearance-none rounded-md border border-input bg-background px-3 pr-9 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
                  >
                    <option value="" disabled>
                      Select Designation
                    </option>
                  {!DESIGNATION_OPTIONS.includes(form.designation) &&
                  form.designation ? (
                    <option value={form.designation}>{form.designation}</option>
                  ) : null}
                  {DESIGNATION_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                  </select>
                  <ChevronDown
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-400"
                  />
                </div>
              </Field>

              <Field label="Specialization" required error={errors.specialty}>
                <div className="relative">
                  <select
                    value={form.specialty}
                    onChange={(event) => patch("specialty", event.target.value)}
                    className="h-11 w-full cursor-pointer appearance-none rounded-md border border-input bg-background px-3 pr-9 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
                  >
                    <option value="" disabled>
                      Select Specialization
                    </option>
                    {!specialtyOptions.includes(form.specialty) &&
                    form.specialty ? (
                      <option value={form.specialty}>{form.specialty}</option>
                    ) : null}
                    {specialtyOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-400"
                  />
                </div>
              </Field>

              <Field
                label="Qualifications"
                required
                error={errors.qualification}
              >
                <Input
                  value={form.qualification}
                  onChange={(event) =>
                    patch("qualification", event.target.value)
                  }
                  placeholder="BDS, MDS (Orthodontics)"
                  className="h-11 rounded-md"
                />
              </Field>

              <Field
                label="Years of Experience"
                required
                error={errors.yearsExperience}
              >
                <div className="relative">
                  <Input
                    type="number"
                    min={0}
                    value={form.yearsExperience}
                    onChange={(event) =>
                      patch(
                        "yearsExperience",
                        Number(event.target.value) || 0,
                      )
                    }
                    className="h-11 rounded-md pr-16"
                  />
                  <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-slate-400">
                    Years
                  </span>
                </div>
              </Field>
            </div>
          </FormCard>

          <FormCard
            id="doctor-form-professional"
            step={2}
            title="Professional Details"
            description="Education, certifications, and clinical strengths."
          >
            <div className="space-y-3">
              <TagField
                label="Education"
                icon={GraduationCap}
                placeholder="e.g. MDS - Harvard School of Dental Medicine"
                value={draftItem.education}
                items={form.education}
                onChange={(value) =>
                  setDraftItem((prev) => ({ ...prev, education: value }))
                }
                onAdd={() => addListItem("education")}
                onRemove={(index) => removeListItem("education", index)}
              />
              <TagField
                label="Certifications"
                icon={Award}
                placeholder="e.g. Board Certified Orthodontist"
                value={draftItem.certifications}
                items={form.certifications}
                onChange={(value) =>
                  setDraftItem((prev) => ({ ...prev, certifications: value }))
                }
                onAdd={() => addListItem("certifications")}
                onRemove={(index) => removeListItem("certifications", index)}
              />
              <TagField
                label="Areas of Expertise"
                icon={Sparkles}
                placeholder="e.g. Invisalign, Braces, Jaw Alignment"
                value={draftItem.clinicalExpertise}
                items={form.clinicalExpertise}
                onChange={(value) =>
                  setDraftItem((prev) => ({
                    ...prev,
                    clinicalExpertise: value,
                  }))
                }
                onAdd={() => addListItem("clinicalExpertise")}
                onRemove={(index) =>
                  removeListItem("clinicalExpertise", index)
                }
              />
            </div>
          </FormCard>

          <FormCard
            id="doctor-form-biography"
            step={3}
            title="Biography"
            description="Short and detailed descriptions for public profiles."
          >
            <div className="space-y-4">
              <Field label="Short Description">
                <Textarea
                  value={form.shortBio}
                  onChange={(event) =>
                    patch("shortBio", event.target.value.slice(0, 160))
                  }
                  rows={3}
                  placeholder="A brief introduction that appears on doctor cards..."
                  className="rounded-md"
                />
                <p className="mt-1 text-right text-xs text-slate-400">
                  {form.shortBio.length}/160
                </p>
              </Field>
              <Field label="Detailed Biography">
                <Textarea
                  value={form.bio}
                  onChange={(event) =>
                    patch("bio", event.target.value.slice(0, 1000))
                  }
                  rows={6}
                  placeholder="Write a comprehensive biography covering education, experience, and philosophy of care..."
                  className="rounded-md"
                />
                <p className="mt-1 text-right text-xs text-slate-400">
                  {form.bio.length}/1000
                </p>
              </Field>
            </div>
          </FormCard>

          <FormCard
            id="doctor-form-availability"
            step={4}
            title="Availability"
            description="Working days and consultation timings."
          >
            <div className="space-y-5">
              <div>
                <p className="mb-3 text-sm font-medium text-navy">
                  Working Days
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                  {DOCTOR_WORKING_DAY_OPTIONS.map((day) => {
                    const active = form.workingDays.includes(day.value);
                    return (
                      <button
                        key={day.value}
                        type="button"
                        onClick={() => toggleWorkingDay(day.value)}
                        aria-pressed={active}
                        className={cn(
                          "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border px-2 py-2.5 text-[0.72rem] font-semibold uppercase tracking-wide transition-all",
                          active
                            ? "border-[#176bce] bg-[#176bce] text-white shadow-[0_6px_16px_rgb(23_107_206/0.28)]"
                            : "border-[#d7e6f8] bg-[#eff6ff] text-[#0b4f8a]/75 hover:border-[#176bce]/40 hover:bg-[#dbeafe] hover:text-[#0b4f8a]",
                        )}
                      >
                        {active ? (
                          <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-white/20">
                            <Check className="size-3 stroke-[2.5]" />
                          </span>
                        ) : null}
                        {day.label.toUpperCase()}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-3 text-sm font-medium text-navy">
                  Consultation Hours
                </p>
                <div className="space-y-3">
                  {hourSlots.map((slot, index) => (
                    <div
                      key={`slot-${index}`}
                      className="flex flex-col gap-3 sm:flex-row sm:items-center"
                    >
                      <IconInput icon={Clock3} className="sm:max-w-[11rem]">
                        <Input
                          type="time"
                          value={slot.from}
                          onChange={(event) =>
                            updateHourSlot(index, "from", event.target.value)
                          }
                          className="h-11 border-0 bg-transparent pl-10 shadow-none focus-visible:ring-0"
                        />
                      </IconInput>
                      <span className="text-sm text-slate-400">to</span>
                      <IconInput icon={Clock3} className="sm:max-w-[11rem]">
                        <Input
                          type="time"
                          value={slot.to}
                          onChange={(event) =>
                            updateHourSlot(index, "to", event.target.value)
                          }
                          className="h-11 border-0 bg-transparent pl-10 shadow-none focus-visible:ring-0"
                        />
                      </IconInput>
                      {hourSlots.length > 1 ? (
                        <button
                          type="button"
                          onClick={() => removeHourSlot(index)}
                          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-rose-100 bg-rose-50 text-rose-500 transition-colors hover:bg-rose-100"
                          aria-label={`Remove slot ${index + 1}`}
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      ) : null}
                      {index === hourSlots.length - 1 ? (
                        <button
                          type="button"
                          onClick={addHourSlot}
                          aria-label="Add slot"
                          className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#3b82f6_0%,#2563eb_100%)] text-white shadow-[0_4px_12px_rgb(37_99_235/0.22)] transition-all hover:brightness-105 active:translate-y-px"
                        >
                          <Plus className="size-4 stroke-[2.5]" />
                        </button>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>

              <Field label="Availability note">
                <Input
                  value={form.availabilityNote}
                  onChange={(event) =>
                    patch("availabilityNote", event.target.value)
                  }
                  placeholder="Accepting new consultations this week."
                  className="h-11 rounded-md"
                />
              </Field>
            </div>
          </FormCard>

          <FormCard
            id="doctor-form-display"
            step={5}
            title="Display Settings"
            description="Control how this doctor appears on the website."
          >
            <div className="space-y-4">
              <div className="grid gap-3 md:grid-cols-2">
                <ToggleRow
                  icon={Star}
                  label="Featured Doctor"
                  description="Highlight this doctor on listing pages"
                  checked={form.isFeatured}
                  onChange={(checked) => patch("isFeatured", checked)}
                />
                <ToggleRow
                  icon={House}
                  label="Display on Homepage"
                  description="Show this doctor on the homepage"
                  checked={form.showOnHomepage}
                  onChange={(checked) => patch("showOnHomepage", checked)}
                />
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-2xl border border-[#e2ebf7] bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)] p-4">
                  <p className="text-sm font-semibold text-navy">Display Order</p>
                  <p className="mt-0.5 text-xs text-[#64748b]">
                    Lower numbers appear first in listings
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#dbe7f5] bg-white p-1.5 shadow-[0_6px_18px_rgb(15_39_66/0.05)]">
                    <button
                      type="button"
                      className="flex size-9 items-center justify-center rounded-full bg-[#eff6ff] text-[#0b4f8a] transition-colors hover:bg-[#dbeafe]"
                      onClick={() =>
                        patch("sortOrder", Math.max(0, form.sortOrder - 1))
                      }
                      aria-label="Decrease display order"
                    >
                      <Minus className="size-4" />
                    </button>
                    <span className="min-w-[4.5rem] text-center text-sm font-semibold tracking-wide text-[#0f2742]">
                      # {form.sortOrder || 1}
                    </span>
                    <button
                      type="button"
                      className="flex size-9 items-center justify-center rounded-full bg-[linear-gradient(135deg,#3b82f6_0%,#2563eb_100%)] text-white shadow-[0_4px_12px_rgb(37_99_235/0.22)] transition-all hover:brightness-105"
                      onClick={() => patch("sortOrder", form.sortOrder + 1)}
                      aria-label="Increase display order"
                    >
                      <Plus className="size-4 stroke-[2.5]" />
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#e2ebf7] bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)] p-4">
                  <p className="text-sm font-semibold text-navy">Status</p>
                  <p className="mt-0.5 text-xs text-[#64748b]">
                    Control whether this profile is live
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {(
                      [
                        {
                          value: "active",
                          label: "Active",
                          hint: "Visible on site",
                        },
                        {
                          value: "inactive",
                          label: "Inactive",
                          hint: "Hidden from site",
                        },
                      ] as const
                    ).map((option) => {
                      const selected = statusSelection === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => {
                            setStatusSelection(option.value);
                            patch("isActive", option.value === "active");
                            setDirty(true);
                          }}
                          className={cn(
                            "relative rounded-xl border px-3 py-3 pr-10 text-left transition-all",
                            selected
                              ? "border-[#176bce] bg-[#176bce] text-white shadow-[0_8px_18px_rgb(23_107_206/0.25)]"
                              : "border-[#dbe7f5] bg-white text-[#0f2742] hover:border-[#93c5fd] hover:bg-[#f8fbff]",
                          )}
                        >
                          <span className="flex items-center gap-2 text-sm font-semibold">
                            <span
                              className={cn(
                                "size-2.5 rounded-full ring-2 ring-white/70",
                                option.value === "active"
                                  ? "bg-emerald-500"
                                  : "bg-rose-500",
                              )}
                            />
                            {option.label}
                          </span>
                          <span
                            className={cn(
                              "mt-1 block text-[0.7rem]",
                              selected ? "text-white/80" : "text-[#94a3b8]",
                            )}
                          >
                            {option.hint}
                          </span>
                          {selected ? (
                            <span className="absolute top-1/2 right-2.5 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-full bg-[linear-gradient(180deg,#ffffff_0%,#eef6ff_100%)] shadow-[0_6px_14px_rgb(8_47_95/0.24)] ring-2 ring-white/40">
                              <svg
                                viewBox="0 0 20 20"
                                fill="none"
                                aria-hidden="true"
                                className="size-[0.95rem]"
                              >
                                <path
                                  d="M4.5 10.4 8.1 14l7.4-8.2"
                                  stroke={`url(#status-tick-${option.value})`}
                                  strokeWidth="2.6"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <defs>
                                  <linearGradient
                                    id={`status-tick-${option.value}`}
                                    x1="4"
                                    y1="6"
                                    x2="16"
                                    y2="14"
                                  >
                                    <stop stopColor="#3b82f6" />
                                    <stop offset="1" stopColor="#176bce" />
                                  </linearGradient>
                                </defs>
                              </svg>
                            </span>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </FormCard>

          <FormCard
            id="doctor-form-seo"
            step={6}
            title="SEO Settings"
            description="Optional search and sharing metadata."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="URL slug">
                <IconInput icon={Link2}>
                  <Input
                    value={form.slug}
                    onChange={(event) => patch("slug", event.target.value)}
                    placeholder="dr-sarah-johnson"
                    className="h-11 border-0 bg-transparent pl-10 shadow-none focus-visible:ring-0"
                  />
                </IconInput>
              </Field>
              <Field label="Meta Title">
                <IconInput icon={FileText}>
                  <Input
                    value={form.metaTitle}
                    onChange={(event) =>
                      patch("metaTitle", event.target.value)
                    }
                    placeholder="Dr. Sarah Johnson - Orthodontist"
                    className="h-11 border-0 bg-transparent pl-10 shadow-none focus-visible:ring-0"
                  />
                </IconInput>
              </Field>
              <Field label="Meta Description" className="md:col-span-2">
                <Textarea
                  value={form.metaDescription}
                  onChange={(event) =>
                    patch("metaDescription", event.target.value.slice(0, 160))
                  }
                  rows={3}
                  placeholder="Brief description for search engines..."
                  className="rounded-md"
                />
                <p className="mt-1 text-right text-xs text-slate-400">
                  {form.metaDescription.length}/160
                </p>
              </Field>
            </div>
          </FormCard>

        </div>
      </div>

      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent
          showCloseButton
          closeButtonClassName="top-5 right-5 z-20 size-10 rounded-full border-0 bg-white p-0 text-[#0f2742] shadow-[0_4px_16px_rgb(0_0_0/0.14)] hover:bg-white hover:text-[#0f2742] focus-visible:ring-2 focus-visible:ring-white/80"
          overlayClassName="bg-[#0b4f8a]/45 backdrop-blur-md"
          className="z-[60] !max-w-[min(100vw-2rem,44rem)] gap-0 overflow-hidden rounded-[1.5rem] border border-[#dbe7f5] bg-[#f4f8fc] p-0 shadow-[0_36px_90px_rgb(15_39_66/0.35)] sm:!max-w-3xl"
        >
          <div className="relative overflow-hidden bg-[linear-gradient(135deg,#0f2742_0%,#0b4f8a_42%,#176bce_100%)] px-8 pb-8 pt-7 text-white">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-12 -top-14 size-48 rounded-full bg-sky-300/30 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-16 left-0 size-40 rounded-full bg-white/10 blur-2xl"
            />
            <p className="relative text-[0.72rem] font-bold tracking-[0.16em] text-sky-200 uppercase">
              Profile preview
            </p>
            <div className="relative mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
              {form.imageSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={form.imageSrc}
                  alt={form.imageAlt || form.name || "Doctor preview"}
                  className="mx-auto size-28 rounded-full object-cover shadow-[0_16px_40px_rgb(0_0_0/0.3)] ring-4 ring-white/40 sm:mx-0"
                />
              ) : (
                <span className="mx-auto flex size-28 items-center justify-center rounded-full bg-[linear-gradient(160deg,rgb(255_255_255/0.28)_0%,rgb(255_255_255/0.08)_100%)] text-2xl font-bold ring-4 ring-white/30 sm:mx-0">
                  {initialsFromName(form.name) || "DR"}
                </span>
              )}
              <div className="min-w-0 flex-1 text-center sm:text-left">
                <DialogHeader className="space-y-1.5 text-center sm:text-left">
                  <DialogTitle className="font-heading text-3xl font-bold tracking-tight text-white">
                    {form.name.trim() || "Untitled doctor"}
                  </DialogTitle>
                  <DialogDescription className="text-base text-sky-100">
                    {form.designation.trim() || "Consultant Dentist"}
                    {form.specialty.trim() ? ` · ${form.specialty.trim()}` : ""}
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                  <span className="rounded-full bg-white/18 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {form.qualification.trim() || "—"}
                  </span>
                  <span className="rounded-full bg-white/18 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {form.yearsExperience} year
                    {form.yearsExperience === 1 ? "" : "s"} experience
                  </span>
                  <span className="rounded-full bg-white/18 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {statusSelection === "active"
                      ? "Active"
                      : statusSelection === "inactive"
                        ? "Inactive"
                        : "Status set"}
                  </span>
                  {form.isFeatured ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/25 px-3 py-1 text-xs font-semibold text-amber-50">
                      <Star className="size-3 fill-current" />
                      Featured
                    </span>
                  ) : null}
                </div>
              </div>
            </div>
          </div>

          <div className="max-h-[min(62vh,34rem)] overflow-y-auto overflow-x-hidden px-8 py-6">
            <div className="space-y-4">
              <PreviewDocumentSection title="Basic information">
                <div className="grid gap-4 sm:grid-cols-2">
                  <PreviewInfoCard
                    icon={UserRound}
                    title="Designation"
                    value={form.designation.trim() || "Not set"}
                  />
                  <PreviewInfoCard
                    icon={Stethoscope}
                    title="Specialization"
                    value={form.specialty.trim() || "Not set"}
                  />
                  <PreviewInfoCard
                    icon={GraduationCap}
                    title="Qualifications"
                    value={form.qualification.trim() || "Not set"}
                  />
                  <PreviewInfoCard
                    icon={Award}
                    title="Experience"
                    value={
                      form.yearsExperience > 0
                        ? `${form.yearsExperience} year${
                            form.yearsExperience === 1 ? "" : "s"
                          }`
                        : "Not set"
                    }
                  />
                </div>
              </PreviewDocumentSection>

              <PreviewDocumentSection title="Professional details">
                <div className="space-y-4">
                  <div>
                    <PreviewSubheading icon={GraduationCap}>
                      Education
                    </PreviewSubheading>
                    <PreviewTagList items={form.education} />
                  </div>
                  <div>
                    <PreviewSubheading icon={Award}>
                      Certifications
                    </PreviewSubheading>
                    <PreviewTagList items={form.certifications} />
                  </div>
                  <div>
                    <PreviewSubheading icon={Sparkles}>
                      Areas of expertise
                    </PreviewSubheading>
                    <PreviewTagList items={form.clinicalExpertise} />
                  </div>
                </div>
              </PreviewDocumentSection>

              <PreviewDocumentSection title="Biography">
                <div className="space-y-4">
                  <div>
                    <PreviewSubheading>Short description</PreviewSubheading>
                    <PreviewText value={form.shortBio} />
                  </div>
                  <div>
                    <PreviewSubheading>Detailed biography</PreviewSubheading>
                    <PreviewText value={form.bio} />
                  </div>
                </div>
              </PreviewDocumentSection>

              <PreviewDocumentSection title="Availability">
                <div className="space-y-4">
                  <div>
                    <PreviewSubheading icon={CalendarDays}>
                      Working days
                    </PreviewSubheading>
                    {form.workingDays.length ? (
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {DOCTOR_WORKING_DAY_OPTIONS.filter((day) =>
                          form.workingDays.includes(day.value),
                        ).map((day) => (
                          <li
                            key={day.value}
                            className="rounded-full border border-[#93c5fd] bg-[#eff6ff] px-3 py-1 text-xs font-semibold text-[#0b4f8a]"
                          >
                            {day.label.toUpperCase()}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2 text-sm text-[#94a3b8]">
                        Not added yet.
                      </p>
                    )}
                  </div>
                  <PreviewInfoCard
                    icon={Clock3}
                    title="Consultation hours"
                    value={form.consultationHours.trim() || "Not set"}
                  />
                  <div>
                    <PreviewSubheading>Availability note</PreviewSubheading>
                    <PreviewText value={form.availabilityNote} />
                  </div>
                  <p className="text-sm text-[#475569]">
                    <span className="font-semibold text-[#0f2742]">
                      Accepting patients:{" "}
                    </span>
                    {form.isAvailable ? "Yes" : "No"}
                  </p>
                </div>
              </PreviewDocumentSection>

              <PreviewDocumentSection title="Display settings">
                <ul className="flex flex-wrap gap-2">
                  <PreviewStatusChip
                    label={`Status · ${
                      statusSelection === "active"
                        ? "Active"
                        : statusSelection === "inactive"
                          ? "Inactive"
                          : "Not set"
                    }`}
                  />
                  <PreviewStatusChip
                    label={`Featured · ${form.isFeatured ? "On" : "Off"}`}
                  />
                  <PreviewStatusChip
                    label={`Homepage · ${form.showOnHomepage ? "Shown" : "Hidden"}`}
                  />
                  <PreviewStatusChip
                    label={`Display order · #${form.sortOrder || 1}`}
                  />
                </ul>
              </PreviewDocumentSection>

              <PreviewDocumentSection title="SEO settings">
                <div className="space-y-4">
                  <div>
                    <PreviewSubheading icon={Link2}>URL slug</PreviewSubheading>
                    <PreviewText
                      value={form.slug.trim() ? `/${form.slug.trim()}` : ""}
                    />
                  </div>
                  <div>
                    <PreviewSubheading icon={FileText}>
                      Meta title
                    </PreviewSubheading>
                    <PreviewText value={form.metaTitle} />
                  </div>
                  <div>
                    <PreviewSubheading>Meta description</PreviewSubheading>
                    <PreviewText value={form.metaDescription} />
                  </div>
                </div>
              </PreviewDocumentSection>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={discardOpen} onOpenChange={setDiscardOpen}>
        <DialogContent
          showCloseButton={false}
          overlayClassName="bg-[#0b4f8a]/35 backdrop-blur-sm"
          className="z-[60] overflow-hidden rounded-2xl border border-[#dbe7f5] bg-white p-0 shadow-[0_28px_70px_rgb(15_39_66/0.28)] sm:max-w-md"
        >
          <div className="bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_58%)] px-6 pt-6 pb-5">
            <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,#3b82f6_0%,#176bce_55%,#0b4f8a_100%)] text-white shadow-[0_10px_24px_rgb(23_107_206/0.35)]">
              <AlertTriangle className="size-6 stroke-[2.25]" />
            </div>
            <DialogHeader className="mt-4 items-center text-center sm:text-center">
              <DialogTitle className="font-heading text-xl font-bold text-[#0f2742]">
                Discard unsaved changes?
              </DialogTitle>
              <DialogDescription className="text-[0.9rem] leading-relaxed text-[#64748b]">
                Your edits on this doctor profile will be lost if you leave now.
              </DialogDescription>
            </DialogHeader>
          </div>
          <DialogFooter className="gap-2 border-t border-[#eef3f9] bg-[#f8fbff] px-6 py-4 sm:justify-center">
            <Button
              type="button"
              variant="outline"
              onClick={() => setDiscardOpen(false)}
              className="h-10 min-w-[7.5rem] rounded-xl border-[#93c5fd] bg-white text-[#0b4f8a] hover:bg-[#eff6ff] hover:text-[#0b4f8a]"
            >
              Keep editing
            </Button>
            <Button
              type="button"
              onClick={confirmDiscard}
              className="h-10 min-w-[7.5rem] rounded-xl border-0 bg-[linear-gradient(135deg,#3b82f6_0%,#176bce_55%,#0b4f8a_100%)] text-white shadow-[0_8px_18px_rgb(23_107_206/0.32)] hover:brightness-105"
            >
              Discard
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </form>
  );
}

function FormCard({
  id,
  step,
  title,
  description,
  children,
}: {
  id: string;
  step: number;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 rounded-2xl border border-sky-100 bg-white p-5 shadow-[0_10px_28px_rgb(15_39_66/0.05)] md:p-6"
    >
      <div className="mb-5 flex items-start gap-3 border-b border-slate-100 pb-4">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0b4f8a] text-xs font-semibold text-white">
          {step}
        </span>
        <div>
          <h2 className="font-heading text-lg font-semibold text-navy">
            {title}
          </h2>
          <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

function Field({
  label,
  children,
  error,
  warning,
  required,
  className,
}: {
  label: string;
  children: ReactNode;
  error?: string;
  warning?: boolean;
  required?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label className="text-navy">
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </Label>
      {children}
      {error ? (
        <p
          className={cn(
            "text-xs font-medium",
            warning ? "text-amber-600" : "text-red-500",
          )}
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

function IconInput({
  icon: Icon,
  children,
  className,
  select = false,
}: {
  icon: typeof UserRound;
  children: ReactNode;
  className?: string;
  select?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex h-11 items-center rounded-md border border-input bg-background focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/40",
        select ? "overflow-visible" : "overflow-hidden",
        className,
      )}
    >
      <Icon className="pointer-events-none absolute left-3 z-[2] size-4 text-slate-400" />
      {children}
      {select ? (
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute right-3 z-[2] size-4 text-slate-400"
        />
      ) : null}
    </div>
  );
}

function TagField({
  label,
  icon: Icon,
  placeholder,
  value,
  items,
  onChange,
  onAdd,
  onRemove,
}: {
  label: string;
  icon: typeof GraduationCap;
  placeholder: string;
  value: string;
  items: string[];
  onChange: (value: string) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[#e2ebf7] bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)] p-3.5 sm:p-4">
      <div className="mb-2.5 flex items-center gap-2">
        <span className="flex size-7 items-center justify-center rounded-lg bg-[#eff6ff] text-[#3b82f6]">
          <Icon className="size-3.5" />
        </span>
        <Label className="text-navy">{label}</Label>
        {items.length > 0 ? (
          <span className="ml-auto rounded-full bg-[#eff6ff] px-2 py-0.5 text-[0.68rem] font-medium text-[#3b82f6]">
            {items.length} added
          </span>
        ) : null}
      </div>

      <div className="flex gap-2">
        <Input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              onAdd();
            }
          }}
          placeholder={placeholder}
          className="h-10 rounded-md border-[#dbe7f5] bg-white"
        />
        <button
          type="button"
          onClick={onAdd}
          aria-label="Add"
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#3b82f6_0%,#2563eb_100%)] text-white shadow-[0_4px_12px_rgb(37_99_235/0.22)] transition-all hover:brightness-105 active:translate-y-px"
        >
          <Plus className="size-4 stroke-[2.5]" />
        </button>
      </div>

      {items.length > 0 ? (
        <ul className="mt-3 flex flex-wrap gap-2">
          {items.map((item, index) => (
            <li
              key={`${item}-${index}`}
              className="group inline-flex max-w-full items-center gap-1.5 rounded-md border border-[#dbe7f5] bg-white px-2.5 py-1.5 text-sm text-[#0f2742] shadow-[0_1px_2px_rgb(15_39_66/0.04)]"
            >
              <span className="truncate">{item}</span>
              <button
                type="button"
                onClick={() => onRemove(index)}
                className="rounded-md p-0.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500"
                aria-label={`Remove ${item}`}
              >
                <X className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function PreviewInfoCard({
  icon: Icon,
  title,
  value,
}: {
  icon: typeof Clock3;
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-[#e2ebf7] bg-[#f8fbff]/80 p-4 shadow-[0_6px_18px_rgb(15_39_66/0.04)]">
      <div className="flex items-center gap-3">
        <span className="flex size-9 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#eff6ff_0%,#dbeafe_100%)] text-[#176bce]">
          <Icon className="size-4" />
        </span>
        <p className="text-sm font-bold text-[#0f2742]">{title}</p>
      </div>
      <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#475569]">
        {value}
      </p>
    </div>
  );
}

function PreviewDocumentSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-[#e2ebf7] bg-white p-5 shadow-[0_8px_24px_rgb(15_39_66/0.05)]">
      <p className="text-xs font-bold tracking-wide text-[#64748b] uppercase">
        {title}
      </p>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function PreviewSubheading({
  children,
  icon: Icon,
}: {
  children: ReactNode;
  icon?: typeof Clock3;
}) {
  return (
    <p className="flex items-center gap-2 text-sm font-bold text-[#0f2742]">
      {Icon ? <Icon className="size-4 text-[#176bce]" /> : null}
      {children}
    </p>
  );
}

function PreviewText({
  value,
  empty = "Not added yet.",
}: {
  value: string;
  empty?: string;
}) {
  const trimmed = value.trim();
  return (
    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
      {trimmed || empty}
    </p>
  );
}

function PreviewTagList({ items }: { items: string[] }) {
  if (!items.length) {
    return <p className="mt-2 text-sm text-[#94a3b8]">Not added yet.</p>;
  }
  return (
    <ul className="mt-2 flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-lg border border-[#dbe7f5] bg-[#f8fbff] px-2.5 py-1 text-xs font-medium text-[#0f2742]"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function PreviewStatusChip({ label }: { label: string }) {
  return (
    <li className="list-none rounded-full border border-[#93c5fd] bg-[#eff6ff] px-3 py-1 text-xs font-semibold text-[#0b4f8a]">
      {label}
    </li>
  );
}

function ToggleRow({
  icon: Icon,
  label,
  description,
  checked,
  onChange,
}: {
  icon: typeof Star;
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 rounded-2xl border px-4 py-4 transition-all",
        checked
          ? "border-[#93c5fd] bg-[linear-gradient(135deg,#eff6ff_0%,#ffffff_55%,#f8fbff_100%)] shadow-[0_10px_24px_rgb(23_107_206/0.1)]"
          : "border-[#e2ebf7] bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)]",
      )}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors",
            checked
              ? "bg-[#176bce] text-white shadow-[0_6px_14px_rgb(23_107_206/0.28)]"
              : "bg-[#eff6ff] text-[#3b82f6]",
          )}
        >
          <Icon className="size-4" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-navy">{label}</p>
          <p className="mt-0.5 text-xs text-[#64748b]">{description}</p>
        </div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-7 w-12 shrink-0 rounded-full transition-colors",
          checked
            ? "bg-[linear-gradient(135deg,#3b82f6_0%,#176bce_100%)] shadow-[0_4px_12px_rgb(23_107_206/0.28)]"
            : "bg-slate-200",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 size-6 rounded-full bg-white shadow transition-transform",
            checked && "translate-x-5",
          )}
        />
      </button>
    </div>
  );
}
