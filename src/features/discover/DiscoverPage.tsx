import DiscoverHeader from "./DiscoverHeader";
import DiscoverFilter from "./DiscoverFilter";
import DiscoverResults from "./DiscoverResults";

export default function DiscoverPage() {
  return (
    <>
      <DiscoverHeader>
        <DiscoverFilter />
      </DiscoverHeader>
      <DiscoverResults />
    </>
  );
}
