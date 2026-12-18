import type { UseQueryResult } from "@tanstack/react-query";
import type { SourceResult } from "./index";

export type DiscoverTab = "all" | "articles" | "photos" | "art" | "europe";

export interface DiscoverButtonProps {
  tab: DiscoverTab;
  onSelect: (tab: DiscoverTab) => void;
}

export interface DiscoverySectionProps {
  title: string;
  subtitle: string;
  q: UseQueryResult<SourceResult>;
  limit?: number;
}
