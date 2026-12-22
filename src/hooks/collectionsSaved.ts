import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import type { SavedRecord } from "../lib/db";
import { toFolderSlug } from "../utils/collectionsSaved";
import { formatYear, parseYear } from "../utils/year";
import { useCollections } from "./collections";
import type { CollectionsSortOption } from "../types/collectionsSaved";

export const COLLECTION_SORT_OPTIONS: CollectionsSortOption[] = [
  { value: "recent", label: "Recently Saved" },
  { value: "oldest", label: "Oldest First" },
  { value: "newest", label: "Newest First" },
  { value: "title", label: "Title A–Z" },
  { value: "title-desc", label: "Title Z–A" },
];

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

/** Manages state and bulk/row actions for ManageCollection. */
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

const DAY_MONTH_RE =
  /\b(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December)\b/i;
const MONTH_DAY_RE =
  /\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2})\b/i;

function extractDayMonth(text?: string): string | undefined {
  if (!text) return undefined;
  const dm = text.match(DAY_MONTH_RE);
  if (dm) return `${dm[1]} ${dm[2]}`;
  const md = text.match(MONTH_DAY_RE);
  if (md) return `${md[2]} ${md[1]}`;
  return undefined;
}

/** Manages card-level state, modal assignment, and routing for CardDetail. */
export function useCollectionsBentoCard(record: SavedRecord) {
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
    showToast,
  } = useCollections();

  const isAll = !folder || folder === "all-saved";
  const decoded = folder ? decodeURIComponent(folder).toLowerCase() : "";
  const activeCollection = isAll
    ? undefined
    : collections.find(
        (c) =>
          c.name.trim().toLowerCase().replace(/\s+/g, "-") === decoded ||
          c.name.trim().toLowerCase() === decoded
      );

  const modalOpen = activeCardId === record.id;
  const assigned = collections.filter((c) => record.collectionIds.includes(c.id!));
  const resolvedYear = item.year ?? parseYear(item.description);
  const isOnThisDay = item.source.includes("On this day") || record.savedFrom === "Today";
  const dayMonth = isOnThisDay
    ? (extractDayMonth(item.date) ??
      extractDayMonth(item.description) ??
      new Date(record.savedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long" }))
    : undefined;
  const eraLabel = isOnThisDay
    ? (resolvedYear !== undefined ? formatYear(resolvedYear) : item.date)
    : (item.date ?? (resolvedYear !== undefined ? formatYear(resolvedYear) : undefined));
  const originLabel = isOnThisDay
    ? (dayMonth ?? "Today")
    : (record.savedFrom || item.source);
  const badgeLabel = item.type;

  const removeCard = async () => {
    if (activeCollection?.id !== undefined) {
      await setMembership(record.id, activeCollection.id, false);
      showToast(`Removed "${item.title}" from "${activeCollection.name}"`);
      return;
    }
    await toggleBookmarkItem(item);
  };

  return {
    item,
    originLabel,
    badgeLabel,
    basePath,
    saved,
    collections,
    activeCollection,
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
    removeCard,
  };
}

/** Manages folder grid, sorting, creation, and navigation for CollectionsAll3. */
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
