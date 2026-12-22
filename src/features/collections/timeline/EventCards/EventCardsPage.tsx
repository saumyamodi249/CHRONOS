import { usePersonalTimeline } from "../../../../hooks/collectionTimeline";
import Card from "./Card";
import CardDetail from "./CardDetail";
import PrevNext from "./PrevNext";

export default function EventCardsPage() {
  const t = usePersonalTimeline();
  if (t.entries.length === 0 || t.activeView !== "EventCards") return null;

  return (
    <Card>
      <CardDetail />
      <PrevNext />
    </Card>
  );
}
