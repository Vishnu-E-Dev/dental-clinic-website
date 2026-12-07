export function downloadTextFile(
  content: string,
  filename: string,
  mimeType: string,
  { bom = false }: { bom?: boolean } = {},
) {
  const body = bom ? `\uFEFF${content}` : content;
  const blob = new Blob([body], { type: `${mimeType};charset=utf-8` });
  triggerDownload(blob, filename);
}

export function downloadBinaryFile(
  bytes: Uint8Array,
  filename: string,
  mimeType: string,
) {
  const blob = new Blob([bytes as BlobPart], { type: mimeType });
  triggerDownload(blob, filename);
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function exportFilename(baseName: string, extension: string) {
  const stamp = new Date().toISOString().slice(0, 10);
  const safe = baseName.replace(/[^\w.-]+/g, "-").replace(/-+/g, "-");
  const ext = extension.replace(/^\./, "");
  return `${safe}-${stamp}.${ext}`;
}

/** @deprecated Use downloadTextFile + exportFilename */
export function downloadCsv(content: string, filename: string) {
  downloadTextFile(content, filename, "text/csv", { bom: true });
}

export const csvExportFilename = exportFilename;