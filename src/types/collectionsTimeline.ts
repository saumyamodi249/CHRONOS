export type TimelineViewId = "EventCards" | "CenturyView" | "TimelineView";

export interface TimelineEntry {
  key: string;
  year: number | null;
  title: string;
  note?: string;
  badge: string;
  to?: string;
}

export interface CenturyBucket {
  bucket: number;
  label: string;
  items: TimelineEntry[];
}
