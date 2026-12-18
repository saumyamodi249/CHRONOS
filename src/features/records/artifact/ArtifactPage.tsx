import { ArtifactProvider } from "../../../hooks/records";
import ArtifactMedia from "./ArtifactMedia";
import ArtifactDetails from "./ArtifactDetails";

export default function ArtifactPage() {
  return (
    <ArtifactProvider>
      <ArtifactMedia />
      <ArtifactDetails />
    </ArtifactProvider>
  );
}
