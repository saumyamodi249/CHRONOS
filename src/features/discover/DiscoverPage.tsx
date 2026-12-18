import { DiscoverProvider } from "../../hooks/discover";
import DiscoverHeader from "./DiscoverHeader";
import DiscoverFilter from "./DiscoverFilter";
import DiscoverResults from "./DiscoverResults";

export default function DiscoverPage() {
  return (
    <DiscoverProvider>
      <DiscoverHeader>
        <DiscoverFilter />
      </DiscoverHeader>
      <DiscoverResults />
    </DiscoverProvider>
  );
}
