import TimelineHeader from "./TimelineHeader";
import TimelineEraTabs from "./TimelineEraTabs";
import TimelineFilters from "./TimelineFilters";
import TimelineChart from "./TimelineChart";
import TimelineDetail from "./TimelineDetail";

export default function TimelinePage() {
  return (
    <>
      <TimelineHeader>
        <TimelineEraTabs />
      </TimelineHeader>
      <TimelineFilters />
      <TimelineChart />
      <TimelineDetail />
    </>
  );
}
