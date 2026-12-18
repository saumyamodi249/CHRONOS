import Tabs from "../../components/common/Tabs";
import { useEmpiresContext } from "../../hooks/empires";

export default function EmpiresFilter() {
  const { eras, era, setEra } = useEmpiresContext();

  return (
    <div className="flex flex-wrap gap-2">
      {eras.map((e) => (
        <Tabs key={e.id} active={era === e.id} onClick={() => setEra(e.id)}>
          {e.label}
        </Tabs>
      ))}
    </div>
  );
}
