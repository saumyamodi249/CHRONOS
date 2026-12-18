import type { ReactNode } from "react";
import PageHeader from "../../components/common/PageHeader";

export default function TimelineHeader({ children }: { children?: ReactNode }) {
  return (
    <PageHeader
      eyebrow="Timeline Explorer"
      title="Five thousand years, one line."
      description="Explore 5,000 years of human history across eras, regions, and subjects. Pan, zoom, and select any milestone to uncover its story."
    >
      {children}
    </PageHeader>
  );
}

