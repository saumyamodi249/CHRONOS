import type { ReactNode } from "react";
import PageHeader from "../../components/common/PageHeader";

export default function DiscoverHeader({ children }: { children?: ReactNode }) {
  return (
    <PageHeader
      eyebrow="Discover"
      title="Choose a place. Choose a time."
      description="Explore history through four collections, uncovering the people, places, events, and cultural treasures that shaped our world."
    >
      {children}
    </PageHeader>
  );
}
