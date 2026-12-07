import {
  ACTIVE_BOOKING_STATUSES,
  Appointment,
  toConsoleAppointment,
} from "../models/appointment.model.js";
import { Blog } from "../models/blog.model.js";
import { Doctor } from "../models/doctor.model.js";
import { Enquiry, toConsoleEnquiry } from "../models/enquiry.model.js";
import { Patient } from "../models/patient.model.js";
import { Testimonial } from "../models/testimonial.model.js";

function clinicNow() {
  return new Date(Date.now() + 5.5 * 60 * 60 * 1000);
}

function todayIsoInClinic() {
  return clinicNow().toISOString().slice(0, 10);
}

function daysAgoIso(days) {
  const ist = clinicNow();
  ist.setUTCDate(ist.getUTCDate() - days);
  return ist.toISOString().slice(0, 10);
}

function relativeTime(dateInput) {
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return "";
  const diffMs = Date.now() - date.getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hr ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

function statusLabel(status) {
  return String(status || "")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function trendWindowDays(range) {
  if (range === "30d") return 30;
  if (range === "90d") return 90;
  return 7;
}

function dateFilterForRange(range) {
  if (!range || range === "all") return {};
  const days = trendWindowDays(range === "7d" ? "7d" : range);
  return { appointmentDate: { $gte: daysAgoIso(days - 1) } };
}

export async function getConsoleDashboard(query = {}) {
  const range = query.range || "7d";
  const today = todayIsoInClinic();
  const trendDays = trendWindowDays(range === "all" ? "7d" : range);
  const appointmentRangeFilter = dateFilterForRange(range);

  const [
    appointmentTotal,
    appointmentToday,
    appointmentPending,
    appointmentConfirmed,
    appointmentCompleted,
    appointmentCancelled,
    appointmentNoShow,
    appointmentRescheduled,
    appointmentUpcoming,
    patientTotal,
    patientActive,
    doctorTotal,
    doctorActive,
    doctorPublished,
    enquiryTotal,
    enquiryNew,
    enquiryPending,
    blogTotal,
    blogPublished,
    blogDraft,
    testimonialTotal,
    testimonialPublished,
    testimonialPending,
    upcomingRows,
    treatmentAgg,
    recentEnquiries,
    recentAppointments,
    recentBlogs,
    recentTestimonials,
  ] = await Promise.all([
    Appointment.countDocuments(appointmentRangeFilter),
    Appointment.countDocuments({ appointmentDate: today }),
    Appointment.countDocuments({
      ...appointmentRangeFilter,
      status: "pending",
    }),
    Appointment.countDocuments({
      ...appointmentRangeFilter,
      status: "confirmed",
    }),
    Appointment.countDocuments({
      ...appointmentRangeFilter,
      status: "completed",
    }),
    Appointment.countDocuments({
      ...appointmentRangeFilter,
      status: "cancelled",
    }),
    Appointment.countDocuments({
      ...appointmentRangeFilter,
      status: "no_show",
    }),
    Appointment.countDocuments({
      ...appointmentRangeFilter,
      status: "rescheduled",
    }),
    Appointment.countDocuments({
      status: { $in: ACTIVE_BOOKING_STATUSES },
      appointmentDate: { $gte: today },
    }),
    Patient.countDocuments(),
    Patient.countDocuments({ archived: false }),
    Doctor.countDocuments(),
    Doctor.countDocuments({ isActive: true }),
    Doctor.countDocuments({ publishStatus: "published", isActive: true }),
    Enquiry.countDocuments(),
    Enquiry.countDocuments({ status: "new" }),
    Enquiry.countDocuments({ status: "pending" }),
    Blog.countDocuments(),
    Blog.countDocuments({ status: "published" }),
    Blog.countDocuments({ status: "draft" }),
    Testimonial.countDocuments(),
    Testimonial.countDocuments({ status: "published" }),
    Testimonial.countDocuments({ status: "pending" }),
    Appointment.find({
      status: { $in: ACTIVE_BOOKING_STATUSES },
      appointmentDate: { $gte: today },
    })
      .sort({ appointmentDate: 1, startTime: 1 })
      .limit(8)
      .lean(),
    Appointment.aggregate([
      ...(Object.keys(appointmentRangeFilter).length
        ? [{ $match: appointmentRangeFilter }]
        : []),
      { $group: { _id: "$treatmentName", value: { $sum: 1 } } },
      { $sort: { value: -1 } },
      { $limit: 6 },
    ]),
    Enquiry.find()
      .sort({ createdAt: -1 })
      .limit(6)
      .lean(),
    Appointment.find()
      .sort({ updatedAt: -1 })
      .limit(12)
      .lean(),
    Blog.find()
      .sort({ updatedAt: -1 })
      .limit(4)
      .lean(),
    Testimonial.find()
      .sort({ updatedAt: -1 })
      .limit(4)
      .lean(),
  ]);

  const trendStart = daysAgoIso(trendDays - 1);
  const trendAgg = await Appointment.aggregate([
    { $match: { appointmentDate: { $gte: trendStart, $lte: today } } },
    { $group: { _id: "$appointmentDate", appointments: { $sum: 1 } } },
  ]);
  const trendMap = Object.fromEntries(
    trendAgg.map((row) => [row._id, row.appointments]),
  );
  const appointmentTrend = [];
  for (let i = trendDays - 1; i >= 0; i -= 1) {
    const iso = daysAgoIso(i);
    const weekday = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][
      new Date(`${iso}T00:00:00Z`).getUTCDay()
    ];
    appointmentTrend.push({
      label: trendDays > 7 ? iso.slice(5) : weekday,
      appointments: trendMap[iso] || 0,
      date: iso,
    });
  }

  const monthPrefix = today.slice(0, 8);
  const monthAppointments = await Appointment.find({
    appointmentDate: {
      $gte: `${monthPrefix}01`,
      $lte: `${monthPrefix}31`,
    },
  })
    .select("appointmentDate")
    .lean();

  const countByDay = monthAppointments.reduce((acc, row) => {
    acc[row.appointmentDate] = (acc[row.appointmentDate] || 0) + 1;
    return acc;
  }, {});

  const activities = [];

  for (const row of recentAppointments) {
    const mapped = toConsoleAppointment(row);
    const latest = Array.isArray(row.timeline) && row.timeline.length
      ? row.timeline[row.timeline.length - 1]
      : null;
    activities.push({
      id: `apt-${mapped.id}-${latest?.id || mapped.updatedAt}`,
      module: "appointments",
      summary:
        latest?.summary ||
        `Appointment ${mapped.referenceId} for ${mapped.patientName}`,
      time: relativeTime(latest?.at || mapped.updatedAt),
      at: new Date(latest?.at || mapped.updatedAt).toISOString(),
      href: `/admin/appointments`,
    });
  }

  for (const row of recentEnquiries) {
    const mapped = toConsoleEnquiry(row);
    activities.push({
      id: `enq-${mapped.id}`,
      module: "enquiries",
      summary: `Enquiry from ${mapped.fullName} · ${mapped.inquiryTypeLabel || mapped.inquiryType}`,
      time: relativeTime(mapped.createdAt),
      at: mapped.createdAt,
      href: `/admin/enquiries`,
    });
  }

  for (const row of recentBlogs) {
    activities.push({
      id: `blog-${String(row._id)}`,
      module: "blogs",
      summary: `${statusLabel(row.status)} blog “${row.title}”`,
      time: relativeTime(row.updatedAt || row.createdAt),
      at: new Date(row.updatedAt || row.createdAt).toISOString(),
      href: `/admin/blogs`,
    });
  }

  for (const row of recentTestimonials) {
    activities.push({
      id: `tst-${String(row._id)}`,
      module: "testimonials",
      summary: `${statusLabel(row.status)} testimonial from ${row.patientName}`,
      time: relativeTime(row.updatedAt || row.createdAt),
      at: new Date(row.updatedAt || row.createdAt).toISOString(),
      href: `/admin/testimonials`,
    });
  }

  activities.sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());

  const notifications = [];
  if (appointmentPending > 0) {
    notifications.push({
      id: "pending-appointments",
      title: `${appointmentPending} appointment${appointmentPending === 1 ? "" : "s"} awaiting confirmation`,
      time: "Just now",
      href: "/admin/appointments?status=pending",
    });
  }
  if (enquiryNew > 0) {
    notifications.push({
      id: "new-enquiries",
      title: `${enquiryNew} new enquir${enquiryNew === 1 ? "y" : "ies"} in inbox`,
      time: "Just now",
      href: "/admin/enquiries?status=new",
    });
  }
  if (testimonialPending > 0) {
    notifications.push({
      id: "pending-testimonials",
      title: `${testimonialPending} testimonial${testimonialPending === 1 ? "" : "s"} pending approval`,
      time: "Just now",
      href: "/admin/testimonials?status=pending",
    });
  }
  if (blogDraft > 0) {
    notifications.push({
      id: "draft-blogs",
      title: `${blogDraft} blog draft${blogDraft === 1 ? "" : "s"} ready to review`,
      time: "Just now",
      href: "/admin/blogs?status=draft",
    });
  }

  return {
    range,
    generatedAt: new Date().toISOString(),
    stats: {
      totalAppointments: appointmentTotal,
      todayAppointments: appointmentToday,
      pendingAppointments: appointmentPending,
      upcomingAppointments: appointmentUpcoming,
      totalPatients: patientTotal,
      activePatients: patientActive,
      totalDoctors: doctorTotal,
      activeDoctors: doctorActive,
      publishedDoctors: doctorPublished,
      totalEnquiries: enquiryTotal,
      newEnquiries: enquiryNew,
      pendingEnquiries: enquiryPending,
      totalBlogs: blogTotal,
      publishedBlogs: blogPublished,
      draftBlogs: blogDraft,
      totalTestimonials: testimonialTotal,
      publishedTestimonials: testimonialPublished,
      pendingTestimonials: testimonialPending,
      // keep legacy appointment-stats shape used by existing charts UI
      total: appointmentTotal,
      today: appointmentToday,
      pending: appointmentPending,
      confirmed: appointmentConfirmed,
      completed: appointmentCompleted,
      cancelled: appointmentCancelled,
      noShow: appointmentNoShow,
      rescheduled: appointmentRescheduled,
      upcoming: appointmentUpcoming,
    },
    appointmentTrend,
    statusDistribution: [
      { name: "Confirmed", value: appointmentConfirmed, color: "#0b4f8a" },
      { name: "Pending", value: appointmentPending, color: "#0ea5e9" },
      { name: "Completed", value: appointmentCompleted, color: "#15803d" },
      { name: "Cancelled", value: appointmentCancelled, color: "#64748b" },
      { name: "No Show", value: appointmentNoShow, color: "#b45309" },
      { name: "Rescheduled", value: appointmentRescheduled, color: "#b45309" },
    ].filter((item) => item.value > 0),
    treatmentPopularity: treatmentAgg.map((row) => ({
      name: row._id || "Other",
      value: row.value,
    })),
    upcomingAppointments: upcomingRows.map((row) => {
      const mapped = toConsoleAppointment(row);
      const isToday = mapped.appointmentDate === today;
      return {
        id: mapped.id,
        patient: mapped.patientName,
        doctor: mapped.doctorName,
        treatment: mapped.treatmentName,
        time: `${isToday ? "Today" : mapped.appointmentDate} · ${mapped.startTime}`,
        status: statusLabel(mapped.status),
        appointmentDate: mapped.appointmentDate,
        startTime: mapped.startTime,
      };
    }),
    calendarDays: Object.entries(countByDay).map(([date, count]) => ({
      date,
      count,
    })),
    recentEnquiries: recentEnquiries.map((row) => {
      const mapped = toConsoleEnquiry(row);
      return {
        id: mapped.id,
        name: mapped.fullName,
        subject: mapped.subject || mapped.inquiryTypeLabel || "Enquiry",
        status: statusLabel(mapped.status),
        time: relativeTime(mapped.createdAt),
        createdAt: mapped.createdAt,
      };
    }),
    recentActivities: activities.slice(0, 10).map(({ at: _at, ...rest }) => rest),
    notifications,
  };
}
