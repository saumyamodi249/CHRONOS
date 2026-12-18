import Tabs from "../../components/common/Tabs";
import { DISCOVER_TABS } from "../../data/discover";
import type { DiscoverButtonProps } from "../../types/discover";

export default function DiscoverButton({ tab, onSelect }: DiscoverButtonProps) {
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {DISCOVER_TABS.map(([t, label]) => (
        <Tabs key={t} active={tab === t} onClick={() => onSelect(t)}>
          {label}
        </Tabs>
      ))}
    </div>
  );
}
