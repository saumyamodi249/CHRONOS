import CollectionSearch from "./CollectionSearch";
import CollectionsAll3 from "./CollectionsAll3";

export default function SavedItemsPage() {
  return (
    <>
      <CollectionSearch />
      <div className="mb-5 h-px w-full bg-gradient-to-r from-transparent via-[rgba(200,169,110,0.55)] to-transparent md:mb-6" />
      <CollectionsAll3 />
    </>
  );
}
