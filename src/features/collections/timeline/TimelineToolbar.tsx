import type { IconType } from "react-icons";
import { FaLayerGroup } from "react-icons/fa";
import { LuChartColumn } from "react-icons/lu";
import { TbCircleDotted } from "react-icons/tb";
import { TIMELINE_VIEWS, usePersonalTimeline } from "../../../hooks/collectionTimeline";
import type { TimelineViewId } from "../../../types/collectionsTimeline";

const VIEW_ICONS: Record<TimelineViewId, IconType> = {
  EventCards: FaLayerGroup,
  CenturyView: LuChartColumn,
  TimelineView: TbCircleDotted,
};

export default function TimelineToolbar() {
  const t = usePersonalTimeline();

  return (
    <div className="space-y-5">
      {/* 3-Button Segmented View Switcher */}
      <div
        role="tablist"
        aria-label="Personal timeline views"
        className="grid grid-cols-1 gap-2.5 rounded-2xl border border-white/[0.09] bg-[#121216] p-1.5 sm:grid-cols-3"
      >
        {TIMELINE_VIEWS.map((view) => {
          const Icon = VIEW_ICONS[view.id];
          const active = t.activeView === view.id;
          return (
            <button
              key={view.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => t.setActiveView(view.id)}
              className={`flex items-center justify-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition ${
                active
                  ? "border-[#C8A96E]/55 bg-[rgba(200,169,110,0.13)] text-[#D8B979] shadow-[0_0_20px_rgba(200,169,110,0.16)]"
                  : "border-transparent text-[var(--theme-muted)] hover:bg-white/[0.03] hover:text-[var(--theme-ink)]"
              }`}
            >
              <Icon size={16} className="shrink-0" />
              <div className="truncate">{view.label}</div>
            </button>
          );
        })}
      </div>

      {/* Subtle gold hairline divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[rgba(200,169,110,0.55)] to-transparent" />
    </div>
  );
}
