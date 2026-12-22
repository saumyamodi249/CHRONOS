import { useCollections } from "../../hooks/collections";
import SavedItemsPage from "./saveditems/SavedItemsPage";
import TimeLinePage from "./timeline/TimeLinePage";

export default function CollectionsResults() {
  const c = useCollections();

  return (
    <div className="pt-8">
      {c.tab === "saved" ? <SavedItemsPage /> : <TimeLinePage />}

      {c.toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 rounded-xl border border-[var(--theme-gold)]/45 bg-[var(--theme-card-bg)]/95 px-4 py-2.5 text-xs font-medium text-[var(--theme-gold-soft)] shadow-2xl backdrop-blur-md"
        >
          {c.toast}
        </div>
      )}
    </div>
  );
}
