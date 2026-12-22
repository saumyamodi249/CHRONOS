import { LuLoader } from "react-icons/lu";
import type { SpinnerProps } from "../../types/common";

export default function Spinner({ label = "Loading" }: SpinnerProps) {
  return (
    <div className="flex items-center justify-center gap-3 py-10 text-sm text-[var(--theme-muted)]" role="status">
      <LuLoader size={18} className="animate-spin text-[var(--theme-gold)]" /> {label}…
    </div>
  );
}
