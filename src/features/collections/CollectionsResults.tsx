import { useCollections } from "../../hooks/collections";
import CollectionsSaved from "./CollectionsSaved";
import CollectionsTimeline from "./CollectionsTimeline";

export default function CollectionsResults() {
  const { tab } = useCollections();

  return <div className="pt-8">{tab === "saved" ? <CollectionsSaved /> : <CollectionsTimeline />}</div>;
}
