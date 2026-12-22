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
          className="fixed bottom-6 right-6 z-50 rounded-xl border border-gold/45 bg-card/95 px-4 py-2.5 text-xs font-medium text-gold-soft shadow-2xl backdrop-blur-md"
        >
          {c.toast}
        </div>
      )}
    </div>
  );
}
