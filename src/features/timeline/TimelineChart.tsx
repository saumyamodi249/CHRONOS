import { LuChevronLeft, LuChevronRight, LuZoomIn, LuZoomOut } from "react-icons/lu";
import { TIMELINE_AXIS_Y, TIMELINE_HEIGHT } from "../../utils/timeline";
import { useTimelineChart } from "../../hooks/timelinechart";

const iconBtn = "rounded-[10px] p-2 hover:bg-[var(--theme-hover-fill)] hover:text-[var(--theme-gold)]";

export default function TimelineChart() {
  const { canvasRef, totalCount, labelledCount, spanLabel, ticks, pins, selectEvent, shift, startHoldShift, stopHoldShift, zoomBy } =
    useTimelineChart();

  const shiftControls: { label: string; Icon: typeof LuChevronLeft; dir: -1 | 1 }[] = [
    { label: "Earlier", Icon: LuChevronLeft, dir: -1 },
    { label: "Later", Icon: LuChevronRight, dir: 1 },
  ];

  const zoomControls = [
    { label: "Zoom out", Icon: LuZoomOut, onClick: () => zoomBy(0.5) },
    { label: "Zoom in", Icon: LuZoomIn, onClick: () => zoomBy(2) },
  ];

  return (
    <>
      <div className="relative overflow-hidden rounded-xl border border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--theme-border-subtle)] px-4 py-3 text-xs text-[var(--theme-muted)]">
          <div>{spanLabel} · {labelledCount} of {totalCount} events labelled</div>
          <div className="flex items-center gap-1">
            {shiftControls.map(({ label, Icon, dir }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                onPointerDown={() => startHoldShift(dir)}
                onPointerUp={stopHoldShift}
                onPointerLeave={stopHoldShift}
                onPointerCancel={stopHoldShift}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    shift(dir);
                  }
                }}
                className={iconBtn}
              >
                <Icon size={16} />
              </button>
            ))}
            {zoomControls.map(({ label, Icon, onClick }) => (
              <button key={label} type="button" aria-label={label} onClick={onClick} className={iconBtn}>
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>

        <div
          ref={canvasRef}
          style={{ height: TIMELINE_HEIGHT }}
          className="relative cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
          role="group"
          aria-label="Interactive timeline of historical events"
        >
          <div className="absolute inset-x-0 h-px bg-[var(--theme-gold)]/45" style={{ top: TIMELINE_AXIS_Y }} />

          {ticks.map((t) => (
            <div key={t.year} className="pointer-events-none absolute" style={{ left: t.x, top: TIMELINE_AXIS_Y }}>
              <div className="h-2 w-px bg-white/25" />
              <div className="mt-1.5 -translate-x-1/2 whitespace-nowrap text-[11px] text-[var(--theme-muted)]">{t.label}</div>
            </div>
          ))}

          {pins.map((pin) => {
            if (pin.y === null) {
              return (
                <div
                  key={pin.id}
                  className="pointer-events-none absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--theme-gold-muted)]"
                  style={{ left: pin.x, top: TIMELINE_AXIS_Y }}
                />
              );
            }

            const dotClass = pin.active ? "h-3.5 w-3.5 bg-[var(--theme-gold)]" : "h-2.5 w-2.5 bg-[var(--theme-card-bg)]";
            const stemClass = pin.active ? "bg-[var(--theme-gold)]" : "bg-[var(--theme-gold)]/30";
            const titleClass = pin.active ? "text-[var(--theme-ink)]" : "text-[var(--theme-ink-soft)]";

            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => selectEvent(pin.id)}
                aria-label={`${pin.fullTitle}, ${pin.yearText}`}
                className="group absolute text-left outline-none"
                style={{ left: pin.x, top: pin.y }}
              >
                <div className={`absolute left-0 top-0 w-px ${stemClass}`} style={{ height: TIMELINE_AXIS_Y - pin.y }} />
                <div className={`absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--theme-gold)] ${dotClass}`} />
                <div className="-mt-3.5 pl-3">
                  <p className={`whitespace-nowrap font-serif text-[13px] font-semibold leading-tight ${titleClass}`}>{pin.title}</p>
                  <p className="whitespace-nowrap text-[10px] leading-tight text-[var(--theme-muted)]">{pin.yearText}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-3 text-xs text-[var(--theme-faint)]">
        Explore the defining events, revolutions, discoveries, and milestones that have shaped human history across centuries. Select any event to uncover its story and historical significance.
      </p>
    </>
  );
}
