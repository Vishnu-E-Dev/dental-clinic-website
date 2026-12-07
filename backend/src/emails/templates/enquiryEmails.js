import { clinicBrand } from "../../config/clinic.js";
import { escapeAttr, escapeHtml, renderEmailLayout } from "../layout.js";

const c = clinicBrand.colors;

function enquirySubjectLabel(enquiry) {
  const value = String(enquiry?.subject || "").trim();
  return value || "Website enquiry";
}

function enquiryMessageLabel(enquiry) {
  return String(enquiry?.message || "").trim() || "(No message provided)";
}

function nl2brEscaped(value) {
  return escapeHtml(value).replace(/\r\n|\r|\n/g, "<br />");
}

/**
 * Premium enquiry reply HTML — custom layout (not appointment shell).
 * Sent to the enquiry submitter's email address.
 */
function renderEnquiryReplyHtml({
  enquiry,
  replyBody,
  authorName,
  subjectLabel,
}) {
  const website = String(clinicBrand.websiteUrl || "").replace(/\/$/, "");
  const contactHref = website ? `${website}/contact-us` : website;
  const phoneHref = `tel:${String(clinicBrand.phone).replace(/\s+/g, "")}`;
  const safeAuthor = escapeHtml(authorName || clinicBrand.name);
  const safeName = escapeHtml(enquiry.fullName || "there");
  const safeRef = escapeHtml(enquiry.referenceId || "");
  const safeSubject = escapeHtml(subjectLabel);
  const safeType = escapeHtml(enquiry.inquiryTypeLabel || enquiry.inquiryType || "");
  const replyHtml = nl2brEscaped(replyBody);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light" />
  <title>Reply from ${escapeHtml(clinicBrand.name)}</title>
</head>
<body style="margin:0;padding:0;background:#eef4fb;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
    ${escapeHtml(clinicBrand.name)} replied to your enquiry ${enquiry.referenceId || ""}.
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef4fb;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:${c.white};border-radius:20px;overflow:hidden;border:1px solid #d5e6f8;box-shadow:0 18px 48px rgba(15,39,66,0.12);">
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,${c.navy} 0%,${c.primary} 48%,${c.secondary} 100%);padding:26px 30px 24px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="width:48px;vertical-align:middle;">
                    <div style="width:44px;height:44px;border-radius:14px;background:rgba(255,255,255,0.16);border:1px solid rgba(255,255,255,0.28);text-align:center;line-height:44px;font-family:Arial,Helvetica,sans-serif;font-size:18px;font-weight:700;color:#ffffff;">
                      D
                    </div>
                  </td>
                  <td style="padding-left:12px;vertical-align:middle;">
                    <div style="font-family:Arial,Helvetica,sans-serif;font-size:18px;font-weight:700;color:#ffffff;letter-spacing:-0.02em;">
                      ${escapeHtml(clinicBrand.name)}
                    </div>
                    <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:rgba(224,242,254,0.92);margin-top:3px;">
                      ${escapeHtml(clinicBrand.tagline)}
                    </div>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="display:inline-block;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.22);font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#e0f2fe;">
                      Enquiry reply
                    </span>
                  </td>
                </tr>
              </table>
              <div style="margin-top:22px;">
                <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:rgba(186,230,253,0.95);">
                  A message from our clinic team
                </div>
                <h1 style="margin:8px 0 0;font-family:Georgia,'Times New Roman',serif;font-size:28px;line-height:1.25;color:#ffffff;font-weight:700;letter-spacing:-0.02em;">
                  We’ve replied to your enquiry
                </h1>
              </div>
            </td>
          </tr>

          <!-- Greeting + reply -->
          <tr>
            <td style="padding:28px 30px 8px;">
              <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.65;color:#334155;">
                Dear <strong style="color:${c.navy};">${safeName}</strong>,
              </p>
              <p style="margin:12px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.65;color:#475569;">
                Thank you for contacting ${escapeHtml(clinicBrand.name)}. Our team has reviewed your enquiry
                <strong style="color:${c.navy};">${safeRef}</strong>${
                  subjectLabel && subjectLabel !== "Website enquiry"
                    ? ` about <strong style="color:${c.navy};">${safeSubject}</strong>`
                    : ""
                } and prepared the reply below.
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:16px 30px 8px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-radius:16px;overflow:hidden;border:1px solid #cfe0f4;background:linear-gradient(180deg,#f8fbff 0%,#ffffff 100%);">
                <tr>
                  <td style="padding:14px 18px;background:linear-gradient(90deg,rgba(11,79,138,0.08),rgba(14,165,233,0.06));border-bottom:1px solid #dbeafe;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:${c.primary};">
                          Clinic reply
                        </td>
                        <td align="right" style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:${c.muted};">
                          From ${safeAuthor}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:18px 20px 20px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.7;color:${c.navy};">
                    ${replyHtml}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Enquiry summary -->
          <tr>
            <td style="padding:18px 30px 8px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${c.lightBlue};border:1px solid #dbeafe;border-radius:14px;">
                <tr>
                  <td style="padding:16px 18px;">
                    <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:${c.muted};margin-bottom:10px;">
                      Your enquiry summary
                    </div>
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding:8px 0;border-bottom:1px solid ${c.border};font-family:Arial,Helvetica,sans-serif;font-size:13px;color:${c.muted};width:36%;">Reference</td>
                        <td style="padding:8px 0;border-bottom:1px solid ${c.border};font-family:Arial,Helvetica,sans-serif;font-size:14px;color:${c.navy};font-weight:600;">${safeRef}</td>
                      </tr>
                      <tr>
                        <td style="padding:8px 0;border-bottom:1px solid ${c.border};font-family:Arial,Helvetica,sans-serif;font-size:13px;color:${c.muted};">Subject</td>
                        <td style="padding:8px 0;border-bottom:1px solid ${c.border};font-family:Arial,Helvetica,sans-serif;font-size:14px;color:${c.navy};font-weight:600;">${safeSubject}</td>
                      </tr>
                      ${
                        safeType
                          ? `<tr>
                        <td style="padding:8px 0;border-bottom:1px solid ${c.border};font-family:Arial,Helvetica,sans-serif;font-size:13px;color:${c.muted};">Type</td>
                        <td style="padding:8px 0;border-bottom:1px solid ${c.border};font-family:Arial,Helvetica,sans-serif;font-size:14px;color:${c.navy};font-weight:600;">${safeType}</td>
                      </tr>`
                          : ""
                      }
                      <tr>
                        <td style="padding:8px 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;color:${c.muted};vertical-align:top;">Your message</td>
                        <td style="padding:8px 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.55;color:#475569;">${nl2brEscaped(enquiryMessageLabel(enquiry))}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTAs -->
          <tr>
            <td style="padding:22px 30px 10px;">
              <table role="presentation" cellpadding="0" cellspacing="0">
                <tr>
                  ${
                    website
                      ? `<td style="padding-right:10px;">
                    <a href="${escapeAttr(website)}" style="display:inline-block;background:linear-gradient(135deg,${c.primary},${c.secondary});color:#ffffff;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;padding:12px 20px;border-radius:999px;">
                      Visit our website
                    </a>
                  </td>`
                      : ""
                  }
                  <td>
                    <a href="${escapeAttr(phoneHref)}" style="display:inline-block;background:#ffffff;color:${c.primary};text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;padding:11px 18px;border-radius:999px;border:1px solid #bfd4ea;">
                      Call the clinic
                    </a>
                  </td>
                </tr>
              </table>
              <p style="margin:16px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.55;color:${c.muted};">
                Need more help? Reply to this email or
                ${
                  contactHref
                    ? `<a href="${escapeAttr(contactHref)}" style="color:${c.primary};text-decoration:none;font-weight:600;">send another message</a>`
                    : "contact the clinic"
                }
                during published hours.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f8fafc;border-top:1px solid ${c.border};padding:18px 30px;">
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:${c.muted};line-height:1.6;">
                <strong style="color:${c.navy};">${escapeHtml(clinicBrand.name)}</strong><br />
                ${escapeHtml(clinicBrand.address)}<br />
                ${escapeHtml(clinicBrand.hours)}<br />
                <a href="${escapeAttr(phoneHref)}" style="color:${c.primary};text-decoration:none;">${escapeHtml(clinicBrand.phone)}</a>
                ·
                <a href="mailto:${escapeAttr(clinicBrand.email)}" style="color:${c.primary};text-decoration:none;">${escapeHtml(clinicBrand.email)}</a>
              </div>
            </td>
          </tr>
        </table>
        <div style="max-width:620px;margin:14px auto 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#94a3b8;text-align:center;line-height:1.5;">
          This email was sent because you submitted an enquiry on the ${escapeHtml(clinicBrand.name)} website.
        </div>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildEnquiryReceivedStaffEmail(enquiry) {
  const subjectLabel = enquirySubjectLabel(enquiry);
  const messageLabel = enquiryMessageLabel(enquiry);
  const subject = `New enquiry ${enquiry.referenceId} · ${subjectLabel}`;
  const html = renderEmailLayout({
    preheader: `${enquiry.fullName} sent a new enquiry.`,
    eyebrow: "New website enquiry",
    title: "A new enquiry was submitted",
    accent: c.accent,
    introHtml: `<p style="margin:0;">A visitor submitted the contact form. Details are below.</p>`,
    detailsRows: [
      { label: "Reference", value: enquiry.referenceId },
      { label: "Name", value: enquiry.fullName },
      { label: "Email", value: enquiry.email },
      { label: "Phone", value: enquiry.phone },
      { label: "Type", value: enquiry.inquiryTypeLabel || enquiry.inquiryType },
      { label: "Source", value: enquiry.sourceLabel },
      { label: "Subject", value: subjectLabel },
      { label: "Message", value: messageLabel },
    ],
    ctaLabel: "Open admin panel",
    ctaHref: `${String(clinicBrand.websiteUrl || "").replace(/\/$/, "")}/admin/enquiries`,
    footerNote: "Reply from the Enquiry Management module to email the patient.",
  });
  const text = [
    `New enquiry ${enquiry.referenceId}`,
    `From: ${enquiry.fullName} <${enquiry.email}>`,
    `Phone: ${enquiry.phone}`,
    `Subject: ${subjectLabel}`,
    "",
    messageLabel,
  ].join("\n");
  return { subject, html, text };
}

export function buildEnquiryReplyPatientEmail(enquiry, replyBody, authorName) {
  const subjectLabel = enquirySubjectLabel(enquiry);
  const subject = `Re: ${subjectLabel} · ${enquiry.referenceId}`;
  const html = renderEnquiryReplyHtml({
    enquiry,
    replyBody,
    authorName,
    subjectLabel,
  });
  const text = [
    `Dear ${enquiry.fullName || "there"},`,
    "",
    `Thank you for contacting ${clinicBrand.name}. Here is our reply to enquiry ${enquiry.referenceId}${
      subjectLabel !== "Website enquiry" ? ` (${subjectLabel})` : ""
    }:`,
    "",
    replyBody,
    "",
    `— ${authorName || clinicBrand.name}`,
    "",
    `Reference: ${enquiry.referenceId}`,
    `${clinicBrand.name}`,
    clinicBrand.phone,
    clinicBrand.email,
    clinicBrand.hours,
  ].join("\n");
  return { subject, html, text };
}
