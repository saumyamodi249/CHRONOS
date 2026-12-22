export const UNDATED_BUCKET = Number.MAX_SAFE_INTEGER;

export function formatTimelineYear(y: number | null): string {
  if (y === null) return "Undated";
  if (y < 0) return `${Math.abs(y)} BCE`;
  if (y < 1000) return `${y} CE`;
  return String(y);
}

export function formatAbbrevYear(y: number | null): string {
  if (y === null) return "—";
  return formatTimelineYear(y);
}

export function getEraShort(y: number | null): string {
  if (y === null) return "Undated";
  if (y < 500) return "Antiquity";
  if (y < 1500) return "Medieval";
  if (y < 1900) return "Early Modern";
  return "Contemporary";
}

export function formatBucketLabel(b: number): string {
  if (b === UNDATED_BUCKET) return "Undated";
  const end = b + 199;
  if (b < 0 && end < 0) return `${Math.abs(b)}–${Math.abs(end)} BCE`;
  if (b < 0 && end >= 0) return `${Math.abs(b)} BCE–${end} CE`;
  return `${b}–${end} CE`;
}
