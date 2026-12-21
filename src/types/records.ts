import type { HistoricalItem } from "./index";
import type { WikiSummary } from "../services/api/wikipedia";

export interface ArtifactRowProps {
  keys: string;
  values?: string;
}

export interface ArticleContextValue {
  summary: WikiSummary;
  item: HistoricalItem;
  hero?: string;
  body: string[];
  isExtractLoading: boolean;
  related: HistoricalItem[];
  isRelatedLoading: boolean;
}

export interface ArtifactContextValue {
  item: HistoricalItem;
  typeLabel: string;
  rows: ArtifactRowProps[];
}
