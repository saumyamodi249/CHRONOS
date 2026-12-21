import { CollectionsProvider } from "../../hooks/collections";
import CollectionTab from "./CollectionTab";
import CollectionsHeader from "./CollectionsHeader";
import CollectionsResults from "./CollectionsResults";

export default function CollectionsPage() {
  return (
    <CollectionsProvider>
      <CollectionsHeader>
        <CollectionTab />
      </CollectionsHeader>
      <CollectionsResults />
    </CollectionsProvider>
  );
}
