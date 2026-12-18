export type ArchiveSource = "loc" | "met" | "europeana" | "commons";

export interface ArchivePagerProps {
  page: number;
  onPage: (p: number) => void;
  hasMore?: boolean;
  total?: number;
}
