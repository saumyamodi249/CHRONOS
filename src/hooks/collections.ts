import { createContext, createElement, useCallback, useContext, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db, toggleSaved } from "../lib/db";
import { linkFor } from "../components/cards/ItemCard";
import { parseYear } from "../utils/year";
import { useExplorerStore } from "../store/useExplorerStore";
import type { HistoricalItem } from "../types";
import type { CollectionsSort, PersonalTimelineEntry } from "../types/collections";

function useCollectionsState() {
  const saved = useLiveQuery(() => db.saved.orderBy("savedAt").reverse().toArray(), [], []);
  const collections = useLiveQuery(() => db.collections.orderBy("createdAt").toArray(), [], []);
  const events = useLiveQuery(() => db.events.orderBy("year").toArray(), [], []);
  const { collectionsTab: tab, collectionsFilter: filter, collectionsSort: sortBy, set } = useExplorerStore();

  const [name, setName] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [collectionSearch, setCollectionSearch] = useState("");
  const [manageOpen, setManageOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const [evTitle, setEvTitle] = useState("");
  const [evYear, setEvYear] = useState("");
  const [evNote, setEvNote] = useState("");
  const [evError, setEvError] = useState<string | null>(null);
  const [highlightedEventId, setHighlightedEventId] = useState<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2800);
  }, []);

  const filtered = filter === "all" ? saved : saved.filter((r) => r.collectionIds.includes(filter));

  const shown = [...filtered].sort((a, b) => {
    if (sortBy === "recent") return b.savedAt - a.savedAt;
    if (sortBy === "oldest") {
      const ay = a.item.year ?? parseYear(a.item.description) ?? Number.POSITIVE_INFINITY;
      const by = b.item.year ?? parseYear(b.item.description) ?? Number.POSITIVE_INFINITY;
      return ay - by;
    }
    if (sortBy === "newest") {
      const ay = a.item.year ?? parseYear(a.item.description) ?? Number.NEGATIVE_INFINITY;
      const by = b.item.year ?? parseYear(b.item.description) ?? Number.NEGATIVE_INFINITY;
      return by - ay;
    }
    if (sortBy === "title-desc") return b.item.title.localeCompare(a.item.title);
    return a.item.title.localeCompare(b.item.title);
  });

  const emptyCollections = collections.filter(
    (c) => !saved.some((r) => r.collectionIds.includes(c.id!))
  );

  const setMembership = async (id: string, collectionId: number, on: boolean) => {
    await db.saved.where("id").equals(id).modify((r) => {
      const s = new Set(r.collectionIds);
      if (on) s.add(collectionId);
      else s.delete(collectionId);
      r.collectionIds = [...s];
    });
  };

  const addItemsToCollection = async (collectionId: number, itemIds: string[]) => {
    await db.transaction("rw", db.saved, async () => {
      for (const id of itemIds) {
        await db.saved.where("id").equals(id).modify((r) => {
          if (!r.collectionIds.includes(collectionId)) {
            r.collectionIds = [...r.collectionIds, collectionId];
          }
        });
      }
    });
    showToast(`Added ${itemIds.length} ${itemIds.length === 1 ? "item" : "items"} to collection`);
  };

  const normalizeName = (s: string) => s.trim().replace(/\s+/g, " ");

  const createCollection = async (rawName: string): Promise<{ ok: boolean; id?: number; error?: string }> => {
    const trimmed = normalizeName(rawName);
    if (!trimmed) return { ok: false, error: "Enter a collection name." };
    const existing = await db.collections.toArray();
    const duplicate = existing.some((c) => normalizeName(c.name).toLowerCase() === trimmed.toLowerCase());
    if (duplicate) return { ok: false, error: `"${trimmed}" already exists.` };
    const id = await db.collections.add({ name: trimmed, createdAt: Date.now() });
    showToast(`Created "${trimmed}"`);
    return { ok: true, id };
  };

  const renameCollection = async (id: number, newName: string) => {
    const trimmed = normalizeName(newName);
    if (!trimmed) return false;
    const existing = await db.collections.toArray();
    const duplicate = existing.some((c) => c.id !== id && normalizeName(c.name).toLowerCase() === trimmed.toLowerCase());
    if (duplicate) {
      showToast(`"${trimmed}" already exists`);
      return false;
    }
    await db.collections.update(id, { name: trimmed });
    showToast(`Renamed to "${trimmed}"`);
    return true;
  };

  const removeCollection = async (id: number) => {
    const target = collections.find((c) => c.id === id);
    if (filter === id) set({ collectionsFilter: "all" });
    await db.transaction("rw", db.collections, db.saved, async () => {
      await db.collections.delete(id);
      await db.saved.toCollection().modify((r) => {
        r.collectionIds = r.collectionIds.filter((c) => c !== id);
      });
    });
    if (target) showToast(`Deleted "${target.name}"`);
  };

  const removeCollections = async (ids: number[]) => {
    if (ids.length === 0) return;
    const idSet = new Set(ids);
    if (typeof filter === "number" && idSet.has(filter)) set({ collectionsFilter: "all" });
    await db.transaction("rw", db.collections, db.saved, async () => {
      await db.collections.bulkDelete(ids);
      await db.saved.toCollection().modify((r) => {
        r.collectionIds = r.collectionIds.filter((c) => !idSet.has(c));
      });
    });
    showToast(`Deleted ${ids.length} ${ids.length === 1 ? "collection" : "collections"}`);
  };

  const clearEmptyCollections = async () => {
    const ids = emptyCollections.map((c) => c.id!).filter(Boolean);
    if (ids.length === 0) return;
    if (typeof filter === "number" && ids.includes(filter)) {
      set({ collectionsFilter: "all" });
    }
    await db.collections.bulkDelete(ids);
    showToast(`Cleared ${ids.length} empty ${ids.length === 1 ? "collection" : "collections"}`);
  };

  const addCollection = async (e: FormEvent) => {
    e.preventDefault();
    const res = await createCollection(name);
    if (!res.ok) {
      const msg = res.error ?? "Invalid collection name";
      setNameError(msg);
      showToast(msg);
      return;
    }
    setNameError(null);
    setName("");
  };

  const quickAddCollection = async (itemId: string, collectionName: string): Promise<boolean> => {
    const res = await createCollection(collectionName);
    if (!res.ok || res.id === undefined) {
      if (res.error) showToast(res.error);
      return false;
    }
    await setMembership(itemId, res.id, true);
    return true;
  };

  const toggleBookmarkItem = async (item: HistoricalItem) => {
    const savedNow = await toggleSaved(item);
    showToast(savedNow ? `Saved "${item.title}"` : `Removed "${item.title}"`);
  };

  const addEvent = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedTitle = evTitle.trim();
    const trimmedYear = evYear.trim();
    const y = Number(trimmedYear);
    if (!trimmedTitle) {
      setEvError("Please enter what happened.");
      return;
    }
    if (!trimmedYear || !Number.isInteger(y)) {
      setEvError("Please enter a valid whole year (use negative numbers for BCE, e.g. -44).");
      return;
    }
    setEvError(null);
    const id = await db.events.add({
      title: trimmedTitle,
      year: y,
      note: evNote.trim() || undefined,
      createdAt: Date.now(),
    });
    setEvTitle("");
    setEvYear("");
    setEvNote("");
    if (typeof id === "number") {
      setHighlightedEventId(id);
      window.setTimeout(() => setHighlightedEventId((cur) => (cur === id ? null : cur)), 2500);
    }
    showToast(`Added "${trimmedTitle}" to timeline`);
  };

  const removeEvent = async (id: number) => {
    await db.events.delete(id);
    showToast("Removed event from timeline");
  };

  // Personal timeline: saved items with a real year (not undated topics) plus user-added events.
  const timeline: PersonalTimelineEntry[] = [
    ...saved
      .filter((r) => r.item.year !== undefined && r.item.dateKind !== "topic")
      .map((r) => ({
        key: r.id,
        year: r.item.year!,
        title: r.item.title,
        note: `${r.item.source}${r.item.date ? ` · ${r.item.date}` : ""}`,
        to: linkFor(r.item, "/collections"),
        mine: false,
      })),
    ...events.map((e) => ({
      key: `e${e.id}`,
      year: e.year,
      title: e.title,
      note: e.note,
      mine: true,
      id: e.id,
    })),
  ].sort((a, b) => a.year - b.year);

  return {
    saved,
    collections,
    emptyCollections,
    shown,
    timeline,
    tab,
    filter,
    sortBy,
    setSortBy: (collectionsSort: CollectionsSort) => set({ collectionsSort }),
    collectionSearch,
    setCollectionSearch,
    setTab: (collectionsTab: "saved" | "timeline") => set({ collectionsTab }),
    setFilter: (collectionsFilter: number | "all") => set({ collectionsFilter }),
    name,
    setName: (val: string) => {
      setName(val);
      if (nameError) setNameError(null);
    },
    nameError,
    manageOpen,
    setManageOpen,
    pickerOpen,
    setPickerOpen,
    toast,
    evTitle,
    setEvTitle: (val: string) => {
      setEvTitle(val);
      if (evError) setEvError(null);
    },
    evYear,
    setEvYear: (val: string) => {
      setEvYear(val);
      if (evError) setEvError(null);
    },
    evNote,
    setEvNote,
    evError,
    highlightedEventId,
    setMembership,
    addItemsToCollection,
    createCollection,
    renameCollection,
    removeCollection,
    removeCollections,
    clearEmptyCollections,
    addCollection,
    quickAddCollection,
    toggleBookmarkItem,
    addEvent,
    removeEvent,
  };
}

type CollectionsContextValue = ReturnType<typeof useCollectionsState>;
const CollectionsContext = createContext<CollectionsContextValue | null>(null);

export function CollectionsProvider({ children }: { children: ReactNode }) {
  const value = useCollectionsState();
  return createElement(CollectionsContext.Provider, { value }, children);
}

export function useCollections() {
  const ctx = useContext(CollectionsContext);
  if (!ctx) throw new Error("useCollections must be used inside CollectionsProvider");
  return ctx;
}
