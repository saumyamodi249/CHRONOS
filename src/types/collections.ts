import type { SavedRecord } from "../lib/db";

export type CollectionsTab = "saved" | "timeline";
export type CollectionsFilter = number | "all";
export type CollectionsSort = "recent" | "oldest" | "newest" | "title" | "title-desc";

export interface CollectionsSortOption {
  value: CollectionsSort;
  label: string;
}

export interface CollectionFolderCardProps {
  title: string;
  items: SavedRecord[];
  isAll?: boolean;
  onClick: () => void;
}

export interface CollectionsBentoCardProps {
  record: SavedRecord;
}

export interface AddSavedItemsModalProps {
  collectionId: number;
  collectionName: string;
}
