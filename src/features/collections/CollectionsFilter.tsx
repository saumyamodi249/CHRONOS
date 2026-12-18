import { LuDownload } from "react-icons/lu";
import Tabs from "../../components/common/Tabs";
import { useCollections } from "../../hooks/collections";

export default function CollectionsFilter() {
  const { saved, tab, setTab, exportJson } = useCollections();

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Tabs active={tab === "saved"} onClick={() => setTab("saved")}>Saved items ({saved.length})</Tabs>
      <Tabs active={tab === "timeline"} onClick={() => setTab("timeline")}>Personal timeline</Tabs>
      <button
        onClick={exportJson}
        className="flex items-center gap-2 rounded-[10px] border border-[var(--theme-border-strong)] px-4 py-2 text-xs font-medium text-[var(--theme-muted)] hover:border-[var(--theme-gold)] hover:text-[var(--theme-ink)] md:ml-auto"
      >
        <LuDownload size={14} /> Export JSON
      </button>
    </div>
  );
}
