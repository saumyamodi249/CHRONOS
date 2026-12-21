import type { ReactNode } from "react";
import PageHeader from "../../components/common/PageHeader";

export default function CollectionsHeader({ children }: { children?: ReactNode }) {
  return (
    <PageHeader
      eyebrow="My Collection"
      title="Your discoveries."
      description="Everything here is stored in this browser only (IndexedDB). It will not sync to other devices, so export a backup if it matters to you."
      noDivider
    >
      {children}
    </PageHeader>
  );
}
