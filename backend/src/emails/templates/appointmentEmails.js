import { clinicBrand } from "../../config/clinic.js";
import {
  detailRowsFromContext,
  escapeHtml,
  renderEmailLayout,
} from "../layout.js";

const c = clinicBrand.colors;
const bookUrl = `${clinicBrand.websiteUrl.replace(/\/$/, "")}/book`;

function greeting(name) {
  return `Dear ${escapeHtml(name)},`;
}

function statusPill(label, bg, color) {
  return `
    <div style="display:inline-block;background:${bg};color:${color};font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;padding:6px 12px;border-radius:999px;">
      ${escapeHtml(label)}
    </div>`;
}

export function buildBookingReceivedEmail(ctx) {
  const subject = `Appointment request received · ${ctx.referenceId}`;
  const html = renderEmailLayout({
    preheader: `We received your appointment request for ${ctx.appointmentDateLabel}.`,
    eyebrow: "Booking received",
    title: "Your appointment request is in",
    accent: c.accent,
    introHtml: `
      <p style="margin:0 0 12px;">${greeting(ctx.patientName)}</p>
      <p style="margin:0;">Thank you for choosing ${escapeHtml(clinicBrand.name)}. We have received your appointment request and our team will confirm your slot shortly.</p>`,
    highlightHtml: statusPill("Pending confirmation", "#e0f2fe", c.primary),
    detailsRows: detailRowsFromContext(ctx),
    ctaLabel: "Visit our website",
    ctaHref: clinicBrand.websiteUrl,
    footerNote: `If you need to change anything, reply to this email or call us at ${escapeHtml(clinicBrand.phone)}.`,
  });
  const text = [
    `Dear ${ctx.patientName},`,
    "",
    "We received your appointment request.",
    `Reference: ${ctx.referenceId}`,
    `Date: ${ctx.appointmentDateLabel}`,
    `Time: ${ctx.timeRangeLabel}`,
    `Treatment: ${ctx.treatmentName}`,
    `Doctor: ${ctx.doctorName}`,
    "",
    `${clinicBrand.name} · ${clinicBrand.phone}`,
  ].join("\n");
  return { subject, html, text };
}

export function buildConfirmedEmail(ctx) {
  const subject = `Appointment confirmed · ${ctx.referenceId}`;
  const html = renderEmailLayout({
    preheader: `Your visit on ${ctx.appointmentDateLabel} at ${ctx.timeRangeLabel} is confirmed.`,
    eyebrow: "Confirmed",
    title: "Your appointment is confirmed",
    accent: c.success,
    introHtml: `
      <p style="margin:0 0 12px;">${greeting(ctx.patientName)}</p>
      <p style="margin:0;">Great news — your appointment at ${escapeHtml(clinicBrand.name)} is confirmed. We look forward to welcoming you.</p>`,
    highlightHtml: statusPill("Confirmed", "#dcfce7", c.success),
    detailsRows: detailRowsFromContext(ctx),
    ctaLabel: "Manage booking info",
    ctaHref: bookUrl,
    footerNote: `Please arrive a few minutes early. Call ${escapeHtml(clinicBrand.phone)} if you need assistance.`,
  });
  const text = [
    `Dear ${ctx.patientName},`,
    "",
    "Your appointment is confirmed.",
    `Reference: ${ctx.referenceId}`,
    `Date: ${ctx.appointmentDateLabel}`,
    `Time: ${ctx.timeRangeLabel}`,
    `Treatment: ${ctx.treatmentName}`,
    `Doctor: ${ctx.doctorName}`,
    "",
    `${clinicBrand.name} · ${clinicBrand.phone}`,
  ].join("\n");
  return { subject, html, text };
}

export function buildRescheduledEmail(ctx) {
  const subject = `Appointment rescheduled · ${ctx.referenceId}`;
  const previous = ctx.previousSchedule
    ? `<p style="margin:12px 0 0;padding:12px 14px;background:#faf5ff;border:1px solid #e9d5ff;border-radius:12px;font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#6b21a8;">
        Previous schedule: <strong>${escapeHtml(ctx.previousSchedule.dateLabel)}</strong>
        · ${escapeHtml(ctx.previousSchedule.timeRangeLabel)}
      </p>`
    : "";
  const reason = ctx.rescheduleReason
    ? `<p style="margin:10px 0 0;">Reason: ${escapeHtml(ctx.rescheduleReason)}</p>`
    : "";

  const html = renderEmailLayout({
    preheader: `Your appointment moved to ${ctx.appointmentDateLabel}, ${ctx.timeRangeLabel}.`,
    eyebrow: "Rescheduled",
    title: "Your appointment has been rescheduled",
    accent: "#7c3aed",
    introHtml: `
      <p style="margin:0 0 12px;">${greeting(ctx.patientName)}</p>
      <p style="margin:0;">Your appointment details have been updated. Please review the new date and time below.</p>
      ${previous}${reason}`,
    highlightHtml: statusPill("Rescheduled", "#f3e8ff", "#6b21a8"),
    detailsRows: detailRowsFromContext(ctx),
    ctaLabel: "View clinic website",
    ctaHref: clinicBrand.websiteUrl,
    footerNote: `Questions? Contact us at ${escapeHtml(clinicBrand.phone)}.`,
  });
  const text = [
    `Dear ${ctx.patientName},`,
    "",
    "Your appointment has been rescheduled.",
    `Reference: ${ctx.referenceId}`,
    `New date: ${ctx.appointmentDateLabel}`,
    `New time: ${ctx.timeRangeLabel}`,
    ctx.previousSchedule
      ? `Previous: ${ctx.previousSchedule.dateLabel} ${ctx.previousSchedule.timeRangeLabel}`
      : "",
    `Treatment: ${ctx.treatmentName}`,
    `Doctor: ${ctx.doctorName}`,
    "",
    `${clinicBrand.name} · ${clinicBrand.phone}`,
  ]
    .filter(Boolean)
    .join("\n");
  return { subject, html, text };
}

export function buildCancelledEmail(ctx) {
  const subject = `Appointment cancelled · ${ctx.referenceId}`;
  const html = renderEmailLayout({
    preheader: `Your appointment ${ctx.referenceId} has been cancelled.`,
    eyebrow: "Cancelled",
    title: "Your appointment has been cancelled",
    accent: c.danger,
    introHtml: `
      <p style="margin:0 0 12px;">${greeting(ctx.patientName)}</p>
      <p style="margin:0;">This appointment has been cancelled. You are welcome to book a new visit whenever you are ready.</p>`,
    highlightHtml: statusPill("Cancelled", "#fee2e2", c.danger),
    detailsRows: detailRowsFromContext(ctx),
    ctaLabel: "Book a new appointment",
    ctaHref: bookUrl,
    footerNote: `If this was unexpected, please call ${escapeHtml(clinicBrand.phone)} and we will help right away.`,
  });
  const text = [
    `Dear ${ctx.patientName},`,
    "",
    "Your appointment has been cancelled.",
    `Reference: ${ctx.referenceId}`,
    `Date: ${ctx.appointmentDateLabel}`,
    `Time: ${ctx.timeRangeLabel}`,
    "",
    `Book again: ${bookUrl}`,
    `${clinicBrand.name} · ${clinicBrand.phone}`,
  ].join("\n");
  return { subject, html, text };
}

export function buildReminderEmail(ctx) {
  const subject = `Reminder: appointment tomorrow · ${ctx.referenceId}`;
  const html = renderEmailLayout({
    preheader: `Friendly reminder: ${ctx.appointmentDateLabel} at ${ctx.timeRangeLabel}.`,
    eyebrow: "24-hour reminder",
    title: "Your appointment is coming up",
    accent: c.warning,
    introHtml: `
      <p style="margin:0 0 12px;">${greeting(ctx.patientName)}</p>
      <p style="margin:0;">This is a friendly reminder that your appointment at ${escapeHtml(clinicBrand.name)} is scheduled within the next 24 hours.</p>`,
    highlightHtml: statusPill("Reminder", "#ffedd5", c.warning),
    detailsRows: detailRowsFromContext(ctx),
    ctaLabel: "Get directions / contact",
    ctaHref: clinicBrand.websiteUrl,
    footerNote: `Clinic hours: ${escapeHtml(clinicBrand.hours)}. Need to reschedule? Call ${escapeHtml(clinicBrand.phone)}.`,
  });
  const text = [
    `Dear ${ctx.patientName},`,
    "",
    "Reminder: your appointment is within 24 hours.",
    `Reference: ${ctx.referenceId}`,
    `Date: ${ctx.appointmentDateLabel}`,
    `Time: ${ctx.timeRangeLabel}`,
    `Treatment: ${ctx.treatmentName}`,
    `Doctor: ${ctx.doctorName}`,
    "",
    `${clinicBrand.name} · ${clinicBrand.phone}`,
  ].join("\n");
  return { subject, html, text };
}

export function buildEmailContent(type, ctx) {
  switch (type) {
    case "booking_received":
      return buildBookingReceivedEmail(ctx);
    case "appointment_confirmed":
      return buildConfirmedEmail(ctx);
    case "appointment_rescheduled":
      return buildRescheduledEmail(ctx);
    case "appointment_cancelled":
      return buildCancelledEmail(ctx);
    case "appointment_reminder_24h":
      return buildReminderEmail(ctx);
    default:
      throw new Error(`Unknown email type: ${type}`);
  }
}
