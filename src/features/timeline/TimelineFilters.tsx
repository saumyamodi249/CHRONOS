import Tabs from "../../components/common/Tabs";
import { useTimelineFilters } from "../../hooks/timeline";

export default function TimelineFilters() {
  const { rows } = useTimelineFilters();

  return (
    <div className="mb-5 flex flex-col gap-3 pt-8">
      {rows.map((row) => (
        <div key={row.label} className="flex items-start gap-3">
          <div className="label w-16 shrink-0 pt-2 text-[var(--theme-faint)] md:pt-2.5">{row.label}</div>
          <div className="flex flex-wrap items-center gap-2">
            <Tabs active={!row.value} onClick={() => row.onChange("")}>All</Tabs>
            {row.items.map((item) => (
              <Tabs key={item} active={row.value === item} onClick={() => row.onChange(item)}>{item}</Tabs>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
