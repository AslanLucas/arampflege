// Dates and file sizes in the visitor's language, e.g. "01.10.2026" and "1,2 MB" in German.

/** Formats an ISO date ("2026-10-01") as "01.10.2026" in German. */
export function formatDate(isoDate: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(isoDate));
}

/** Formats a byte count as "350 KB" or "1,2 MB" in German. */
export function formatFileSize(bytes: number, locale: string): string {
  const format = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
  return bytes < 1024 * 1024
    ? `${format.format(Math.max(1, Math.round(bytes / 1024)))}\u00a0KB`
    : `${format.format(bytes / (1024 * 1024))}\u00a0MB`;
}
