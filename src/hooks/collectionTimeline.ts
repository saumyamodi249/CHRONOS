import { UNDATED_BUCKET, formatBucketLabel } from "../utils/collectionsTimeline";
import { useCollections } from "./collections";
import type { CenturyBucket, TimelineEntry, TimelineViewId } from "../types/collectionsTimeline";

export const TIMELINE_VIEWS: {
  id: TimelineViewId;
  label: string;
}[] = [
  { id: "EventCards", label: "Event Cards" },
  { id: "CenturyView", label: "Century View" },
  { id: "TimelineView", label: "Timeline Wheel" },
];

/** Manages all Personal Timeline views and century filtering. */
export function usePersonalTimeline() {
  const c = useCollections();
  const entries = c.timelineEntries;

  const activeIdxRaw = c.selectedTimelineKey
    ? entries.findIndex((e) => e.key === c.selectedTimelineKey)
    : 0;
  const selectedIndex = activeIdxRaw >= 0 ? activeIdxRaw : 0;
  const selectedEntry = entries[selectedIndex];

  const stepDeck = (delta: number) => {
    if (entries.length === 0) return;
    const nextIdx = (selectedIndex + delta + entries.length) % entries.length;
    c.setSelectedTimelineKey(entries[nextIdx].key);
  };

  const bucketMap = new Map<number, TimelineEntry[]>();
  for (const entry of entries) {
    const bucket = entry.year === null ? UNDATED_BUCKET : Math.floor(entry.year / 200) * 200;
    const arr = bucketMap.get(bucket);
    if (arr) arr.push(entry);
    else bucketMap.set(bucket, [entry]);
  }
  const buckets: CenturyBucket[] = [...bucketMap.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([bucket, items]) => ({
      bucket,
      label: formatBucketLabel(bucket),
      items,
    }));

  const maxBucketCount = buckets.reduce((m, b) => Math.max(m, b.items.length), 1);

  const filteredEntries =
    c.selectedCentury === null
      ? entries
      : entries.filter((e) => (e.year === null ? UNDATED_BUCKET : Math.floor(e.year / 200) * 200) === c.selectedCentury);

  const toggleCentury = (bucket: number) => {
    c.setSelectedCentury((cur) => (cur === bucket ? null : bucket));
  };

  return {
    entries,
    filteredEntries,
    buckets,
    maxBucketCount,
    selectedIndex,
    selectedEntry,
    selectEntry: (key: string) => c.setSelectedTimelineKey(key),
    stepDeck,
    activeView: c.timelineView,
    setActiveView: c.setTimelineView,
    selectedCentury: c.selectedCentury,
    toggleCentury,
    clearCenturyFilter: () => c.setSelectedCentury(null),
  };
}
