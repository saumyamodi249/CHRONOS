import Tabs from "../../components/common/Tabs";
import { useCollectionsFilterRoute } from "../../hooks/collections";
import type { CollectionsTab as CollectionsTabId } from "../../types/collections";

export default function CollectionTab() {
  const f = useCollectionsFilterRoute();

  const items: { id: CollectionsTabId; label: string }[] = [
    { id: "saved", label: `Saved items (${f.savedCount})` },
    { id: "timeline", label: "Personal timeline" },
  ];

  return (
    <div className="flex flex-col gap-3 md:gap-4 lg:gap-5">
      <div className="flex flex-wrap items-center gap-2 md:gap-3">
        {items.map(({ id, label }) => (
          <Tabs
            key={id}
            active={f.tab === id}
            onClick={() => f.selectTab(id)}
            className="px-3 py-1.5 text-xs md:px-4 md:py-2 lg:px-5 lg:py-2.5 lg:text-sm"
          >
            {label}
          </Tabs>
        ))}
      </div>
      <div className="border-t border-[var(--theme-border-subtle)]" />
    </div>
  );
}
