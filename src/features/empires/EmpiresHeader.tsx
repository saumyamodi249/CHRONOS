import type { ReactNode } from "react";
import PageHeader from "../../components/common/PageHeader";

export default function EmpiresHeader({ children }: { children?: ReactNode }) {
  return (
    <PageHeader
      eyebrow="Empires & Kingdoms"
      title="Powers that shaped the map."
      description="Explore great dynasties, empires, and kingdoms across continents and centuries. Each opens its full historical article and related archive records."
    >
      {children}
    </PageHeader>
  );
}
