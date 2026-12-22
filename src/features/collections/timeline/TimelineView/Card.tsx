import type { ReactNode } from "react";

export default function Card({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center justify-center rounded-2xl border border-white/[0.08] bg-[#0C0C0F] p-4 sm:p-6 lg:col-span-6 lg:h-[428px]">
      {children}
    </div>
  );
}
