import type { ConsolePatient } from "@/types/console-patient";

function phoneDisplay(row: ConsolePatient) {
  return `${row.phoneCountryCode} ${row.phone}`.trim();
}

export const PATIENT_EXPORT_FORMATS = [
  { value: "csv", label: "CSV", extension: "csv" },
  { value: "excel", label: "Excel", extension: "xls" },
  { value: "json", label: "JSON", extension: "json" },
] as const;

export type PatientExportFormat = (typeof PATIENT_EXPORT_FORMATS)[number]["value"];

export type PatientExportRow = Record<string, string | number | boolean>;

const EXPORT_COLUMNS: { key: keyof PatientExportRow; header: string }[] = [
  { key: "patientId", header: "Patient ID" },
  { key: "fullName", header: "Full name" },
  { key: "phoneCountryCode", header: "Phone country code" },
  { key: "phone", header: "Phone" },
  { key: "phoneDisplay", header: "Phone (display)" },
  { key: "email", header: "Email" },
  { key: "patientType", header: "Patient type" },
  { key: "source", header: "Source" },
  { key: "archived", header: "Archived" },
  { key: "totalAppointments", header: "Total appointments" },
  { key: "completedAppointments", header: "Completed appointments" },
  { key: "upcomingAppointments", header: "Upcoming appointments" },
  { key: "cancelledAppointments", header: "Cancelled appointments" },
  { key: "lastVisitDate", header: "Last visit date" },
  { key: "nextAppointmentDate", header: "Next appointment date" },
  { key: "lastDoctor", header: "Last doctor" },
  { key: "registeredDate", header: "Registered date" },
  { key: "updatedDate", header: "Last updated" },
  { key: "administrativeNotes", header: "Administrative notes" },
];

export function patientsToExportRows(rows: ConsolePatient[]): PatientExportRow[] {
  return rows.map((row) => ({
    patientId: row.patientId,
    fullName: row.fullName,
    phoneCountryCode: row.phoneCountryCode,
    phone: row.phone,
    phoneDisplay: phoneDisplay(row),
    email: row.email,
    patientType: row.patientType,
    source: row.source ?? "admin",
    archived: row.archived,
    totalAppointments: row.stats.total,
    completedAppointments: row.stats.completed,
    upcomingAppointments: row.stats.upcoming,
    cancelledAppointments: row.stats.cancelled,
    lastVisitDate: row.lastAppointmentDate ?? "",
    nextAppointmentDate: row.nextAppointmentDate ?? "",
    lastDoctor: row.lastVisitedDoctorName ?? "",
    registeredDate: row.registeredAt.slice(0, 10),
    updatedDate: row.updatedAt.slice(0, 10),
    administrativeNotes: row.administrativeNotes,
  }));
}

function csvCell(value: string | number | boolean) {
  const text =
    typeof value === "boolean"
      ? value
        ? "yes"
        : "no"
      : String(value);
  return `"${text.replaceAll('"', '""')}"`;
}

export function encodePatientExportCsv(rows: ConsolePatient[]) {
  const data = patientsToExportRows(rows);
  const headerLine = EXPORT_COLUMNS.map((c) => csvCell(c.header)).join(",");
  const body = data.map((row) =>
    EXPORT_COLUMNS.map((c) => csvCell(row[c.key] ?? "")).join(","),
  );
  return {
    content: [headerLine, ...body].join("\r\n"),
    mimeType: "text/csv",
    extension: "csv" as const,
    useBom: true,
  };
}

export function encodePatientExportJson(rows: ConsolePatient[]) {
  const data = patientsToExportRows(rows);
  return {
    content: JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        count: data.length,
        patients: data,
      },
      null,
      2,
    ),
    mimeType: "application/json",
    extension: "json" as const,
    useBom: false,
  };
}

function xmlEscape(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function excelCell(value: string | number | boolean) {
  if (typeof value === "number") {
    return `<Cell><Data ss:Type="Number">${value}</Data></Cell>`;
  }
  const text =
    typeof value === "boolean" ? (value ? "yes" : "no") : String(value);
  return `<Cell><Data ss:Type="String">${xmlEscape(text)}</Data></Cell>`;
}

/** SpreadsheetML — opens in Excel without extra npm packages. */
export function encodePatientExportExcel(rows: ConsolePatient[]) {
  const data = patientsToExportRows(rows);
  const headerRow = `<Row>${EXPORT_COLUMNS.map((c) => excelCell(c.header)).join("")}</Row>`;
  const dataRows = data
    .map(
      (row) =>
        `<Row>${EXPORT_COLUMNS.map((c) => excelCell(row[c.key] ?? "")).join("")}</Row>`,
    )
    .join("");

  const content = `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:html="http://www.w3.org/TR/REC-html40">
 <Worksheet ss:Name="Patients">
  <Table>
   ${headerRow}
   ${dataRows}
  </Table>
 </Worksheet>
</Workbook>`;

  return {
    content,
    mimeType: "application/vnd.ms-excel",
    extension: "xls" as const,
    useBom: false,
  };
}

export function encodePatientExport(
  rows: ConsolePatient[],
  format: PatientExportFormat,
) {
  switch (format) {
    case "json":
      return encodePatientExportJson(rows);
    case "excel":
      return encodePatientExportExcel(rows);
    case "csv":
    default:
      return encodePatientExportCsv(rows);
  }
}