export type ArchiveSource = "all" | "commons" | "met" | "europeana";

export interface ArchivePagerProps {
  page: number;
  onPage: (page: number) => void;
  hasMore?: boolean;
  total?: number;
  totalPages?: number;
  pageSize?: number;
}
