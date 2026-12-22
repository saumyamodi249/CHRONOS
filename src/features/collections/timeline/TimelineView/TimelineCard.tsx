import type { ReactNode } from "react";

export default function TimelineCard({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-[#C8A96E]/30 bg-[#121216] p-6 transition-all duration-300 sm:p-8 lg:col-span-6 lg:h-[428px]">
      {children}
    </div>
  );
}
