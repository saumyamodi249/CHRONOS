import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import * as d3 from "d3";
import { EVENTS } from "../data/timeline";
import { ERA_PERIODS } from "../data/discover";
import { useExplorerStore } from "../store/useExplorerStore";
import { truncate } from "../utils/text";
import { formatYear } from "../utils/year";
import {
  TIMELINE_HEIGHT,
  TIMELINE_MAX,
  TIMELINE_MIN,
  calcEventY,
  calcShiftRange,
  calcSpanLabel,
  calcTickCount,
  calcZoomTransform,
  placeTimelineEvents,
} from "../utils/timeline";

export function useTimelineChart() {
  const [params] = useSearchParams();
  const restored = useRef(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<d3.ZoomBehavior<HTMLDivElement, unknown> | null>(null);
  const holdRafRef = useRef<number | null>(null);
  const [width, setWidth] = useState(960);
  const [transform, setTransform] = useState<d3.ZoomTransform>(d3.zoomIdentity);

  const {
    timelineRegion: region,
    timelineSubject: subject,
    timelineEra: activeEra,
    timelineRange,
    timelineSelectedId,
    set,
  } = useExplorerStore();

  const events = useMemo(
    () => EVENTS.filter((e) => (!region || e.region === region) && (!subject || e.subject === subject)),
    [region, subject]
  );

  const base = useMemo(() => d3.scaleLinear().domain([TIMELINE_MIN, TIMELINE_MAX]).range([30, width - 30]), [width]);
  const x = useMemo(() => transform.rescaleX(base), [transform, base]);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const updateWidth = () => setWidth(Math.max(320, el.clientWidth));
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return;
    const zoom = d3.zoom<HTMLDivElement, unknown>()
      .scaleExtent([1, 600])
      .translateExtent([[0, 0], [width, TIMELINE_HEIGHT]])
      .extent([[0, 0], [width, TIMELINE_HEIGHT]])
      .filter((e: Event) => (e.type === "wheel" ? (e as WheelEvent).ctrlKey || (e as WheelEvent).metaKey : !(e as MouseEvent).button))
      .on("zoom", (e) => {
        setTransform(e.transform);
      });
    zoomRef.current = zoom;
    const sel = d3.select(canvasRef.current);
    sel.call(zoom);

    const el = canvasRef.current;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      const dx = Math.abs(e.deltaX) > 0 ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (dx === 0) return;
      e.preventDefault();
      sel.call(zoom.translateBy, -dx * 0.45, 0);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [width, set]);

  const viewTo = (from: number, to: number) => {
    if (!canvasRef.current || !zoomRef.current) return;
    const { k, tx } = calcZoomTransform(base, TIMELINE_MIN, TIMELINE_MAX, from, to);
    d3.select(canvasRef.current).transition().duration(700).call(zoomRef.current.transform, d3.zoomIdentity.translate(tx, 0).scale(k));
  };

  useEffect(() => {
    if (width <= 0) return;
    const fromParam = params.get("from");
    const toParam = params.get("to");

    if (fromParam && toParam) {
      const from = Number(fromParam);
      const to = Number(toParam);
      const match = ERA_PERIODS.find((p) => p.from === from && p.to === to);
      if (match) set({ timelineEra: match.id });
      restored.current = true;
      const timer = setTimeout(() => viewTo(from, to), 80);
      return () => clearTimeout(timer);
    }

    if (!restored.current) {
      restored.current = true;
      const saved = ERA_PERIODS.find((p) => p.id === activeEra);
      if (saved) {
        const timer = setTimeout(() => viewTo(saved.from, saved.to), 80);
        return () => clearTimeout(timer);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, width]);

  useEffect(() => {
    if (!timelineRange || width <= 0) return;
    const timer = setTimeout(() => viewTo(timelineRange[0], timelineRange[1]), 80);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timelineRange]);

  const zoomBy = (factor: number) => {
    if (canvasRef.current && zoomRef.current) {
      d3.select(canvasRef.current).transition().duration(350).call(zoomRef.current.scaleBy, factor);
    }
  };

  const [d0, d1] = x.domain();
  const shift = (dir: number) => {
    const { from, to } = calcShiftRange(d0, d1, dir);
    viewTo(from, to);
  };

  const stopHoldShift = () => {
    if (holdRafRef.current !== null) {
      cancelAnimationFrame(holdRafRef.current);
      holdRafRef.current = null;
    }
  };

  const startHoldShift = (dir: -1 | 1) => {
    stopHoldShift();
    const step = () => {
      if (canvasRef.current && zoomRef.current) {
        d3.select(canvasRef.current).call(zoomRef.current.translateBy, -dir * 2.5, 0);
      }
      holdRafRef.current = requestAnimationFrame(step);
    };
    holdRafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => stopHoldShift, []);

  const placed = useMemo(() => placeTimelineEvents(events, x, width), [events, x, width]);
  const labelledCount = placed.filter((p) => p.lane !== null).length;

  const ticks = x.ticks(calcTickCount(width)).map((year) => ({
    year,
    x: x(year),
    label: formatYear(year),
  }));

  const pins = placed
    .filter((p) => p.x >= -10 && p.x <= width + 10)
    .map(({ ev, x: px, lane }) => ({
      id: ev.id,
      x: px,
      y: lane !== null ? calcEventY(lane) : null,
      title: truncate(ev.title, 26),
      fullTitle: ev.title,
      yearText: `${ev.approx ? "c. " : ""}${formatYear(ev.year)}`,
      active: timelineSelectedId === ev.id,
    }));

  return {
    canvasRef,
    totalCount: events.length,
    labelledCount,
    spanLabel: calcSpanLabel(TIMELINE_MIN, TIMELINE_MAX, d0, d1),
    ticks,
    pins,
    selectEvent: (id: string) => set({ timelineSelectedId: id }),
    shift,
    startHoldShift,
    stopHoldShift,
    zoomBy,
  };
}
