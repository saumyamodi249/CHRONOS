import type { ArchiveSource } from "../types/archive";

export const ARCHIVE_SOURCES: { id: ArchiveSource; label: string }[] = [
  { id: "all", label: "All" },
  { id: "met", label: "The Met" },
  { id: "europeana", label: "Europeana" },
  { id: "commons", label: "Wikimedia Commons" },
];
