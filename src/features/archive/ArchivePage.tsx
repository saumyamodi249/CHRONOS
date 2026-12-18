import { ArchiveProvider } from "../../hooks/archive";
import ArchiveHeader from "./ArchiveHeader";
import ArchiveFilter from "./ArchiveFilter";
import ArchiveResults from "./ArchiveResults";

export default function ArchivePage() {
  return (
    <ArchiveProvider>
      <ArchiveHeader>
        <ArchiveFilter />
      </ArchiveHeader>
      <ArchiveResults />
    </ArchiveProvider>
  );
}
