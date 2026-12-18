import { EmpiresProvider } from "../../hooks/empires";
import EmpiresHeader from "./EmpiresHeader";
import EmpiresFilter from "./EmpiresFilter";
import EmpiresResults from "./EmpiresResults";

export default function EmpiresPage() {
  return (
    <EmpiresProvider>
      <EmpiresHeader>
        <EmpiresFilter />
      </EmpiresHeader>
      <EmpiresResults />
    </EmpiresProvider>
  );
}
