import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import * as d3 from "d3";
import { LuChevronLeft, LuChevronRight, LuZoomIn, LuZoomOut, LuExternalLink } from "react-icons/lu";
import { PageHeader, Chip, SafeImage, Spinner } from "../../components/common/ui";
import { EVENTS, REGIONS, SUBJECTS, type TimelineEvent } from "../../data/events";
import { ERA_PERIODS } from "../../data/periods";
import { useWikiSummary } from "../../services/queries";
import { formatYear } from "../../utils/year";
import { useExplorerStore } from "../../store/useExplorerStore";
import { truncate } from "../../utils/text";

const MIN = -3300;
const MAX = 2030;
const HEIGHT = 380;
const AXIS_Y = HEIGHT - 46;

interface Placed { ev: TimelineEvent; x: number; lane: number | null }

function Detail({ ev }: { ev: TimelineEvent }) {
  const { data, isLoading, error } = useWikiSummary(ev.wiki);
  const img = data?.originalimage?.source ?? data?.thumbnail?.source;
  return (
    <div className="flex flex-col gap-6 rounded-xl border border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)] p-5 md:gap-8 md:p-8 xl:flex-row-reverse xl:items-stretch xl:gap-12">
      <div className="relative h-56 w-full shrink-0 overflow-hidden rounded-lg border border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)] sm:h-64 md:h-[300px] xl:h-auto xl:min-h-[260px] xl:w-[44%] xl:max-w-[520px]">
        <SafeImage src={img} alt={ev.title} className="h-full w-full object-cover xl:absolute xl:inset-0" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3 [&>*]:leading-none">
            <div className="label text-[var(--theme-gold)]">{ev.subject}</div>
            <div className="text-xs text-[var(--theme-divider)]">·</div>
            <div className="label text-[var(--theme-gold)]">{ev.region}</div>
            <div className="text-xs text-[var(--theme-divider)]">·</div>
            <div className="font-serif text-lg font-medium leading-none -translate-y-[3px] text-[var(--theme-gold-soft)]">
              {ev.approx ? "c. " : ""}{formatYear(ev.year)}
            </div>
            {ev.approx && <div className="text-xs text-[var(--theme-faint)]">(estimated)</div>}
          </div>
          <h3 className="mt-1.5 font-serif text-2xl font-medium leading-tight text-[var(--theme-ink)] md:mt-2 md:text-3xl lg:text-4xl">{ev.title}</h3>
          {isLoading ? <Spinner /> : error ? (
            <p className="mt-4 text-sm text-[var(--theme-muted)]">Could not load the Wikipedia summary right now.</p>
          ) : (
            <p className="mt-3 font-serif text-base leading-relaxed text-[var(--theme-ink-soft)] md:mt-4 md:text-lg lg:mt-5 lg:text-xl">{truncate(data?.extract, 520)}</p>
          )}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--theme-border-subtle)] pt-5 text-xs font-medium">
          <Link to={`/article/${encodeURIComponent(ev.wiki)}`} className="rounded-[10px] border border-[var(--theme-gold)]/50 px-4 py-2.5 text-[var(--theme-gold-soft)] transition hover:bg-[var(--theme-gold)] hover:text-[var(--theme-bg)]">Read more</Link>
          <Link to={`/discover?q=${encodeURIComponent(ev.wiki)}`} className="rounded-[10px] border border-[var(--theme-border-strong)] px-4 py-2.5 text-[var(--theme-ink)] transition hover:border-[var(--theme-gold)]">Find archive items</Link>
          {data && <a href={data.content_urls.desktop.page} target="_blank" rel="noreferrer" className="flex items-center gap-1 py-2.5 text-[var(--theme-muted)] hover:text-[var(--theme-gold-soft)] md:ml-auto">Source: Wikipedia <LuExternalLink size={12} /></a>}
        </div>
      </div>
    </div>
  );
}

export default function TimelinePage() {
  const [params] = useSearchParams();
  const svgRef = useRef<SVGSVGElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const [width, setWidth] = useState(960);
  const [t, setT] = useState<d3.ZoomTransform>(d3.zoomIdentity);
  const { timelineRegion: region, timelineSubject: subject, timelineSelectedId, set } = useExplorerStore();
  const selected = useMemo(() => (timelineSelectedId ? EVENTS.find((e) => e.id === timelineSelectedId) ?? null : null), [timelineSelectedId]);

  const base = useMemo(() => d3.scaleLinear().domain([MIN, MAX]).range([30, width - 30]), [width]);
  const x = useMemo(() => t.rescaleX(base), [t, base]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(Math.max(320, el.clientWidth)));
    ro.observe(el);
    setWidth(Math.max(320, el.clientWidth));
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!svgRef.current) return;
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 600])
      .translateExtent([[0, 0], [width, HEIGHT]])
      .extent([[0, 0], [width, HEIGHT]])
      .filter((e: Event) => (e.type === "wheel" ? (e as WheelEvent).ctrlKey || (e as WheelEvent).metaKey : !(e as MouseEvent).button))
      .on("zoom", (e) => setT(e.transform));
    zoomRef.current = zoom;
    d3.select(svgRef.current).call(zoom);
  }, [width]);

  const viewTo = (from: number, to: number) => {
    if (!svgRef.current || !zoomRef.current) return;
    const k = (base(MAX) - base(MIN)) / (base(to) - base(from));
    const tx = base.range()[0] - k * base(from);
    d3.select(svgRef.current).transition().duration(700).call(zoomRef.current.transform, d3.zoomIdentity.translate(tx, 0).scale(k));
  };
  const zoomBy = (f: number) => svgRef.current && zoomRef.current && d3.select(svgRef.current).transition().duration(350).call(zoomRef.current.scaleBy, f);
  const [d0, d1] = x.domain();
  const shift = (dir: number) => {
    const span = d1 - d0;
    const step = span > 600 ? 100 : span > 150 ? 50 : 10; // century / half-century / decade steps
    viewTo(d0 + dir * step, d1 + dir * step);
  };

  useEffect(() => {
    const f = Number(params.get("from")), to = Number(params.get("to"));
    if (params.get("from") && params.get("to") && width > 0) setTimeout(() => viewTo(f, to), 80);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, width]);

  const filtered = useMemo(
    () => EVENTS.filter((e) => (!region || e.region === region) && (!subject || e.subject === subject)),
    [region, subject]
  );

  const placed: Placed[] = useMemo(() => {
    const lanes: number[] = [];
    return [...filtered].sort((a, b) => a.year - b.year).map((ev) => {
      const px = x(ev.year);
      let lane: number | null = null;
      if (px > -40 && px < width + 40) {
        for (let i = 0; i < 5; i++) {
          if (lanes[i] === undefined || px > lanes[i] + 10) { lanes[i] = px + 175; lane = i; break; }
        }
      }
      return { ev, x: px, lane };
    });
  }, [filtered, x, width]);

  const ticks = x.ticks(Math.max(4, Math.floor(width / 110)));
  const spanLabel = `${formatYear(Math.round(Math.max(MIN, d0)))} to ${formatYear(Math.round(Math.min(MAX, d1)))}`;

  return (
    <>
      <PageHeader eyebrow="Timeline Explorer" title="Five thousand years, one line." description="Explore 5,000 years of human history across eras, regions, and subjects. Pan, zoom, and select any milestone to uncover its story.">
        <div className="flex flex-wrap gap-2">
          {ERA_PERIODS.map((p) => <Chip key={p.id} onClick={() => viewTo(p.from, p.to)}>{p.label}</Chip>)}
          <Chip onClick={() => viewTo(MIN, MAX)}>Whole timeline</Chip>
        </div>
      </PageHeader>

      <div className="pt-8">
        <div className="mb-5 flex flex-col gap-3">
          <div className="flex items-start gap-3">
            <div className="label w-16 shrink-0 pt-2 text-[var(--theme-faint)] md:pt-2.5">Regions</div>
            <div className="flex flex-wrap items-center gap-2">
              <Chip active={!region} onClick={() => set({ timelineRegion: "" })}>All</Chip>
              {REGIONS.map((r) => <Chip key={r} active={region === r} onClick={() => set({ timelineRegion: region === r ? "" : r })}>{r}</Chip>)}
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="label w-16 shrink-0 pt-2 text-[var(--theme-faint)] md:pt-2.5">Subject</div>
            <div className="flex flex-wrap items-center gap-2">
              <Chip active={!subject} onClick={() => set({ timelineSubject: "" })}>All</Chip>
              {SUBJECTS.map((s) => <Chip key={s} active={subject === s} onClick={() => set({ timelineSubject: subject === s ? "" : s })}>{s}</Chip>)}
            </div>
          </div>
        </div>

        <div ref={wrapRef} className="relative overflow-hidden rounded-xl border border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--theme-border-subtle)] px-4 py-3 text-xs text-[var(--theme-muted)]">
            <div>{spanLabel} · {placed.filter((p) => p.lane !== null).length} of {filtered.length} events labelled</div>
            <div className="flex items-center gap-1">
              <button aria-label="Earlier" onClick={() => shift(-1)} className="rounded-[10px] p-2 hover:bg-[var(--theme-hover-fill)] hover:text-[var(--theme-gold)]"><LuChevronLeft size={16} /></button>
              <button aria-label="Later" onClick={() => shift(1)} className="rounded-[10px] p-2 hover:bg-[var(--theme-hover-fill)] hover:text-[var(--theme-gold)]"><LuChevronRight size={16} /></button>
              <button aria-label="Zoom out" onClick={() => zoomBy(0.5)} className="rounded-[10px] p-2 hover:bg-[var(--theme-hover-fill)] hover:text-[var(--theme-gold)]"><LuZoomOut size={16} /></button>
              <button aria-label="Zoom in" onClick={() => zoomBy(2)} className="rounded-[10px] p-2 hover:bg-[var(--theme-hover-fill)] hover:text-[var(--theme-gold)]"><LuZoomIn size={16} /></button>
            </div>
          </div>

          <svg ref={svgRef} width={width} height={HEIGHT} className="block cursor-grab touch-pan-y select-none active:cursor-grabbing" role="group" aria-label="Interactive timeline of historical events">
            <line x1={0} x2={width} y1={AXIS_Y} y2={AXIS_Y} stroke="rgba(185,154,101,.45)" />
            {ticks.map((tk) => (
              <g key={tk} transform={`translate(${x(tk)},${AXIS_Y})`}>
                <line y2={8} stroke="rgba(255,255,255,.25)" />
                <text y={26} textAnchor="middle" fontSize={11} fill="var(--theme-muted)">{formatYear(tk)}</text>
              </g>
            ))}
            {placed.map(({ ev, x: px, lane }) => {
              if (px < -10 || px > width + 10) return null;
              const active = selected?.id === ev.id;
              if (lane === null) return <circle key={ev.id} cx={px} cy={AXIS_Y} r={3} fill="var(--theme-gold-muted)" />;
              const y = AXIS_Y - 40 - lane * 56;
              return (
                <g key={ev.id} role="button" tabIndex={0} aria-label={`${ev.title}, ${formatYear(ev.year)}`} className="cursor-pointer outline-none"
                  onClick={() => set({ timelineSelectedId: ev.id })} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && set({ timelineSelectedId: ev.id })}>
                  <line x1={px} x2={px} y1={y} y2={AXIS_Y} stroke={active ? "var(--theme-gold)" : "rgba(185,154,101,.3)"} />
                  <circle cx={px} cy={y} r={active ? 7 : 5} fill={active ? "var(--theme-gold)" : "var(--theme-card-bg)"} stroke="var(--theme-gold)" strokeWidth={2} />
                  <text x={px + 11} y={y - 4} fontSize={13} fontFamily="Cormorant Garamond, serif" fontWeight={600} fill={active ? "var(--theme-ink)" : "var(--theme-ink-soft)"}>
                    {truncate(ev.title, 26)}
                  </text>
                  <text x={px + 11} y={y + 11} fontSize={10} fill="var(--theme-muted)">{ev.approx ? "c. " : ""}{formatYear(ev.year)}</text>
                  <rect x={px - 6} y={y - 18} width={190} height={40} fill="transparent" />
                </g>
              );
            })}
          </svg>
        </div>
        <p className="mt-3 text-xs text-[var(--theme-faint)]">
        Explore the defining events, revolutions, discoveries, and milestones that have shaped human history across centuries. Select any event to uncover its story and historical significance.
        </p>

        <div className="mt-8">{selected ? <Detail ev={selected} /> : <p className="text-sm text-[var(--theme-muted)]">Select an event on the timeline.</p>}</div>
      </div>
    </>
  );
}
