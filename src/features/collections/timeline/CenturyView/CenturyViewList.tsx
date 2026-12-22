import { usePersonalTimeline } from "../../../../hooks/collectionTimeline";
import CenturyViewListPerCard from "./CenturyViewListPerCard";

export default function CenturyViewList() {
  const t = usePersonalTimeline();

  return (
    <div className="grid grid-cols-1 gap-4">
      {t.filteredEntries.map((entry) => (
        <CenturyViewListPerCard key={entry.key} entry={entry} />
      ))}
    </div>
  );
}
