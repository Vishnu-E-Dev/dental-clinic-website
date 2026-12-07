import { clinicBrand } from "../config/clinic.js";

const c = clinicBrand.colors;

/**
 * Premium responsive HTML email shell matching DentalCare branding.
 * Table-based layout for broad client support.
 */
export function renderEmailLayout({
  preheader = "",
  eyebrow = "",
  title,
  introHtml,
  detailsRows = [],
  highlightHtml = "",
  ctaLabel = "",
  ctaHref = "",
  footerNote = "",
  accent = c.primary,
}) {
  const rowsHtml = detailsRows
    .filter((row) => row && row.value)
    .map(
      (row) => `
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid ${c.border};font-family:Arial,Helvetica,sans-serif;font-size:13px;color:${c.muted};width:38%;vertical-align:top;">
          ${escapeHtml(row.label)}
        </td>
        <td style="padding:10px 0;border-bottom:1px solid ${c.border};font-family:Arial,Helvetica,sans-serif;font-size:14px;color:${c.navy};font-weight:600;vertical-align:top;">
          ${escapeHtml(String(row.value))}
        </td>
      </tr>`,
    )
    .join("");

  const ctaBlock =
    ctaLabel && ctaHref
      ? `
      <tr>
        <td style="padding:24px 0 8px;">
          <a href="${escapeAttr(ctaHref)}" style="display:inline-block;background:linear-gradient(135deg,${c.primary},${c.secondary});color:#ffffff;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;padding:12px 22px;border-radius:999px;">
            ${escapeHtml(ctaLabel)}
          </a>
        </td>
      </tr>`
      : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background:#f1f5f9;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
    ${escapeHtml(preheader)}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:${c.white};border-radius:18px;overflow:hidden;border:1px solid #dbeafe;box-shadow:0 12px 40px rgba(15,39,66,0.08);">
          <tr>
            <td style="background:linear-gradient(135deg,${c.navy} 0%,${c.primary} 52%,${c.secondary} 100%);padding:22px 28px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="width:44px;vertical-align:middle;">
                    <div style="width:40px;height:40px;border-radius:12px;background:rgba(255,255,255,0.16);border:1px solid rgba(255,255,255,0.28);text-align:center;line-height:40px;font-family:Arial,Helvetica,sans-serif;font-size:18px;font-weight:700;color:#ffffff;">
                      D
                    </div>
                  </td>
                  <td style="padding-left:12px;vertical-align:middle;">
                    <div style="font-family:Arial,Helvetica,sans-serif;font-size:18px;font-weight:700;color:#ffffff;letter-spacing:-0.02em;">
                      ${escapeHtml(clinicBrand.name)}
                    </div>
                    <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:rgba(224,242,254,0.92);margin-top:2px;">
                      ${escapeHtml(clinicBrand.tagline)}
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 28px 8px;">
              ${
                eyebrow
                  ? `<div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:${accent};margin-bottom:8px;">${escapeHtml(eyebrow)}</div>`
                  : ""
              }
              <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:26px;line-height:1.25;color:${c.navy};font-weight:700;">
                ${escapeHtml(title)}
              </h1>
              <div style="margin:14px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#334155;">
                ${introHtml}
              </div>
            </td>
          </tr>
          ${
            highlightHtml
              ? `<tr><td style="padding:8px 28px 0;">${highlightHtml}</td></tr>`
              : ""
          }
          <tr>
            <td style="padding:18px 28px 8px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${c.lightBlue};border:1px solid #dbeafe;border-radius:14px;">
                <tr>
                  <td style="padding:16px 18px;">
                    <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:${c.muted};margin-bottom:6px;">
                      Appointment details
                    </div>
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      ${rowsHtml}
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 28px 28px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                ${ctaBlock}
                ${
                  footerNote
                    ? `<tr><td style="padding-top:18px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.55;color:${c.muted};">${footerNote}</td></tr>`
                    : ""
                }
              </table>
            </td>
          </tr>
          <tr>
            <td style="background:#f8fafc;border-top:1px solid ${c.border};padding:18px 28px;">
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:${c.muted};line-height:1.55;">
                <strong style="color:${c.navy};">${escapeHtml(clinicBrand.name)}</strong><br />
                ${escapeHtml(clinicBrand.address)}<br />
                ${escapeHtml(clinicBrand.hours)}<br />
                ${escapeHtml(clinicBrand.phone)} ·
                <a href="mailto:${escapeAttr(clinicBrand.email)}" style="color:${c.primary};text-decoration:none;">${escapeHtml(clinicBrand.email)}</a>
              </div>
            </td>
          </tr>
        </table>
        <div style="max-width:600px;margin:14px auto 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#94a3b8;text-align:center;line-height:1.5;">
          This message was sent because an appointment was booked or updated at ${escapeHtml(clinicBrand.name)}.
        </div>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function escapeAttr(value) {
  return escapeHtml(value).replace(/'/g, "&#39;");
}

export function detailRowsFromContext(ctx) {
  return [
    { label: "Reference", value: ctx.referenceId },
    { label: "Patient", value: ctx.patientName },
    { label: "Email", value: ctx.patientEmail },
    { label: "Phone", value: ctx.patientPhone },
    { label: "Date", value: ctx.appointmentDateLabel },
    { label: "Time", value: ctx.timeRangeLabel },
    { label: "Treatment", value: ctx.treatmentName },
    { label: "Doctor", value: ctx.doctorName },
  ];
}
