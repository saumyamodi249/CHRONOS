import type { ReactNode } from "react";
import PageHeader from "../../components/common/PageHeader";

export default function WorldHeader({ children }: { children?: ReactNode }) {
  return (
    <PageHeader
      eyebrow="World Through Time"
      title="Places, and what happened there."
      description="Search a city or country to explore all Wikipedia landmarks and historic sites across the entire area at once."
    >
      {children}
    </PageHeader>
  );
}
