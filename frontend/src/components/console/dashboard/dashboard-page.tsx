"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CalendarClock,
  CalendarDays,
  ClipboardList,
  FileText,
  Inbox,
  MessageSquareQuote,
  Stethoscope,
  Users,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useAuth } from "@/components/auth/auth-provider";
import { AppointmentCalendar } from "@/components/console/dashboard/appointment-calendar";
import {
  AppointmentTrendChart,
  StatusDistributionChart,
  TreatmentPopularityChart,
} from "@/components/console/dashboard/dashboard-charts";
import { KpiCard } from "@/components/console/dashboard/kpi-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { consoleRoutes } from "@/config/console-routes";
import { useDashboardQuery } from "@/hooks/use-dashboard-queries";
import { cn } from "@/lib/utils";
import { useDashboardUIStore } from "@/stores/dashboardUI.store";
import type { DashboardRange } from "@/types/console-dashboard";

function statusTone(status: string) {
  const normalized = status.toLowerCase();
  if (normalized.includes("confirm")) return "bg-emerald-50 text-emerald-700";
  if (normalized.includes("pending") || normalized.includes("new"))
    return "bg-sky-50 text-sky-700";
  if (normalized.includes("reschedul")) return "bg-amber-50 text-amber-700";
  if (normalized.includes("complet") || normalized.includes("publish"))
    return "bg-emerald-50 text-emerald-700";
  if (normalized.includes("cancel") || normalized.includes("hidden"))
    return "bg-slate-100 text-slate-700";
  return "bg-slate-100 text-slate-700";
}

const RANGE_OPTIONS: Array<{ value: DashboardRange; label: string }> = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
  { value: "all", label: "All time" },
];

const quickActions = [
  {
    id: "new-appointment",
    label: "New appointment",
    description: "Book a chair-side slot",
    href: consoleRoutes.appointmentsAdd,
  },
  {
    id: "add-patient",
    label: "Add patient",
    description: "Create a patient record",
    href: consoleRoutes.patientsAdd,
  },
  {
    id: "enquiries",
    label: "Review enquiries",
    description: "Respond to inbox messages",
    href: consoleRoutes.enquiries,
  },
  {
    id: "doctors",
    label: "Doctors",
    description: "Manage clinician roster",
    href: consoleRoutes.doctors,
  },
];

export function ConsoleDashboardPage() {
  const reduceMotion = useReducedMotion();
  const { admin } = useAuth();
  const range = useDashboardUIStore((s) => s.range);
  const setRange = useDashboardUIStore((s) => s.setRange);
  const dashboardQuery = useDashboardQuery(range);

  const now = new Date();
  const todayLabel = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);
  const hour = now.getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const data = dashboardQuery.data;
  const stats = data?.stats;
  const statusDistribution = data?.statusDistribution ?? [];
  const upcoming = data?.upcomingAppointments ?? [];
  const recentEnquiries = data?.recentEnquiries ?? [];
  const recentActivities = data?.recentActivities ?? [];
  const adminName = admin?.fullName || "Clinic Admin";
  const loading = dashboardQuery.isPending && !data;
  const error = dashboardQuery.error;

  return (
    <div className="space-y-6">
      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-[1.5rem] border border-sky-100 bg-[linear-gradient(135deg,#0f2742_0%,#0b4f8a_48%,#176bce_100%)] p-6 text-white shadow-[0_20px_50px_rgb(15_39_66/0.18)] md:p-7 dark:border-slate-800"
      >
        <div
          className="pointer-events-none absolute -top-16 right-0 size-56 rounded-full bg-sky-300/20 blur-3xl"
          aria-hidden
        />
        <div className="relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-sky-100/85 uppercase">
              {todayLabel}
            </p>
            <h1 className="font-heading mt-2 text-[clamp(1.7rem,3vw,2.35rem)] font-bold tracking-[-0.03em]">
              {greeting}, {adminName}
            </h1>
            <p className="mt-2 max-w-xl text-sm text-sky-50/90">
              Live clinic pulse from MongoDB — appointments, patients, doctors,
              enquiries, blogs and testimonials.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="sr-only" htmlFor="dashboard-range">
              Date range
            </label>
            <select
              id="dashboard-range"
              value={range}
              onChange={(event) =>
                setRange(event.target.value as DashboardRange)
              }
              className="h-9 rounded-xl border-0 bg-white/15 px-3 text-sm text-sky-50 outline-none backdrop-blur-sm"
            >
              {RANGE_OPTIONS.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  className="text-navy"
                >
                  {option.label}
                </option>
              ))}
            </select>
            <Badge className="w-fit border-0 bg-white/15 text-sky-50">
              {dashboardQuery.isFetching ? "Refreshing…" : "Live clinic data"}
            </Badge>
          </div>
        </div>
      </motion.section>

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
          Unable to load dashboard.{" "}
          <button
            type="button"
            className="font-semibold underline"
            onClick={() => void dashboardQuery.refetch()}
          >
            Retry
          </button>
        </div>
      ) : null}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Appointments"
          value={stats?.totalAppointments ?? 0}
          hint={
            range === "all" ? "All-time bookings" : "In selected range"
          }
          icon={CalendarDays}
          accent="primary"
          delay={0.05}
        />
        <KpiCard
          label="Today’s appointments"
          value={stats?.todayAppointments ?? 0}
          hint="Scheduled for today"
          icon={CalendarClock}
          accent="accent"
          delay={0.08}
        />
        <KpiCard
          label="Patients"
          value={stats?.totalPatients ?? 0}
          hint={`${stats?.activePatients ?? 0} active`}
          icon={Users}
          accent="primary"
          delay={0.11}
        />
        <KpiCard
          label="Pending appointments"
          value={stats?.pendingAppointments ?? 0}
          hint="Awaiting confirmation"
          icon={ClipboardList}
          accent="warning"
          delay={0.14}
        />
        <KpiCard
          label="Doctors"
          value={stats?.totalDoctors ?? 0}
          hint={`${stats?.publishedDoctors ?? 0} published`}
          icon={Stethoscope}
          accent="primary"
          delay={0.17}
        />
        <KpiCard
          label="Enquiries"
          value={stats?.totalEnquiries ?? 0}
          hint={`${stats?.newEnquiries ?? 0} new`}
          icon={Inbox}
          accent="accent"
          delay={0.2}
        />
        <KpiCard
          label="Blogs"
          value={stats?.totalBlogs ?? 0}
          hint={`${stats?.publishedBlogs ?? 0} published`}
          icon={FileText}
          accent="success"
          delay={0.23}
        />
        <KpiCard
          label="Testimonials"
          value={stats?.totalTestimonials ?? 0}
          hint={`${stats?.pendingTestimonials ?? 0} pending`}
          icon={MessageSquareQuote}
          accent="warning"
          delay={0.26}
        />
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.35fr_1fr_1fr]">
        <Panel
          title="Appointment trend"
          subtitle={
            RANGE_OPTIONS.find((option) => option.value === range)?.label ||
            "Selected range"
          }
        >
          {loading ? (
            <SkeletonBlock className="h-64" />
          ) : (
            <AppointmentTrendChart data={data?.appointmentTrend ?? []} />
          )}
        </Panel>
        <Panel title="Status distribution" subtitle="Share by status">
          {loading ? (
            <SkeletonBlock className="h-64" />
          ) : (
            <>
              <StatusDistributionChart data={statusDistribution} />
              {statusDistribution.length === 0 ? (
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  No appointment statuses in this range.
                </p>
              ) : (
                <ul className="mt-2 grid grid-cols-2 gap-2">
                  {statusDistribution.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center gap-2 text-xs text-muted-foreground"
                    >
                      <span
                        className="size-2.5 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      {item.name} ({item.value})
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </Panel>
        <Panel title="Treatment popularity" subtitle="Bookings in range">
          {loading ? (
            <SkeletonBlock className="h-64" />
          ) : (
            <TreatmentPopularityChart data={data?.treatmentPopularity ?? []} />
          )}
        </Panel>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <Panel title="Upcoming appointments" subtitle="Next chairside visits">
          {loading ? (
            <SkeletonBlock className="h-48" />
          ) : upcoming.length === 0 ? (
            <EmptyState message="No upcoming appointments yet. New website bookings will appear here automatically." />
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="border-b border-sky-100 text-muted-foreground dark:border-slate-800">
                  <tr>
                    <th className="px-2 py-2 font-medium">Patient</th>
                    <th className="px-2 py-2 font-medium">Doctor</th>
                    <th className="px-2 py-2 font-medium">Treatment</th>
                    <th className="px-2 py-2 font-medium">When</th>
                    <th className="px-2 py-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sky-50 dark:divide-slate-800">
                  {upcoming.map((row) => (
                    <tr
                      key={row.id}
                      className="transition-colors hover:bg-sky-50/60 dark:hover:bg-slate-900/50"
                    >
                      <td className="px-2 py-3 font-medium text-foreground">
                        {row.patient}
                      </td>
                      <td className="px-2 py-3 text-muted-foreground">
                        {row.doctor}
                      </td>
                      <td className="px-2 py-3 text-muted-foreground">
                        {row.treatment}
                      </td>
                      <td className="px-2 py-3 text-muted-foreground">
                        {row.time}
                      </td>
                      <td className="px-2 py-3">
                        <span
                          className={cn(
                            "inline-flex rounded-md px-2 py-1 text-xs font-medium",
                            statusTone(row.status),
                          )}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>

        <Panel title="Calendar" subtitle="Current month bookings">
          {loading ? (
            <SkeletonBlock className="h-64" />
          ) : (
            <AppointmentCalendar days={data?.calendarDays ?? []} />
          )}
        </Panel>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <Panel title="Recent enquiries" subtitle="Latest inbox messages">
          {loading ? (
            <SkeletonBlock className="h-48" />
          ) : recentEnquiries.length === 0 ? (
            <EmptyState message="No enquiries yet." />
          ) : (
            <ul className="space-y-2">
              {recentEnquiries.map((item) => (
                <li key={item.id}>
                  <Link
                    href={consoleRoutes.enquiries}
                    className="flex items-start justify-between gap-3 rounded-xl border border-sky-50 bg-surface-muted/40 px-3 py-3 transition-colors hover:border-sky-200 hover:bg-sky-50/70 dark:border-slate-800 dark:hover:bg-slate-900/50"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {item.name}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {item.subject}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <span
                        className={cn(
                          "inline-flex rounded-md px-2 py-0.5 text-[0.65rem] font-medium",
                          statusTone(item.status),
                        )}
                      >
                        {item.status}
                      </span>
                      <p className="mt-1 text-[0.65rem] text-muted-foreground">
                        {item.time}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Recent activity" subtitle="Across clinic modules">
          {loading ? (
            <SkeletonBlock className="h-48" />
          ) : recentActivities.length === 0 ? (
            <EmptyState message="No recent activity yet." />
          ) : (
            <ul className="space-y-2">
              {recentActivities.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href || consoleRoutes.dashboard}
                    className="block rounded-xl border border-sky-50 bg-surface-muted/40 px-3 py-3 transition-colors hover:border-sky-200 hover:bg-sky-50/70 dark:border-slate-800 dark:hover:bg-slate-900/50"
                  >
                    <p className="text-sm text-foreground">{item.summary}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.time}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Panel title="Quick actions" subtitle="Jump into common tasks">
          <div className="grid gap-3">
            {quickActions.map((action) => (
              <Link
                key={action.id}
                href={action.href}
                className="group flex items-center justify-between rounded-xl border border-sky-100 bg-[linear-gradient(165deg,#ffffff_0%,#f0f9ff_100%)] px-3 py-3 transition-all hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-950/50"
              >
                <div>
                  <p className="font-medium text-foreground">{action.label}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {action.description}
                  </p>
                </div>
                <ArrowUpRight className="size-4 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ))}
          </div>
        </Panel>
        <Panel title="Module snapshot" subtitle="Live MongoDB counts">
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="rounded-xl border border-sky-50 bg-surface-muted/60 px-3 py-3 dark:border-slate-800">
              Upcoming visits:{" "}
              <strong className="text-foreground">
                {stats?.upcomingAppointments ?? 0}
              </strong>
            </li>
            <li className="rounded-xl border border-sky-50 bg-surface-muted/60 px-3 py-3 dark:border-slate-800">
              Published doctors / blogs / testimonials:{" "}
              <strong className="text-foreground">
                {stats?.publishedDoctors ?? 0} / {stats?.publishedBlogs ?? 0} /{" "}
                {stats?.publishedTestimonials ?? 0}
              </strong>
            </li>
            <li className="flex items-center justify-between rounded-xl border border-sky-50 bg-surface-muted/60 px-3 py-3 dark:border-slate-800">
              <span>Refresh dashboard from live APIs</span>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="h-8 rounded-xl"
                disabled={dashboardQuery.isFetching}
                onClick={() => void dashboardQuery.refetch()}
              >
                {dashboardQuery.isFetching ? "Refreshing…" : "Refresh"}
              </Button>
            </li>
          </ul>
        </Panel>
      </section>
    </div>
  );
}

function Panel({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-sky-100/90 bg-white/90 p-5 shadow-[0_10px_30px_rgb(15_39_66/0.05)] backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/60"
    >
      <div className="mb-4">
        <h2 className="font-heading text-base font-semibold text-navy dark:text-slate-100">
          {title}
        </h2>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
      {children}
    </motion.section>
  );
}

function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-xl bg-sky-50/80 dark:bg-slate-900/60",
        className,
      )}
    />
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <p className="rounded-xl border border-dashed border-sky-100 bg-surface-muted/40 px-4 py-8 text-center text-sm text-muted-foreground dark:border-slate-700">
      {message}
    </p>
  );
}
