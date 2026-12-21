import { createContext, createElement, useCallback, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useLiveQuery } from "dexie-react-hooks";
import { db, toggleSaved } from "../lib/db";
import { formatYear, parseYear } from "../utils/year";
import { useExplorerStore } from "../store/useExplorerStore";
import type { HistoricalItem } from "../types";
import type { CollectionsFilter, CollectionsSort, CollectionsSortOption, CollectionsTab } from "../types/collections";

export const COLLECTION_SORT_OPTIONS: CollectionsSortOption[] = [
  { value: "recent", label: "Recently Saved" },
  { value: "oldest", label: "Oldest First" },
  { value: "newest", label: "Newest First" },
  { value: "title", label: "Title A–Z" },
  { value: "title-desc", label: "Title Z–A" },
];

export function toFolderSlug(name: string) {
  return encodeURIComponent(name.trim().toLowerCase().replace(/\s+/g, "-"));
}

const normalizeName = (s: string) => s.trim().replace(/\s+/g, " ");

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

/** Resolves the active folder route (`/collections/:folder`) and its items. */
export function useCollectionFolder() {
  const { folder } = useParams<{ folder: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { saved, shown, collections, toast, setPickerOpen } = useCollections();
  const fromCollections = Boolean((location.state as { fromCollections?: boolean } | null)?.fromCollections);

  const isAll = folder === "all-saved";
  const decoded = folder ? decodeURIComponent(folder).toLowerCase() : "";
  const activeCollection = isAll
    ? undefined
    : collections.find(
        (c) =>
          c.name.trim().toLowerCase().replace(/\s+/g, "-") === decoded ||
          c.name.trim().toLowerCase() === decoded
      );

  const folderItems = isAll
    ? shown
    : activeCollection
      ? shown.filter((r) => r.collectionIds.includes(activeCollection.id!))
      : [];

  const title = isAll ? "All Saved" : activeCollection?.name ?? "Collection";

  const handleBack = (e: React.MouseEvent) => {
    if (fromCollections) {
      e.preventDefault();
      navigate(-1);
    }
  };

  return { isAll, activeCollection, folderItems, title, savedCount: saved.length, toast, setPickerOpen, handleBack };
}

/** Manages state and bulk/row actions for ManageCollectionsModal. */
export function useManageCollectionsModal() {
  const {
    manageOpen,
    setManageOpen,
    collections,
    emptyCollections,
    saved,
    createCollection,
    renameCollection,
    removeCollection,
    removeCollections,
    clearEmptyCollections,
  } = useCollections();

  const [newName, setNewName] = useState("");
  const [newError, setNewError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draft, setDraft] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const toggleSelectId = (id: number) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const allSelected = collections.length > 0 && selectedIds.length === collections.length;
  const toggleSelectAll = () => {
    setSelectedIds(allSelected ? [] : collections.map((c) => c.id!));
  };

  const toggleSelectMode = () => {
    setEditingId(null);
    setConfirmDeleteId(null);
    setSelectMode((prev) => !prev);
    setSelectedIds([]);
  };

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    const res = await createCollection(newName);
    if (!res.ok) {
      setNewError(res.error ?? "Could not create collection");
      return;
    }
    setNewError(null);
    setNewName("");
  };

  const handleRowRename = async (e: FormEvent, id: number) => {
    e.preventDefault();
    if (draft.trim()) {
      await renameCollection(id, draft.trim());
    }
    setEditingId(null);
  };

  const handleSaveAndClose = async () => {
    if (editingId !== null && draft.trim()) {
      await renameCollection(editingId, draft.trim());
    }
    setEditingId(null);
    setConfirmDeleteId(null);
    setNewError(null);
    setSelectMode(false);
    setSelectedIds([]);
    setManageOpen(false);
  };

  const handleDiscard = useCallback(() => {
    setEditingId(null);
    setConfirmDeleteId(null);
    setNewError(null);
    setSelectMode(false);
    setSelectedIds([]);
    setManageOpen(false);
  }, [setManageOpen]);

  const deleteSelected = async () => {
    await removeCollections(selectedIds);
    setSelectedIds([]);
    setSelectMode(false);
  };

  useEffect(() => {
    if (!manageOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (editingId !== null) setEditingId(null);
        else if (confirmDeleteId !== null) setConfirmDeleteId(null);
        else if (selectMode) {
          setSelectMode(false);
          setSelectedIds([]);
        } else handleDiscard();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [manageOpen, editingId, confirmDeleteId, selectMode, handleDiscard]);

  return {
    manageOpen,
    collections,
    emptyCollections,
    saved,
    newName,
    setNewName: (val: string) => {
      setNewName(val);
      if (newError) setNewError(null);
    },
    newError,
    editingId,
    setEditingId,
    draft,
    setDraft,
    confirmDeleteId,
    setConfirmDeleteId,
    selectMode,
    selectedIds,
    allSelected,
    toggleSelectId,
    toggleSelectAll,
    toggleSelectMode,
    handleCreate,
    handleRowRename,
    handleSaveAndClose,
    handleDiscard,
    deleteSelected,
    removeCollection,
    clearEmptyCollections,
  };
}

/** Manages state and actions for AddSavedItemsModal. */
export function useAddSavedItemsModal(collectionId: number) {
  const { pickerOpen, saved, pickerSelected, setPickerSelected, togglePickerItem, closePicker, applyPickerItems } = useCollections();
  const available = saved.filter((r) => !r.collectionIds.includes(collectionId));

  return {
    pickerOpen,
    available,
    pickerSelected,
    togglePickerItem,
    selectAll: () => setPickerSelected(available.map((r) => r.id)),
    clearAll: () => setPickerSelected([]),
    closePicker,
    applyPickerItems: () => applyPickerItems(collectionId),
  };
}

/** Manages card-level state, modal assignment, and routing for CollectionsBentoCard. */
export function useCollectionsBentoCard(record: import("../lib/db").SavedRecord) {
  const { item } = record;
  const { folder } = useParams<{ folder?: string }>();
  const basePath = folder ? `/collections/${encodeURIComponent(folder)}` : "/collections";
  const {
    saved,
    collections,
    activeCardId,
    openCardModal,
    closeCardModal,
    quickName,
    setQuickName,
    handleQuickAssign,
    setMembership,
    setAllMemberships,
    toggleBookmarkItem,
  } = useCollections();

  const modalOpen = activeCardId === record.id;
  const assigned = collections.filter((c) => record.collectionIds.includes(c.id!));
  const resolvedYear = item.year ?? parseYear(item.description);
  const eraLabel = item.date ?? (resolvedYear !== undefined ? formatYear(resolvedYear) : undefined);

  return {
    item,
    basePath,
    saved,
    collections,
    modalOpen,
    assigned,
    eraLabel,
    openModal: () => openCardModal(record.id),
    closeModal: closeCardModal,
    quickName,
    setQuickName,
    handleQuickAssign: (e: FormEvent) => handleQuickAssign(record.id, e),
    setMembership: (collectionId: number, on: boolean) => setMembership(record.id, collectionId, on),
    selectAll: () => setAllMemberships(record.id, collections.map((c) => c.id!)),
    clearAll: () => setAllMemberships(record.id, []),
    toggleBookmarkItem,
  };
}

/** Manages folder grid, sorting, creation, and navigation for CollectionsSaved. */
export function useCollectionsSaved() {
  const navigate = useNavigate();
  const c = useCollections();

  return {
    saved: c.saved,
    collections: c.collections,
    visibleCollections: c.visibleCollections,
    showAllCard: c.showAllCard,
    shown: c.shown,
    sortBy: c.sortBy,
    setSortBy: c.setSortBy,
    name: c.name,
    setName: c.setName,
    nameError: c.nameError,
    addCollection: c.addCollection,
    openManage: () => c.setManageOpen(true),
    collectionSearch: c.collectionSearch,
    openAllSaved: () => navigate("/collections/all-saved", { state: { fromCollections: true } }),
    openCollection: (name: string) => navigate(`/collections/${toFolderSlug(name)}`, { state: { fromCollections: true } }),
  };
}
