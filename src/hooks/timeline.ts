import { EVENTS, REGIONS, SUBJECTS, TIMELINE_ERAS } from "../data/timeline";
import { useWikiSummary } from "../services/queries";
import { useExplorerStore } from "../store/useExplorerStore";
import { titleToSlug, truncate } from "../utils/text";
import { formatYear } from "../utils/year";

// Era tabs state & click handler
export function useTimelineEraTabs() {
  const { timelineEra, set } = useExplorerStore();

  function selectEra(id: string, from: number, to: number) {
    set({ timelineEra: id, timelineRange: [from, to] });
  }

  return { eras: TIMELINE_ERAS, activeEra: timelineEra, selectEra };
}

// Region & Subject filter state
export function useTimelineFilters() {
  const { timelineRegion, timelineSubject, set } = useExplorerStore();

  function setRegion(value: string) {
    set({ timelineRegion: timelineRegion === value ? "" : value });
  }

  function setSubject(value: string) {
    set({ timelineSubject: timelineSubject === value ? "" : value });
  }

  return {
    rows: [
      { label: "Regions", items: REGIONS, value: timelineRegion, onChange: setRegion },
      { label: "Subject", items: SUBJECTS, value: timelineSubject, onChange: setSubject },
    ],
  };
}

// Selected event details + Wikipedia summary
export function useTimelineDetail() {
  const { timelineSelectedId } = useExplorerStore();
  const ev = EVENTS.find((e) => e.id === timelineSelectedId);
  const { data, isLoading, error } = useWikiSummary(ev?.wiki ?? "");

  if (!ev) return null;

  return {
    title: ev.title,
    subject: ev.subject,
    region: ev.region,
    approx: ev.approx,
    yearText: `${ev.approx ? "c. " : ""}${formatYear(ev.year)}`,
    imageUrl: data?.thumbnail?.source ?? data?.originalimage?.source,
    summary: truncate(data?.extract, 520),
    wikiPageUrl: data?.content_urls.desktop.page,
    articlePath: `/timeline/article/${titleToSlug(ev.wiki)}`,
    discoverPath: `/discover?q=${encodeURIComponent(ev.wiki)}`,
    isLoading,
    error,
  };
}
