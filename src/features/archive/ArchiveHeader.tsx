import type { ReactNode } from "react";
import PageHeader from "../../components/common/PageHeader";

export default function ArchiveHeader({ children }: { children?: ReactNode }) {
  return (
    <PageHeader
      eyebrow="Archive"
      title="A visual library of the past."
      description="Photographs, maps, manuscripts, paintings and objects from public collections, each with its source and licence."
    >
      {children}
    </PageHeader>
  );
}
