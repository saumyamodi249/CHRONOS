import { useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { EVENTS, REGIONS, SUBJECTS, TIMELINE_ERAS } from "../data/timeline";
import { useWikiSummary } from "../services/queries";
import { useExplorerStore } from "../store/useExplorerStore";
import { titleToSlug, truncate } from "../utils/text";
import { formatYear } from "../utils/year";

const ERA_SLUG_BY_ID: Record<string, string> = {
  whole: "whole-timeline",
  ancient: "ancient-world",
  medieval: "medieval-era",
  renaissance: "renaissance",
  modern: "modern-age",
};

const ERA_ID_BY_SLUG: Record<string, string> = {
  "whole-timeline": "whole",
  "ancient-world": "ancient",
  "medieval-era": "medieval",
  "renaissance": "renaissance",
  "modern-age": "modern",
};

// Era tabs state & click handler
export function useTimelineEraTabs() {
  const { era: eraParam } = useParams<{ era?: string }>();
  const navigate = useNavigate();
  const { timelineEra, set } = useExplorerStore();

  const prevEraParamRef = useRef<string | null | undefined>(null);

  useEffect(() => {
    if (prevEraParamRef.current === eraParam) return;
    prevEraParamRef.current = eraParam;
    const resolvedId = eraParam ? (ERA_ID_BY_SLUG[eraParam.toLowerCase()] ?? "whole") : "whole";
    const era = TIMELINE_ERAS.find((e) => e.id === resolvedId);
    if (era && resolvedId !== timelineEra) {
      set({ timelineEra: era.id, timelineRange: [era.from, era.to] });
    }
  }, [eraParam, timelineEra, set]);

  function selectEra(id: string, from: number, to: number) {
    set({ timelineEra: id, timelineRange: [from, to] });
    const slug = ERA_SLUG_BY_ID[id] ?? "";
    navigate(slug ? `/timeline/${slug}` : "/timeline");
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
