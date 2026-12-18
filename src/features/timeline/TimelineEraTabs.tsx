import Tabs from "../../components/common/Tabs";
import { useTimelineEraTabs } from "../../hooks/timeline";

export default function TimelineEraTabs() {
  const { eras, activeEra, selectEra } = useTimelineEraTabs();

  return (
    <div className="flex flex-wrap gap-2">
      {eras.map((era) => (
        <Tabs key={era.id} active={activeEra === era.id} onClick={() => selectEra(era.id, era.from, era.to)}>
          {era.label}
        </Tabs>
      ))}
    </div>
  );
}
