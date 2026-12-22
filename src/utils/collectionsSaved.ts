export function toFolderSlug(name: string) {
  return encodeURIComponent(name.trim().toLowerCase().replace(/\s+/g, "-"));
}

export const normalizeName = (s: string) => s.trim().replace(/\s+/g, " ");
