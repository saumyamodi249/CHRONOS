const ORDINAL_CENTURY = /(\d{1,2})(?:st|nd|rd|th)[\s-]+century(?:\s*(BCE|BC|B\.C\.|CE|AD|A\.D\.))?/i;

/** Best-effort year extraction from free-text dates. Returns undefined if nothing reliable is found. */
export function parseYear(input?: string | number | null): number | undefined {
  if (input === null || input === undefined) return undefined;
  if (typeof input === "number") return Number.isFinite(input) ? input : undefined;
  const s = input.trim();
  if (!s) return undefined;
  const bce = /\b(BCE|BC|B\.C\.)\b/i.test(s);
  const c = s.match(ORDINAL_CENTURY);
  if (c) {
    const mid = (Number(c[1]) - 1) * 100 + 50;
    return bce ? -mid : mid;
  }
  const m = s.match(/\b(\d{3,4})\b/);
  if (m) {
    const y = Number(m[1]);
    return bce ? -y : y;
  }
  return undefined;
}

export function formatYear(y: number): string {
  if (y < 0) return `${-y} BCE`;
  if (y < 1000) return `${y} CE`;
  return String(y);
}

export function ordinal(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}
