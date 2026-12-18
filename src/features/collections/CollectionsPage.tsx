import { CollectionsProvider } from "../../hooks/collections";
import CollectionsHeader from "./CollectionsHeader";
import CollectionsFilter from "./CollectionsFilter";
import CollectionsResults from "./CollectionsResults";

export default function CollectionsPage() {
  return (
    <CollectionsProvider>
      <CollectionsHeader>
        <CollectionsFilter />
      </CollectionsHeader>
      <CollectionsResults />
    </CollectionsProvider>
  );
}
