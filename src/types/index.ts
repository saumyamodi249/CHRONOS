export type ItemType = "article" | "artifact" | "photograph";
export type SourceId = "wikipedia" | "loc" | "met" | "europeana" | "commons";

/**
 * How reliable the date on an item is.
 *  - event:   a dated historical event (e.g. Wikipedia "On this day")
 *  - created: the date an object / photo / document was made
 *  - topic:   an article about a subject, it has no single date
 */
export type DateKind = "event" | "created" | "topic";

export interface HistoricalItem {
  id: string;
  title: string;
  description?: string;
  type: ItemType;
  imageUrl?: string;
  fullImageUrl?: string;
  source: string;
  sourceId: SourceId;
  sourceUrl: string;
  date?: string;
  year?: number;
  dateKind?: DateKind;
  location?: string;
  creator?: string;
  license?: string;
  credit?: string;
  coords?: { lat: number; lon: number };
}

export interface Period {
  id: string;
  label: string;
  from: number;
  to: number;
}

export interface SourceResult {
  items: HistoricalItem[];
  total?: number;
  hasMore?: boolean;
}
