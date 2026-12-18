import type { ArchiveSource } from "../types/archive";

export const ARCHIVE_SOURCES: { id: ArchiveSource; label: string }[] = [
  { id: "loc", label: "All Library of Congress" },
  { id: "met", label: "The Met" },
  { id: "europeana", label: "Europeana" },
  { id: "commons", label: "Wikimedia Commons" },
];
