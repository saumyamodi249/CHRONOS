import { usePersonalTimeline } from "../../../../hooks/collectionTimeline";
import Card from "./Card";
import Chronometer from "./Chronometer";
import TimelineCard from "./TimelineCard";
import TimelineCardDetail from "./TimelineCardDetail";

export default function TimelineViewPage() {
  const t = usePersonalTimeline();
  if (t.entries.length === 0 || t.activeView !== "TimelineView") return null;

  return (
    <div className="grid grid-cols-1 items-stretch gap-7 transition-all duration-200 lg:grid-cols-12">
      <Card>
        <Chronometer />
      </Card>
      <TimelineCard>
        <TimelineCardDetail />
      </TimelineCard>
    </div>
  );
}
