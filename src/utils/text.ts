export function stripHtml(html?: string): string {
  if (!html) return "";
  const el = document.createElement("div");
  el.innerHTML = html;
  return (el.textContent ?? "").replace(/\s+/g, " ").trim();
}

export function truncate(text: string | undefined, max = 180): string {
  if (!text) return "";
  return text.length > max ? text.slice(0, max).replace(/\s+\S*$/, "") + "…" : text;
}

export function https(url?: string): string | undefined {
  if (!url) return undefined;
  if (url.startsWith("//")) return "https:" + url;
  return url.replace(/^http:\/\//, "https://");
}

/** Item ids contain ":" and "/", so make them safe for a single URL segment. */
export const idToParam = (id: string) => encodeURIComponent(id.replace(/\//g, "~"));
export const paramToId = (param: string) => param.replace(/~/g, "/");
