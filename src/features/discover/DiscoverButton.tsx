import Tabs from "../../components/common/Tabs";
import type { DiscoverButtonProps, DiscoverTab } from "../../types/discover";

const TABS: [DiscoverTab, string][] = [
  ["all", "All sources"],
  ["articles", "Articles"],
  ["photos", "Photographs"],
  ["art", "Art and artifacts"],
  ["europe", "European collections"],
];

export default function DiscoverButton({ tab, onSelect }: DiscoverButtonProps) {
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {TABS.map(([t, label]) => (
        <Tabs key={t} active={tab === t} onClick={() => onSelect(t)}>
          {label}
        </Tabs>
      ))}
    </div>
  );
}
