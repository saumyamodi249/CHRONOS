import CenturyViewPage from "./CenturyView/CenturyViewPage";
import EventCardsPage from "./EventCards/EventCardsPage";
import TimelineEmpty from "./TimelineEmpty";
import TimelineToolbar from "./TimelineToolbar";
import TimelineViewPage from "./TimelineView/TimelineViewPage";

export default function TimeLinePage() {
  return (
    <div className="space-y-6 pb-8">
      <TimelineToolbar />
      <TimelineEmpty />
      <EventCardsPage />
      <CenturyViewPage />
      <TimelineViewPage />
    </div>
  );
}
