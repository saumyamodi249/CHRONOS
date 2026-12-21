import { CollectionsProvider } from "../../../../hooks/collections";
import CardDetailHeader from "./CardDetailHeader";
import CardDetailList from "./CardDetailList";

export default function CardDetailsPage() {
  return (
    <CollectionsProvider>
      <CardDetailHeader />
      <CardDetailList />
    </CollectionsProvider>
  );
}
