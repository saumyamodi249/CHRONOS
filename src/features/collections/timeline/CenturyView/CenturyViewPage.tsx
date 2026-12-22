import { usePersonalTimeline } from "../../../../hooks/collectionTimeline";
import Card from "./Card";
import CenturyViewList from "./CenturyViewList";
import Columns from "./Columns";

export default function CenturyViewPage() {
  const t = usePersonalTimeline();
  if (t.entries.length === 0 || t.activeView !== "CenturyView") return null;

  return (
    <div className="space-y-6 transition-all duration-200">
      <Card>
        <Columns />
      </Card>
      <CenturyViewList />
    </div>
  );
}
