import { WorldProvider } from "../../hooks/worldThroughTime";
import WorldHeader from "./WorldHeader";
import WorldFilter from "./WorldFilter";
import WorldResults from "./WorldResults";

export default function WorldPage() {
  return (
    <WorldProvider>
      <WorldHeader>
        <WorldFilter />
      </WorldHeader>
      <WorldResults />
    </WorldProvider>
  );
}
