import { createContext, createElement, useCallback, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useLiveQuery } from "dexie-react-hooks";
import { db, toggleSaved } from "../lib/db";
import { linkFor } from "../components/cards/ItemCard";
import { parseYear } from "../utils/year";
import { normalizeName } from "../utils/collectionsSaved";
import { useExplorerStore } from "../store/useExplorerStore";
import type { HistoricalItem } from "../types";
import type { CollectionsTab } from "../types/collections";
import type { CollectionsFilter, CollectionsSort } from "../types/collectionsSaved";
import type { TimelineEntry, TimelineViewId } from "../types/collectionsTimeline";

function useCollectionsState() {
  const saved = useLiveQuery(() => db.saved.orderBy("savedAt").reverse().toArray(), [], []);
  const collections = useLiveQuery(() => db.collections.orderBy("createdAt").toArray(), [], []);
  const { collectionsTab: tab, collectionsFilter: filter, collectionsSort: sortBy, set } = useExplorerStore();

  const [name, setName] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [collectionSearch, setCollectionSearch] = useState("");
  const [manageOpen, setManageOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerSelected, setPickerSelected] = useState<string[]>([]);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [quickName, setQuickName] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  // Personal timeline state
  const [timelineView, setTimelineView] = useState<TimelineViewId>("EventCards");
  const [selectedTimelineKey, setSelectedTimelineKey] = useState<string | null>(null);
  const [selectedCentury, setSelectedCentury] = useState<number | null>(null);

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

  const cq = collectionSearch.trim().toLowerCase();
  const filteredCollections = cq ? collections.filter((c) => c.name.toLowerCase().includes(cq)) : collections;
  const visibleCollections = [...filteredCollections].sort((a, b) => {
    if (sortBy === "title") return a.name.localeCompare(b.name);
    if (sortBy === "title-desc") return b.name.localeCompare(a.name);
    if (sortBy === "oldest") return a.createdAt - b.createdAt;
    return b.createdAt - a.createdAt;
  });
  const showAllCard = !cq || "all saved".includes(cq);

  const setMembership = async (id: string, collectionId: number, on: boolean) => {
    await db.saved.where("id").equals(id).modify((r) => {
      const s = new Set(r.collectionIds);
      if (on) s.add(collectionId);
      else s.delete(collectionId);
      r.collectionIds = [...s];
    });
  };

  const setAllMemberships = async (id: string, collectionIds: number[]) => {
    await db.saved.where("id").equals(id).modify({ collectionIds });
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

  const handleQuickAssign = async (itemId: string, e: FormEvent) => {
    e.preventDefault();
    if (!quickName.trim()) return;
    const ok = await quickAddCollection(itemId, quickName);
    if (ok) setQuickName("");
  };

  const toggleBookmarkItem = async (item: HistoricalItem) => {
    const savedNow = await toggleSaved(item);
    showToast(savedNow ? `Saved "${item.title}"` : `Removed "${item.title}"`);
  };

  // Unified normalized timeline entries from all saved discoveries
  const timelineEntries: TimelineEntry[] = saved
    .map((r) => {
      const year =
        r.item.year ??
        parseYear(r.item.date) ??
        parseYear(r.item.description) ??
        parseYear(r.item.title) ??
        null;
      return {
        key: r.id,
        year,
        title: r.item.title,
        note: r.item.description || `${r.item.source}${r.item.date ? ` · ${r.item.date}` : ""}`,
        badge: r.item.type.toUpperCase(),
        to: linkFor(r.item, "/collections"),
      };
    })
    .sort((a, b) => {
      if (a.year === null && b.year === null) return a.title.localeCompare(b.title);
      if (a.year === null) return 1;
      if (b.year === null) return -1;
      return a.year - b.year;
    });

  // Picker modal helpers
  const togglePickerItem = (id: string) => {
    setPickerSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const closePicker = useCallback(() => {
    setPickerSelected([]);
    setPickerOpen(false);
  }, []);

  const applyPickerItems = async (collectionId: number) => {
    if (pickerSelected.length > 0) {
      await addItemsToCollection(collectionId, pickerSelected);
    }
    closePicker();
  };

  // Escape-key handlers for modals
  useEffect(() => {
    if (!pickerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePicker();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [pickerOpen, closePicker]);

  useEffect(() => {
    if (activeCardId === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCardId(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeCardId]);

  useEffect(() => {
    if (tab !== "timeline") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (manageOpen || pickerOpen || activeCardId !== null) return;
      const el = document.activeElement;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT")) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const order: TimelineViewId[] = ["EventCards", "CenturyView", "TimelineView"];
      setTimelineView((cur) => {
        const idx = order.indexOf(cur);
        const delta = e.key === "ArrowRight" ? 1 : -1;
        return order[(idx + delta + order.length) % order.length];
      });
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [tab, manageOpen, pickerOpen, activeCardId]);

  return {
    saved,
    collections,
    emptyCollections,
    visibleCollections,
    showAllCard,
    shown,
    tab,
    filter,
    sortBy,
    setSortBy: (collectionsSort: CollectionsSort) => set({ collectionsSort }),
    collectionSearch,
    setCollectionSearch,
    setTab: (collectionsTab: CollectionsTab) => set({ collectionsTab }),
    setFilter: (collectionsFilter: CollectionsFilter) => set({ collectionsFilter }),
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
    pickerSelected,
    setPickerSelected,
    togglePickerItem,
    closePicker,
    applyPickerItems,
    activeCardId,
    openCardModal: (id: string) => {
      setQuickName("");
      setActiveCardId(id);
    },
    closeCardModal: () => setActiveCardId(null),
    quickName,
    setQuickName,
    handleQuickAssign,
    toast,
    showToast,
    setMembership,
    setAllMemberships,
    addItemsToCollection,
    createCollection,
    renameCollection,
    removeCollection,
    removeCollections,
    clearEmptyCollections,
    addCollection,
    quickAddCollection,
    toggleBookmarkItem,
    timelineEntries,
    timelineView,
    setTimelineView,
    selectedTimelineKey,
    setSelectedTimelineKey,
    selectedCentury,
    setSelectedCentury,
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

/** Syncs the active collections tab with `/collections` and `/collections/personal-timeline`. */
export function useCollectionsFilterRoute() {
  const { saved, tab, setTab, collectionSearch, setCollectionSearch } = useCollections();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname === "/collections/personal-timeline") {
      if (tab !== "timeline") setTab("timeline");
    } else if (location.pathname === "/collections") {
      if (tab !== "saved") setTab("saved");
    }
  }, [location.pathname, tab, setTab]);

  const selectTab = (id: CollectionsTab) => {
    setTab(id);
    navigate(id === "timeline" ? "/collections/personal-timeline" : "/collections");
  };

  return { savedCount: saved.length, tab, selectTab, collectionSearch, setCollectionSearch };
}
