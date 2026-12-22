import Dexie, { type EntityTable } from "dexie";
import type { HistoricalItem } from "../types";

export interface SavedRecord {
  id: string;
  item: HistoricalItem;
  savedAt: number;
  collectionIds: number[];
  savedFrom?: string;
}
export interface CollectionRecord {
  id?: number;
  name: string;
  description?: string;
  createdAt: number;
}
export interface PersonalEvent {
  id?: number;
  title: string;
  year: number;
  note?: string;
  createdAt: number;
}

class ChronosDB extends Dexie {
  saved!: EntityTable<SavedRecord, "id">;
  collections!: EntityTable<CollectionRecord, "id">;
  events!: EntityTable<PersonalEvent, "id">;

  constructor() {
    super("chronos");
    this.version(1).stores({
      saved: "id, savedAt, *collectionIds",
      collections: "++id, createdAt",
      events: "++id, year, createdAt",
    });
  }
}

export const db = new ChronosDB();

export async function toggleSaved(item: HistoricalItem, savedFrom?: string): Promise<boolean> {
  const existing = await db.saved.get(item.id);
  if (existing) {
    await db.saved.delete(item.id);
    return false;
  }
  await db.saved.put({ id: item.id, item, savedAt: Date.now(), collectionIds: [], savedFrom });
  return true;
}
