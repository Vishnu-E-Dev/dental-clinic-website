import { Resend } from "resend";
import { brandConfig } from "@/config/brand";
import {
  inquiryTypeLabels,
  type ContactInquiryInput,
} from "@/lib/contact/schema";

export type ContactEmailResult =
  | { sent: true; id?: string }
  | { sent: false; reason: string };

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function sendContactNotification(
  data: ContactInquiryInput,
): Promise<ContactEmailResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const notifyTo =
    process.env.CONTACT_NOTIFY_EMAIL?.trim() || brandConfig.contact.emailDisplay;
  const from =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    `${brandConfig.shortName} <onboarding@resend.dev>`;

  if (!apiKey) {
    return {
      sent: false,
      reason:
        "RESEND_API_KEY is not configured. Inquiry was stored without email notification.",
    };
  }

  if (!notifyTo || notifyTo.includes("example")) {
    return {
      sent: false,
      reason:
        "CONTACT_NOTIFY_EMAIL is missing or still a placeholder. Inquiry was stored without email notification.",
    };
  }

  const resend = new Resend(apiKey);
  const typeLabel = inquiryTypeLabels[data.inquiryType];

  const { data: result, error } = await resend.emails.send({
    from,
    to: [notifyTo],
    replyTo: data.email,
    subject: `[Clinic inquiry] ${data.subject}`,
    html: `
      <div style="font-family:system-ui,sans-serif;line-height:1.5;color:#0f2742">
        <h2 style="margin:0 0 12px">New contact inquiry</h2>
        <p style="margin:0 0 16px">A message was submitted from the ${brandConfig.name} website.</p>
        <table style="border-collapse:collapse;width:100%;max-width:640px">
          <tr><td style="padding:6px 0;font-weight:600">Name</td><td style="padding:6px 0">${escapeHtml(data.fullName)}</td></tr>
          <tr><td style="padding:6px 0;font-weight:600">Email</td><td style="padding:6px 0">${escapeHtml(data.email)}</td></tr>
          <tr><td style="padding:6px 0;font-weight:600">Phone</td><td style="padding:6px 0">${escapeHtml(data.phone)}</td></tr>
          <tr><td style="padding:6px 0;font-weight:600">Inquiry type</td><td style="padding:6px 0">${escapeHtml(typeLabel)}</td></tr>
          <tr><td style="padding:6px 0;font-weight:600">Subject</td><td style="padding:6px 0">${escapeHtml(data.subject)}</td></tr>
        </table>
        <p style="margin:18px 0 6px;font-weight:600">Message</p>
        <p style="margin:0;white-space:pre-wrap">${escapeHtml(data.message)}</p>
      </div>
    `,
  });

  if (error) {
    return { sent: false, reason: error.message };
  }

  return { sent: true, id: result?.id };
}
